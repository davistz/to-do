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
│   │   └── __main__.py       CLI: discover | once | run
│   └── tests/
├── api/                      Fase 2 — (a criar) API de leitura para o dashboard
├── dashboard/                Fase 2 — (a criar) React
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
3. `docker compose up -d` — coleta a cada `COLLECT_INTERVAL_SECONDS` (300 s).
4. Logs: `docker compose logs -f collector`.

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
cd collector
pip install -e ".[dev]"
TEST_DATABASE_URL=postgresql://... pytest   # sem a variável, os testes de banco são pulados
```

`TEST_DATABASE_URL` deve apontar para um banco descartável: os testes apagam o schema `public`.
