const express = require('express');
const path = require('path');
const app = express();

// Simple request logger
app.use((req, res, next) => {
    console.log(`[TRHS-NEW] ${req.method} ${req.url}`);
    next();
});

// Serve static files from public/
app.use(express.static(path.join(__dirname, 'public')));

// API routing
app.use('/api', require('./src/routes/api'));

// Fallback route for SPA-style behavior
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'public/index.html'));
});

// Start server
app.listen(3000, () => {
    console.log('TRHS-NEW is running on port 3000');
});
