const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const SimulationReport = sequelize.define('SimulationReport', {
    id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true
    },
    reportName: {
        type: DataTypes.STRING,
        allowNull: false,
        defaultValue: "Simulation Run"
    },
    patientCount: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    maxWait: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    configUsed: {
        type: DataTypes.TEXT, 
        get() {
            return JSON.parse(this.getDataValue('configUsed'));
        },
        set(value) {
            this.setDataValue('configUsed', JSON.stringify(value));
        }
    },
    rawResults: {
        type: DataTypes.TEXT,
        get() {
            return JSON.parse(this.getDataValue('rawResults'));
        },
        set(value) {
            this.setDataValue('rawResults', JSON.stringify(value));
        }
    },
    avgWaitTime: {
        type: DataTypes.FLOAT
    },
    avgService: {
        type: DataTypes.FLOAT
    },
    serverUtilization: {
        type: DataTypes.TEXT,
        get() { return JSON.parse(this.getDataValue('serverUtilization')); },
        set(value) { this.setDataValue('serverUtilization', JSON.stringify(value)); }
    }
}, {
    timestamps: true 
});

module.exports = SimulationReport;