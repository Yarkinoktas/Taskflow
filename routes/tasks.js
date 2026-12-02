const express = require('express')
const router = express.Router();

let tasks = []
let nextId = 1;
const STATUSES = ['todo', 'in-progress', 'done'];

router.get('/', (req, res) => {
    res.json(tasks);
});

router.post('/', (req, res) => {
    const { title, description = '', status = 'todo' } = req.body;

    if (!title || typeof title !== 'string' || !title.trim()) {
        return res.status(400).json({ error: 'title alanı zorunludur' });
    }

    if (!STATUSES.includes(status)) {
        return res.status(400).json({ error: `status şunlardan biri olmalı: ${STATUSES.join(', ')}` });
    }

    const now = new Date().toISOString();
    const task = {
        id: nextId++,
        title: title.trim(),
        description,
        status,
        createdAt: now,
        updatedAt: now,
    };

    tasks.push(task);
    res.status(201).json(task);
});

router.get('/:id', (req, res) => {
    const task = tasks.find((t) => t.id === Number(req.params.id));

    if (!task) {
        return res.status(404).json({ error: 'görev bulunamadı' });
    }

    res.json(task);
});

router.put('/:id', (req, res) => {
    const task = tasks.find((t) => t.id === Number( req.params.id));

    if (!task) {
        return res.status(404).json({ error: 'görev bulunamadı' });
    }

    const { title, description, status } = req.body;

    if (title !== undefined) {
        if (typeof title !== 'string' || !title.trim()) {
            return res.status(400).json({ error: 'title boş olamaz' });
        }
        task.title = title.trim();
    }

    if (description !== undefined) task.description = description;
    if (status !== undefined) {
        if (!STATUSES.includes(status)) {
            return res.status(400).json({ error: `status şunlardan biri olmalı: ${STATUSES.join(', ')}` });
        }
        task.status = status;
    }

    task.updatedAt = new Date().toISOString();
    res.json(task);
});

router.delete('/:id', (req,res) => {
    const taskIndex = tasks.findIndex((t) => t.id === Number(req.params.id));

    if (taskIndex === -1) {
        return res.status(404).json({ error: 'görev bulunamadı' });
    }

    const[removed] = tasks.splice(taskIndex, 1);
    res.json({ message: 'görev silindi', task: removed });
});

module.exports = router;