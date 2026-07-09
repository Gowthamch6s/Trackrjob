const express = require('express');
const cors = require('cors');
require('dotenv').config();
const pool = require('./db'); // Removed curly braces to grab direct connection export

const app = express();
const PORT = process.env.PORT || 5000;

// 1. MIDDLEWARE CONFIGURATION
// Configures cross-origin resource access for both your React app and your specific Chrome Extension
app.use(cors({
  origin: [
    'http://localhost:5173', 
    'http://localhost:5174',
    'http://127.0.0.1:5173',
    'chrome-extension://kkhpmebbhnfjbphbgeblijjpigbbgnhm' // 👈 Explicit permission for your extension
  ],
  credentials: true
}));
app.use(express.json());

// 2. ROOT DIAGNOSTIC ROUTE
app.get('/', (req, res) => {
  res.json({ status: "active", engine: "TrackrJob Express API Layer" });
});

// 3. GET ROUTE: Fetch all tracked applications
app.get('/api/applications', async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT id, job_title, company_name, job_url, platform, location, job_description, sponsorship_mentioned, created_at FROM applications ORDER BY created_at DESC'
    );
    
    res.json({
      status: "success",
      results: result.rows.length,
      data: result.rows
    });
  } catch (err) {
    console.error('Database read error:', err.message);
    res.status(500).json({ status: "error", message: "Failed to fetch dashboard data fields." });
  }
});

// 4. POST ROUTE: Insert a new job entry from the extension
app.post('/api/applications', async (req, res) => {
  const { 
    job_title, 
    company_name, 
    job_url, 
    platform, 
    location, 
    job_description, 
    sponsorship_mentioned 
  } = req.body;

  try {
    const result = await pool.query(
      `INSERT INTO applications 
       (job_title, company_name, job_url, platform, location, job_description, sponsorship_mentioned) 
       VALUES ($1, $2, $3, $4, $5, $6, $7) 
       RETURNING *`,
      [job_title, company_name, job_url, platform || 'LinkedIn', location, job_description, sponsorship_mentioned]
    );

    res.status(201).json({
      status: "success",
      message: "Application tracked and recorded successfully.",
      data: result.rows[0]
    });
  } catch (err) {
    console.error('Database write error:', err.message);
    res.status(500).json({ status: "error", message: "Internal server registry storage error." });
  }
});

// 5. ENGINE START INITIATION
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});