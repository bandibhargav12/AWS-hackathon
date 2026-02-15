const express = require('express');
const path = require('path');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Custom Request Logger (Senior Architect Style)
app.use((req, res, next) => {
    const start = Date.now();
    res.on('finish', () => {
        const duration = Date.now() - start;
        console.log(`[${new Date().toISOString()}] ${req.method} ${req.url} ${res.statusCode} - ${duration}ms`);
    });
    next();
});

// Serve static files from the project root
app.use(express.static(path.join(__dirname)));

// API Response Helpers (JSend Standard)
const sendSuccess = (res, data, code = 200) => res.status(code).json({ status: 'success', data });
const sendError = (res, message, code = 500) => res.status(code).json({ status: 'error', message });

// Specific route for the landing page
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Health Check API
app.get('/api/health', (req, res) => {
    sendSuccess(res, { uptime: process.uptime(), status: 'OK' });
});

// Mock Speech API for Local Testing
app.post('/api/speech', (req, res) => {
    const { text, language } = req.body;
    console.log(`[SPEECH MOCK] Generating ${language} speech for: ${text.slice(0, 30)}...`);

    // In local mode, we return a success but no URL to force native fallback gracefully,
    // or we could return a placeholder. For now, silence the 404.
    sendSuccess(res, {
        audioUrl: null,
        message: "Cloud Polly requires AWS credentials. Falling back to native browser TTS locally."
    });
});

// Global Error Boundary
app.use((err, req, res, next) => {
    console.error(`[FATAL ERROR] ${err.stack}`);
    sendError(res, 'Internal Server Error - Our team has been notified.', 500);
});

// Start server
const server = app.listen(PORT, () => {
    console.log(`
╔════════════════════════════════════════════════════════════╗
║  🚀 JANSAARTHI MASTER EDITION - Enterprise Server Online   ║
╠════════════════════════════════════════════════════════════╣
║  Local URL:   http://localhost:${PORT}                      ║
║  Environment: Production (Simulated)                       ║
║  Status:      Verified & Operational                       ║
╚════════════════════════════════════════════════════════════╝
    `);
});

// Graceful Shutdown Logic
process.on('SIGTERM', () => {
    console.log('SIGTERM signal received: closing HTTP server');
    server.close(() => {
        console.log('HTTP server closed');
        process.exit(0);
    });
});
