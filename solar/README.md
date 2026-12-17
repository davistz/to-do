# Monitoramento solar (Growatt)

Sistema próprio para monitorar e analisar a geração de um inversor Growatt
(linha X2, monofásico, uma string) que já envia dados à nuvem pelo dongle Wi-Fi.

Fica nesta pasta, independente do app to-do do repositório (compose, banco e
portas próprios).

## Estrutura

```
solar/
├── docker-compose.yml        Postgres (porta 5433) + coletor
├── .env.example              copiar para .env e preencher
├── collector/                Fase 1 — coleta (Python)
│   ├── src/solar_collector/
│   │   ├── config.py         variáveis de ambiente
│   │   ├── growatt.py        fontes: token (API oficial V1) e login (API do ShinePhone)
│   │   ├── normalize.py      resposta crua -> colunas da tabela reading
│   │   ├── db.py             gravação em Postgres
│   │   ├── schema.sql        tabelas e views (aplicado na inicialização)
│   │   ├── jsonstore.py      gravação em JSON, sem banco (GitHub Actions)
│   │   └── __main__.py       CLI: discover | once | run | snapshot
│   └── tests/
├── api/                      Fase 2 — API de leitura (FastAPI): /api/overview, /day, /daily, /monthly
├── dashboard/                Fase 2 — dashboard (React + Vite + Recharts), servido por nginx
└── analysis/                 Fase 3 — (a criar) esperado x real, payback, alertas
```

Fase 4 (Grott/MQTT ou Modbus RS485) entra como mais uma fonte em
`growatt.py`: basta implementar `discover()` e `latest()`; banco e
dashboard não mudam.

## Banco

| Objeto | Conteúdo |
| --- | --- |
| `device` | inversores encontrados na conta |
| `reading` | uma linha por amostra (~5 min): potência CA/CC, tensão e corrente da string, tensão/frequência da rede, energia do dia e total, temperatura, estado, e a resposta completa em `raw` (jsonb) |
| `collector_run` | uma linha por ciclo do coletor (ok/erro) — base para alertas |
| `daily_energy`, `monthly_energy` | views de geração por dia e por mês |

A chave de `reading` é (inversor, horário da amostra informado pela Growatt).
Consultar duas vezes a mesma amostra — o que acontece a noite inteira, com o
inversor desligado — não duplica linhas.

## Como rodar

1. `cp .env.example .env` e preencher as credenciais (ver abaixo).
2. Conferir o que a conta enxerga, sem gravar nada:

   ```bash
   docker compose run --rm collector solar-collector discover
   ```

   Mostra número de série, tipo e modelo de cada inversor, os valores já
   normalizados e a resposta crua. **Compare com o ShinePhone** (potência,
   tensão da string, energia do dia) antes de deixar rodando.
3. `docker compose up -d --build` — coleta a cada `COLLECT_INTERVAL_SECONDS` (300 s).
4. Dashboard em <http://localhost:8081> (no celular, na mesma rede: `http://IP-DO-PC:8081`).
5. Logs: `docker compose logs -f collector`.

### Ver o dashboard sem inversor (dados fictícios)

```bash
docker compose up -d --build db api dashboard
docker compose exec api python -m solar_api.demo
```

Grava um inversor `DEMO0001` com ~13 meses de amostras. Para remover depois:

```bash
docker compose exec db psql -U solar -d solar -c "DELETE FROM reading WHERE device_sn='DEMO0001'; DELETE FROM device WHERE sn='DEMO0001'"
```

## Dashboard

Feito para quem não é técnico: frases, ícones e reais em vez de kW e kWh.

- Frase e ícone do momento ("Gerando muita energia agora") e medidor da força das placas.
- Economia de hoje em reais, comparada a um dia normal (média dos últimos 30 dias), do mês e desde a instalação.
- Clima agora e força do sol do dia na cidade configurada (Open-Meteo).
- "A energia de hoje dá para": horas de ar-condicionado, banhos, dias de geladeira.
- Economia por dia (7/30/90 dias) e por mês; curva de geração do dia, com navegação por data.
- "Detalhes técnicos" recolhido: potência, kWh, tensão e corrente da string.
- Atualiza sozinho a cada minuto; tema claro/escuro segue o sistema; cada gráfico tem "Ver tabela".

Tarifa (R$/kWh), cidade e aparelhos de comparação ficam em `dashboard/src/settings.js`.
Os valores em reais são estimativas: energia gerada × tarifa.

### Dados reais no GitHub Pages, sem servidor

Para quem não tem uma máquina ligada o tempo todo:

```
GitHub Actions (a cada ~10 min)          branch solar-data            GitHub Pages
solar-collector snapshot --dir data  ->  latest.json, daily.json,  -> docs/ (dashboard estático)
                                         days/AAAA-MM-DD.json         lê os JSON pelo navegador
```

1. Credenciais em Settings > Secrets and variables > Actions:
   - Secret `GROWATT_TOKEN` (API oficial), **ou** secrets `GROWATT_USERNAME` e
     `GROWATT_PASSWORD`. O modo é detectado pelos secrets presentes.
   - Opcional, variables: `PLANT_TZ`, `GROWATT_DEVICE_SN`.
2. O workflow `.github/workflows/solar-collect.yml` precisa estar na branch
   padrão (`main`): agendamentos só rodam a partir dela.
3. Rodar uma vez à mão (Actions > Solar collect > Run workflow) e conferir.

Enquanto a branch `solar-data` não existir, a página mostra a demonstração
com aviso; quando a primeira coleta chegar, passa a mostrar os dados reais.

No modo login, a primeira coleta importa a energia diária desde a instalação,
e cada coleta completa a curva de potência do dia (pontos de 5 em 5 min).

Limites: o agendamento do Actions atrasa (10 a 30 min é comum), e **os dados de geração ficam públicos**
(repositório público); nome da usina não é gravado e o número de série vai
mascarado. A branch de dados é reescrita em um único commit a cada coleta.

A página fica compilada em `docs/`; o `index.html` da raiz redireciona para lá
(Settings > Pages > Deploy from a branch). Depois de mexer no dashboard:

```bash
cd solar/dashboard && npm run build:pages   # regrava ../../docs; commitar o resultado
```

Desenvolvimento sem Docker: `uvicorn solar_api.app:app` (porta 8000) em `api/` e `npm run dev` em `dashboard/`.

Sem Docker: `pip install -e "collector[dev]"`, exportar as variáveis do `.env`
e rodar `solar-collector once` pelo cron.

## Credenciais: token ou login

| | `GROWATT_AUTH=token` | `GROWATT_AUTH=password` |
| --- | --- | --- |
| API | oficial V1 | não oficial (a do app) |
| Requer | conta própria (dono da usina) para gerar o token no portal web | usuário e senha do ShinePhone |
| Inversores | tipo MIN/TLX (onde a linha X2 normalmente aparece) | MIN/TLX e inversor clássico |
| Limite | 1 chamada a cada 5 min por endpoint | sem limite documentado; logins em excesso podem bloquear a conta |

Preferir `token`. Se a conta for só de visualizador (criada pelo instalador)
ou o `discover` disser que o tipo do inversor não é suportado por token, usar
`password`.

## Testes

```bash
cd collector   # ou: cd api
pip install -e ".[dev]"
TEST_DATABASE_URL=postgresql://... pytest   # sem a variável, os testes de banco são pulados
```

`TEST_DATABASE_URL` deve apontar para um banco descartável: os testes apagam o schema `public`.
