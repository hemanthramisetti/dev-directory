// backend/server.js
const express = require('express');
const cors = require('cors');
const developerRoutes = require('./routes/developerRoutes');

const app = express();
app.use(express.json());
app.use(cors());

app.use('/developers', developerRoutes);

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Backend listening on port ${PORT}`));
