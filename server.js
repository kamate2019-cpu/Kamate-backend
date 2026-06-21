const express = require('express');
const cors = require('cors');
const app = express();
const port = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Root route - this fixes the 502 error
app.get('/', (req, res) => {
  res.json({ 
    status: 'Kamal backend is live',
    port: port,
    timestamp: new Date().toISOString()
  });
});

// Test API route
app.get('/api/test', (req, res) => {
  res.json({ 
    message: 'API working',
    data: 'Your backend is responding'
  });
});

// Add your other routes here
// app.get('/api/users', (req, res) => { ... });
// app.post('/api/data', (req, res) => { ... });

// Start server - must use process.env.PORT for Railway
const PORT = process.env.PORT || 3000;
app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running on port ${PORT}`);
});