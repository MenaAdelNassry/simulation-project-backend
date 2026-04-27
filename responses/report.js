const formatReportResponse = (report) => ({
    reportId: report.id,
    reportName: report.reportName,
    patientCount: report.patientCount,
    data: report.rawResults,
    summary: {
        avgWaitTime: report.avgWaitTime,
        serverUtilization: report.serverUtilization,
        avgService: report.avgService,
        maxWait: report.maxWait
    },
    createdAt: report.createdAt
});

module.exports = { formatReportResponse };