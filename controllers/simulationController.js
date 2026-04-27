const SimulationReport = require('../models/SimulationReport');
const { runSimulation, calculateStats } = require('../services/simulationEngine');
const { formatReportResponse } = require('../responses/report');
const { asyncHandler } = require("../utilities/asyncHandler");

exports.createSimulation = asyncHandler(async (req, res) => {
    const { reportName, patientCount, arrivalTable, servers } = req.body;

    // Starting the engine
    const results = runSimulation(patientCount, arrivalTable, servers);
    
    // Statistics account
    const stats = calculateStats(results, servers);

    // Saving in the database
    const newReport = await SimulationReport.create({
        reportName: reportName || `Run ${new Date().toLocaleTimeString()}`,
        patientCount,
        configUsed: { arrivalTable, servers },
        rawResults: results,
        ...stats // avgWaitTime, avgService, etc.
    });

    res.status(201).json({
        success: true,
        ...formatReportResponse(newReport)
    });
});

exports.getHistory = asyncHandler(async (req, res) => {
    const reports = await SimulationReport.findAll({
        attributes: ['id', 'reportName', 'patientCount', 'avgWaitTime', 'createdAt'],
        order: [['createdAt', 'DESC']]
    });
    res.status(200).json({ success: true, data: reports });
});

exports.getDashboardById = asyncHandler(async (req, res) => {
    const report = await SimulationReport.findByPk(req.params.id);

    if (!report) {
        return res.status(404).json({ success: false, message: "Report not found" });
    }

    res.status(200).json({
        success: true,
        ...formatReportResponse(report)
    });
});