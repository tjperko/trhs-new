const express = require('express');
const router = express.Router();

router.get('/status', (req, res) => {
    res.json({
        status: 'TRHS-NEW OK',
        timestamp: Date.now()
    });
});

module.exports = router;
