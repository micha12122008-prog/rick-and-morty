const express = require('express');
const { Pool } = require('pg');
const cors = require('cors');
require('dotenv').config();

const app = express();

app.use(cors({
    origin: '*',
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json());

const pool = new Pool({
    user: process.env.DB_USER,
    host: process.env.DB_HOST,
    database: process.env.DB_NAME,
    password: process.env.DB_PASSWORD,
    port: process.env.DB_PORT,
    ssl: { rejectUnauthorized: false }
});

pool.connect((err, client, release) => {
    if (err) {
        return console.error('❌ Помилка підключення до бази:', err.stack);
    }
    console.log('✅ Успішно підключено до PostgreSQL на AWS RDS');
    release();
});

app.get('/api/character', async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM characters ORDER BY id ASC');
        res.json({ results: result.rows });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

    app.get('/api/comments/:id', async (req, res) => {
    try {
        const result = await pool.query(
            'SELECT * FROM comments WHERE character_id = $1 ORDER BY created_at DESC',
            [req.params.id]
        );
        res.json(result.rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.post('/api/comments', async (req, res) => {
    const { characterId, content, author } = req.body;
    try {
        const result = await pool.query(
            'INSERT INTO comments (character_id, content, author) VALUES ($1, $2, $3) RETURNING *',
            [characterId, content, author || 'Anonymous']
        );
        res.status(201).json(result.rows[0]);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.put('/api/comments/:id', async (req, res) => {
    const { id } = req.params;
    const { content } = req.body;

    try {
        const result = await pool.query(
            'UPDATE comments SET content = $1 WHERE id = $2 RETURNING *',
            [content, id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({ error: "Коментар не знайдено" });
        }

        res.json(result.rows[0]);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.delete('/api/comments/:id', async (req, res) => {
    try {
        const result = await pool.query('DELETE FROM comments WHERE id = $1', [req.params.id]);

        if (result.rowCount === 0) {
            return res.status(404).json({ error: "Коментар не знайдено" });
        }

        res.json({ message: "Deleted successfully" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

const PORT = 80;
app.listen(PORT, '0.0.0.0', () => {
    console.log(`🚀 Server running on port ${PORT}`);
});