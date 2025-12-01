// ===============================================
// TRHS-NEW SERVER (clean, stable Express 4 build)
// ===============================================

const express = require('express');
const path = require('path');
const app = express();

// -----------------------------------------------
// SIMPLE REQUEST LOGGER
// -----------------------------------------------
app.use((req, res, next) => {
    console.log(`[TRHS-NEW] ${req.method} ${req.url}`);
    next();
});

// -----------------------------------------------
// STATIC FILES (public/)
// -----------------------------------------------
app.use(express.static(path.join(__dirname, 'public')));

// -----------------------------------------------
// API ROUTES
// -----------------------------------------------
app.use('/api', require('./src/routes/api'));

// -----------------------------------------------
// CATCH-ALL FALLBACK ROUTE (SAFE FOR EXPRESS 4/5)
// -----------------------------------------------
app.use((req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// -----------------------------------------------
// START SERVER
// -----------------------------------------------
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`TRHS-NEW server running on port ${PORT}`);
});
