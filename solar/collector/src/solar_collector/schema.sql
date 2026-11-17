-- Schema do monitoramento solar. Idempotente: o coletor aplica na inicialização.

CREATE TABLE IF NOT EXISTS device (
    sn          text PRIMARY KEY,
    plant_id    text NOT NULL,
    plant_name  text,
    device_type text NOT NULL,          -- 'min' (TLX/X2), 'inverter', ...
    model       text,
    first_seen  timestamptz NOT NULL DEFAULT now(),
    last_seen   timestamptz NOT NULL DEFAULT now()
);

-- Uma linha por amostra enviada pelo inversor (~5 min).
-- ts = horário da amostra informado pela Growatt, não o horário da coleta:
-- consultas repetidas da mesma amostra (ex.: à noite) não geram duplicatas.
CREATE TABLE IF NOT EXISTS reading (
    device_sn    text        NOT NULL REFERENCES device (sn),
    ts           timestamptz NOT NULL,
    local_date   date        NOT NULL,  -- dia no fuso da usina
    pac_w        real,                  -- potência CA de saída
    ppv_w        real,                  -- potência CC total
    vpv1_v       real,                  -- string 1
    ipv1_a       real,
    ppv1_w       real,
    vpv2_v       real,                  -- string 2 (nulo/zero com uma string)
    ipv2_a       real,
    ppv2_w       real,
    vac_v        real,
    iac_a        real,
    fac_hz       real,
    e_today_kwh  real,
    e_total_kwh  real,
    temp_c       real,
    status       integer,               -- código de estado da Growatt
    raw          jsonb       NOT NULL,  -- resposta completa, para reprocessar
    collected_at timestamptz NOT NULL DEFAULT now(),
    PRIMARY KEY (device_sn, ts)
);

CREATE INDEX IF NOT EXISTS reading_local_date_idx ON reading (local_date);

-- Uma linha por ciclo do coletor. Separa "coletor/nuvem falhou" de
-- "inversor parou de gerar" na hora de montar alertas.
CREATE TABLE IF NOT EXISTS collector_run (
    id          bigserial PRIMARY KEY,
    started_at  timestamptz NOT NULL,
    finished_at timestamptz NOT NULL DEFAULT now(),
    ok          boolean     NOT NULL,
    inserted    integer     NOT NULL DEFAULT 0,
    error       text
);

CREATE INDEX IF NOT EXISTS collector_run_started_idx ON collector_run (started_at DESC);

CREATE OR REPLACE VIEW daily_energy AS
SELECT device_sn,
       local_date,
       max(e_today_kwh) AS energy_kwh,
       max(pac_w)       AS peak_pac_w,
       count(*)         AS samples
FROM reading
GROUP BY device_sn, local_date;

CREATE OR REPLACE VIEW monthly_energy AS
SELECT device_sn,
       date_trunc('month', local_date)::date AS month,
       sum(energy_kwh)                       AS energy_kwh,
       count(*)                              AS days
FROM daily_energy
GROUP BY device_sn, date_trunc('month', local_date);
