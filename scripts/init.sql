-- Script di inizializzazione per il database Fantacalcio
-- Questo file viene eseguito automaticamente quando il container PostgreSQL viene avviato

-- Crea estensioni necessarie
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pg_trgm";

-- Crea database se non esiste
SELECT 'CREATE DATABASE fantacalcio'
WHERE NOT EXISTS (SELECT FROM pg_database WHERE datname = 'fantacalcio')\gexec

-- Connetti al database fantacalcio
\c fantacalcio;

-- Crea estensioni nel database fantacalcio
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pg_trgm";

-- Imposta timezone di default
SET timezone = 'Europe/Rome';

-- Crea utente per l'app se non esiste
DO $$
BEGIN
    IF NOT EXISTS (SELECT FROM pg_catalog.pg_roles WHERE rolname = 'fantacalcio') THEN
        CREATE ROLE fantacalcio WITH LOGIN PASSWORD 'fantacalcio';
    END IF;
END
$$;

-- Concedi privilegi all'utente
GRANT ALL PRIVILEGES ON DATABASE fantacalcio TO fantacalcio;
GRANT ALL PRIVILEGES ON SCHEMA public TO fantacalcio;

-- Crea schema per le funzioni di utilità
CREATE SCHEMA IF NOT EXISTS utils;

-- Funzione per generare codici di invito
CREATE OR REPLACE FUNCTION utils.generate_invite_code(length INTEGER DEFAULT 8)
RETURNS TEXT AS $$
DECLARE
    chars TEXT := 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    result TEXT := '';
    i INTEGER := 0;
BEGIN
    FOR i IN 1..length LOOP
        result := result || substr(chars, floor(random() * length(chars))::INTEGER + 1, 1);
    END LOOP;
    RETURN result;
END;
$$ LANGUAGE plpgsql;

-- Funzione per calcolare l'età
CREATE OR REPLACE FUNCTION utils.calculate_age(birth_date DATE)
RETURNS INTEGER AS $$
BEGIN
    RETURN EXTRACT(YEAR FROM AGE(birth_date));
END;
$$ LANGUAGE plpgsql;

-- Funzione per formattare i prezzi
CREATE OR REPLACE FUNCTION utils.format_price(amount INTEGER)
RETURNS TEXT AS $$
BEGIN
    RETURN amount || ' crediti';
END;
$$ LANGUAGE plpgsql;

-- Concedi privilegi sulle funzioni
GRANT EXECUTE ON ALL FUNCTIONS IN SCHEMA utils TO fantacalcio;

-- Imposta il database come predefinito per l'utente
ALTER USER fantacalcio SET search_path TO public, utils;

-- Crea indici per migliorare le performance
-- (Questi verranno creati automaticamente da Sequelize, ma li definiamo qui per completezza)

-- Indici per le tabelle principali
-- Users
CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
CREATE INDEX IF NOT EXISTS idx_users_created_at ON users(created_at);

-- Leagues
CREATE INDEX IF NOT EXISTS idx_leagues_invite_code ON leagues(invite_code);
CREATE INDEX IF NOT EXISTS idx_leagues_mode ON leagues(mode);
CREATE INDEX IF NOT EXISTS idx_leagues_status ON leagues(status);

-- Players
CREATE INDEX IF NOT EXISTS idx_players_team_name ON players(team_name);
CREATE INDEX IF NOT EXISTS idx_players_roles_classic ON players(roles_classic);
CREATE INDEX IF NOT EXISTS idx_players_price_current ON players(price_current);

-- PlayerStats
CREATE INDEX IF NOT EXISTS idx_player_stats_gameweek ON player_stats(gameweek_id);
CREATE INDEX IF NOT EXISTS idx_player_stats_player ON player_stats(player_id);
CREATE INDEX IF NOT EXISTS idx_player_stats_goals ON player_stats(goals);
CREATE INDEX IF NOT EXISTS idx_player_stats_assists ON player_stats(assists);

-- Teams
CREATE INDEX IF NOT EXISTS idx_teams_league ON teams(league_id);
CREATE INDEX IF NOT EXISTS idx_teams_user ON teams(user_id);

-- Scores
CREATE INDEX IF NOT EXISTS idx_scores_league ON scores(league_id);
CREATE INDEX IF NOT EXISTS idx_scores_gameweek ON scores(gameweek_id);
CREATE INDEX IF NOT EXISTS idx_scores_total ON scores(total);

-- Articoli
CREATE INDEX IF NOT EXISTS idx_articles_slug ON articles(slug);
CREATE INDEX IF NOT EXISTS idx_articles_type ON articles(type);
CREATE INDEX IF NOT EXISTS idx_articles_status ON articles(status);
CREATE INDEX IF NOT EXISTS idx_articles_published_at ON articles(published_at);

-- Aste
CREATE INDEX IF NOT EXISTS idx_auctions_league ON auctions(league_id);
CREATE INDEX IF NOT EXISTS idx_auctions_status ON auctions(status);
CREATE INDEX IF NOT EXISTS idx_auctions_ends_at ON auctions(ends_at);

-- Notifiche
CREATE INDEX IF NOT EXISTS idx_notifications_user ON notifications(user_id);
CREATE INDEX IF NOT EXISTS idx_notifications_read ON notifications(is_read);

-- Imposta statistiche del database
ANALYZE;

-- Messaggio di completamento
SELECT 'Database Fantacalcio inizializzato con successo!' AS message;
