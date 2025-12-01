const express = require('express');
const router = express.Router();
const path = require('path');
const fs = require('fs');

// Load drops JSON
const dropsPath = path.join(__dirname, '..', 'data', 'drops.json');
const getDrops = () => JSON.parse(fs.readFileSync(dropsPath, 'utf8'));

// Health check
router.get('/status', (req, res) => {
    res.json({ status: 'TRHS-NEW OK', timestamp: Date.now() });
});

// All drops
router.get('/drops', (req, res) => {
    const data = getDrops();
    res.json(data.drops);
});

// Today’s featured drop
router.get('/drop-today', (req, res) => {
    const data = getDrops();
    res.json(data.featured);
});

// Single drop by ID
router.get('/drop/:id', (req, res) => {
    const id = req.params.id;
    const data = getDrops();
    const drop = data.drops.find(d => d.id.toString() === id);

    if (!drop) {
        return res.status(404).json({ error: "Drop not found" });
    }

    res.json(drop);
});

module.exports = router;
