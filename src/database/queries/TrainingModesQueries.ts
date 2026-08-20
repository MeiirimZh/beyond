export const CREATE_TABLE = `
    CREATE TABLE IF NOT EXISTS training_modes (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT,
        display_text TEXT
    );
`;

export const INSERT = `
    INSERT INTO training_modes (name, display_text) VALUES
    (?, ?);
`;

export const DROP_TABLE = `
    DROP TABLE IF EXISTS training_modes;
`;