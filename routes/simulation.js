const app = require('express');
const router = app.Router();
const { runSimulation } = require('../services/simulationEngine');
const { createSimulation, getHistory, getDashboardById } = require("../controllers/simulationController");

// POST /api/simulate
router.post('/', createSimulation);

// GET /api/simulate/history
router.get('/history', getHistory);

// POST /api/simulate/:id
router.get('/:id', getDashboardById);

module.exports = router;