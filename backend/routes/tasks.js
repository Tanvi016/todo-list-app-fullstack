import express from 'express';
import {pool} from "../db.js";
const router = express.Router();

router.get('/', async (_, res) => {
    const results = await pool.query('SELECT * FROM tasks ORDER BY id ASC');
    res.json(results.rows);
});

router.post('/', async (req, res) => {
    const {title} = req.body;
    const results = await pool.query(
        "INSERT INTO tasks (title) VALUES ($1) RETURNING *",
        [title]
    );
    res.json(results.rows[0]);
});

router.patch('/:id', async (req, res) => {
    const {id} = req.params;
    const results = await pool.query(
        "UPDATE tasks SET completed = NOT completed WHERE id = $1 RETURNING *",
        [id]
    );
    res.json(results.rows[0]);
});

router.put('/:id', async (req, res) => {
    const {id} = req.params;
    const {title} = req.body;
    const results = await pool.query(
        "UPDATE tasks SET title = $1 WHERE id = $2 RETURNING *",
        [title, id]
    );
    res.json(results.rows[0]);
});

router.delete('/:id', async (req, res) => {
    const {id} = req.params;
    await pool.query("DELETE FROM tasks WHERE id = $1", [id]);
    res.json({success: true});
});

export default router;