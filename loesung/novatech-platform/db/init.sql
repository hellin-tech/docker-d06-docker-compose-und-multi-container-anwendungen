-- NovaTech Datenbank-Initialisierung
CREATE TABLE IF NOT EXISTS sensordaten (
    id SERIAL PRIMARY KEY,
    sensor_id VARCHAR(50) NOT NULL,
    typ VARCHAR(30) NOT NULL,
    wert FLOAT NOT NULL,
    einheit VARCHAR(10) NOT NULL,
    erstellt_am TIMESTAMP DEFAULT NOW()
);

INSERT INTO sensordaten (sensor_id, typ, wert, einheit) VALUES
  ('temp-001', 'temperature', 22.5, '°C'),
  ('temp-002', 'temperature', 23.1, '°C'),
  ('hum-001', 'humidity', 45.2, '%'),
  ('hum-002', 'humidity', 48.7, '%'),
  ('pres-001', 'pressure', 1013.25, 'hPa');
