export const CREATE_TABLE = `
    CREATE TABLE IF NOT EXISTS problems (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        expression TEXT,
        mode_id INTEGER REFERENCES training_modes(id),
        is_solved BOOL,
        seconds_taken INTEGER,
        date DATE
    );
`;

export const INSERT = `
    INSERT INTO problems (expression, mode_id, is_solved, seconds_taken, date) VALUES
    (?, ?, ?, ?, ?);
`;

export const DROP_TABLE = `
    DROP TABLE IF EXISTS problems;
`;