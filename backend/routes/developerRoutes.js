// backend/routes/developerRoutes.js
const express = require('express');
const router = express.Router();
const controller = require('../controllers/developerController');

router.get('/', controller.getAllDevelopers);
router.post('/', controller.createDeveloper);

module.exports = router;
