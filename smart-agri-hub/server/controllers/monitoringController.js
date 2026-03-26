const PlantMonitoring = require('../models/PlantMonitoring');
const plantMonitoringService = require('../services/plantMonitoring');

exports.createMonitoring = async (req, res) => {
  try {
    const { fieldName, cropType, soilMoisture, temperature, humidity, latitude, longitude, plantedDate, expectedHarvestDate } = req.body;
    const { id: farmerId } = req.user;

    const monitoring = new PlantMonitoring({
      farmerId,
      fieldName: fieldName || 'Field 1',
      cropType,
      soilMoisture: soilMoisture || null,
      temperature: temperature || null,
      humidity: humidity || null,
      location: {
        type: 'Point',
        coordinates: [longitude || 0, latitude || 0],
      },
      plantedDate,
      expectedHarvestDate,
    });

    // Generate initial health check
    const healthCheck = plantMonitoringService.checkCropHealth(
      {
        soilMoisture: soilMoisture || null,
        temperature: temperature || null,
        humidity: humidity || null,
      },
      cropType
    );

    monitoring.alerts = healthCheck.alerts.map((a) => ({
      type: a.type,
      level: a.level,
      timestamp: new Date(),
      resolved: false,
    }));

    monitoring.recommendations = healthCheck.recommendations.map((r) => ({
      type: r.type,
      category: r.category,
      timestamp: new Date(),
    }));

    await monitoring.save();

    res.status(201).json({
      message: 'Plant monitoring created successfully',
      monitoring,
      healthCheck,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateMonitoring = async (req, res) => {
  try {
    const { id } = req.params;
    const { soilMoisture, temperature, humidity, pH, nitrogen, notes } = req.body;

    const monitoring = await PlantMonitoring.findById(id);
    if (!monitoring) {
      return res.status(404).json({ message: 'Monitoring record not found' });
    }

    // Update data
    if (soilMoisture !== undefined) monitoring.soilMoisture = soilMoisture;
    if (temperature !== undefined) monitoring.temperature = temperature;
    if (humidity !== undefined) monitoring.humidity = humidity;
    if (pH !== undefined) monitoring.pH = pH;
    if (nitrogen !== undefined) monitoring.nitrogen = nitrogen;
    if (notes !== undefined) monitoring.notes = notes;

    // Generate health check
    const healthCheck = plantMonitoringService.checkCropHealth(
      {
        soilMoisture: monitoring.soilMoisture,
        temperature: monitoring.temperature,
        humidity: monitoring.humidity,
      },
      monitoring.cropType
    );

    // Update alerts and recommendations
    monitoring.alerts = healthCheck.alerts.map((a) => ({
      type: a.type,
      level: a.level,
      timestamp: new Date(),
      resolved: false,
    }));

    monitoring.recommendations = healthCheck.recommendations.map((r) => ({
      type: r.type,
      category: r.category,
      timestamp: new Date(),
    }));

    await monitoring.save();

    res.json({
      message: 'Monitoring data updated successfully',
      monitoring,
      healthCheck,
      healthScore: healthCheck.healthScore,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getMonitoringByFarmer = async (req, res) => {
  try {
    const { id: farmerId } = req.user;

    const monitoring = await PlantMonitoring.find({ farmerId }).sort({ createdAt: -1 });

    res.json({
      count: monitoring.length,
      monitoring,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getMonitoringById = async (req, res) => {
  try {
    const { id } = req.params;

    const monitoring = await PlantMonitoring.findById(id).populate('farmerId', 'name email farmDetails');
    if (!monitoring) {
      return res.status(404).json({ message: 'Monitoring record not found' });
    }

    // Generate current health check
    const healthCheck = plantMonitoringService.checkCropHealth(
      {
        soilMoisture: monitoring.soilMoisture,
        temperature: monitoring.temperature,
        humidity: monitoring.humidity,
      },
      monitoring.cropType
    );

    res.json({
      monitoring,
      healthCheck,
      healthScore: healthCheck.healthScore,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.resolveAlert = async (req, res) => {
  try {
    const { id, alertId } = req.params;

    const monitoring = await PlantMonitoring.findById(id);
    if (!monitoring) {
      return res.status(404).json({ message: 'Monitoring record not found' });
    }

    const alert = monitoring.alerts.find((a) => a._id.toString() === alertId);
    if (!alert) {
      return res.status(404).json({ message: 'Alert not found' });
    }

    alert.resolved = true;

    await monitoring.save();

    res.json({
      message: 'Alert resolved',
      monitoring,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getHealthReport = async (req, res) => {
  try {
    const { id: farmerId } = req.user;

    const monitoring = await PlantMonitoring.find({ farmerId });

    const report = {
      totalFields: monitoring.length,
      criticalAlerts: 0,
      mediumAlerts: 0,
      lowAlerts: 0,
      averageHealthScore: 0,
      fields: [],
    };

    let totalScore = 0;

    monitoring.forEach((field) => {
      const healthCheck = plantMonitoringService.checkCropHealth(
        {
          soilMoisture: field.soilMoisture,
          temperature: field.temperature,
          humidity: field.humidity,
        },
        field.cropType
      );

      healthCheck.alerts.forEach((alert) => {
        if (alert.level === 'high') report.criticalAlerts++;
        if (alert.level === 'medium') report.mediumAlerts++;
        if (alert.level === 'low') report.lowAlerts++;
      });

      totalScore += healthCheck.healthScore;

      report.fields.push({
        fieldName: field.fieldName,
        cropType: field.cropType,
        healthScore: healthCheck.healthScore,
        alertCount: healthCheck.alerts.length,
        recommendationCount: healthCheck.recommendations.length,
      });
    });

    report.averageHealthScore = monitoring.length > 0 ? Math.round(totalScore / monitoring.length) : 0;

    res.json(report);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
