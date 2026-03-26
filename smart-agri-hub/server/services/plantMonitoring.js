// Plant monitoring service with smart alerts and recommendations
class PlantMonitoringService {
  // Check moisture levels and generate alerts
  checkMoisture(soilMoisture, cropType = 'general') {
    const alerts = [];
    const recommendations = [];

    const moistureThresholds = {
      rice: { min: 40, max: 80 },
      wheat: { min: 30, max: 70 },
      corn: { min: 40, max: 75 },
      vegetables: { min: 50, max: 80 },
      general: { min: 40, max: 70 },
    };

    const threshold = moistureThresholds[cropType] || moistureThresholds.general;

    if (soilMoisture < threshold.min) {
      alerts.push({
        type: 'Low soil moisture - Irrigation needed',
        level: 'high',
      });
      recommendations.push({
        type: `Increase irrigation frequency. Current: ${soilMoisture}%, Target: ${threshold.min}-${threshold.max}%`,
        category: 'irrigation',
      });
    } else if (soilMoisture > threshold.max) {
      alerts.push({
        type: 'High soil moisture - Risk of fungal diseases',
        level: 'medium',
      });
      recommendations.push({
        type: 'Reduce irrigation. Improve drainage. Current: ' + soilMoisture + '%',
        category: 'general',
      });
    }

    return { alerts, recommendations };
  }

  // Check temperature and generate recommendations
  checkTemperature(temperature, cropType = 'general') {
    const alerts = [];
    const recommendations = [];

    const tempThresholds = {
      rice: { min: 15, max: 35 },
      wheat: { min: 5, max: 25 },
      corn: { min: 10, max: 32 },
      vegetables: { min: 10, max: 28 },
      general: { min: 10, max: 30 },
    };

    const threshold = tempThresholds[cropType] || tempThresholds.general;

    if (temperature < threshold.min) {
      alerts.push({
        type: 'Temperature below optimal range',
        level: 'medium',
      });
      recommendations.push({
        type: `Temperature ${temperature}°C is below optimal. Use frost protection if needed.`,
        category: 'general',
      });
    } else if (temperature > threshold.max) {
      alerts.push({
        type: 'Temperature above optimal range - Heat stress risk',
        level: 'high',
      });
      recommendations.push({
        type: `High temperature ${temperature}°C. Ensure adequate irrigation and mulching.`,
        category: 'irrigation',
      });
    }

    return { alerts, recommendations };
  }

  // Check humidity and pest risk
  checkHumidity(humidity, cropType = 'general') {
    const alerts = [];
    const recommendations = [];

    if (humidity > 80) {
      alerts.push({
        type: 'High humidity - Fungal disease risk',
        level: 'high',
      });
      recommendations.push({
        type: 'Improve air circulation. Apply fungicide if necessary. Current humidity: ' + humidity + '%',
        category: 'pest-control',
      });
    } else if (humidity < 20) {
      alerts.push({
        type: 'Low humidity - Pest infestation risk',
        level: 'medium',
      });
      recommendations.push({
        type: 'Monitor for pests. Maintain adequate irrigation. Current humidity: ' + humidity + '%',
        category: 'pest-control',
      });
    }

    return { alerts, recommendations };
  }

  // Generate fertilizer recommendations based on crop and conditions
  generateFertilizerRecommendations(cropType, soilMoisture, nitrogen = null) {
    const recommendations = [];

    const cropNeeds = {
      rice: {
        nitrogen: 100,
        phosphorus: 50,
        potassium: 40,
      },
      wheat: {
        nitrogen: 120,
        phosphorus: 60,
        potassium: 60,
      },
      corn: {
        nitrogen: 150,
        phosphorus: 70,
        potassium: 60,
      },
      vegetables: {
        nitrogen: 100,
        phosphorus: 80,
        potassium: 120,
      },
    };

    const needs = cropNeeds[cropType] || cropNeeds.vegetables;

    recommendations.push({
      type: `Apply balanced fertilizer: N${needs.nitrogen}:P${needs.phosphorus}:K${needs.potassium}`,
      category: 'fertilizer',
    });

    if (soilMoisture < 30) {
      recommendations.push({
        type: 'Optimize fertilizer timing - Apply after irrigation for better absorption',
        category: 'fertilizer',
      });
    }

    return recommendations;
  }

  // Overall health check
  checkCropHealth(data, cropType = 'general') {
    const allAlerts = [];
    const allRecommendations = [];

    if (data.soilMoisture !== null) {
      const { alerts, recommendations } = this.checkMoisture(data.soilMoisture, cropType);
      allAlerts.push(...alerts);
      allRecommendations.push(...recommendations);
    }

    if (data.temperature !== null) {
      const { alerts, recommendations } = this.checkTemperature(data.temperature, cropType);
      allAlerts.push(...alerts);
      allRecommendations.push(...recommendations);
    }

    if (data.humidity !== null) {
      const { alerts, recommendations } = this.checkHumidity(data.humidity, cropType);
      allAlerts.push(...alerts);
      allRecommendations.push(...recommendations);
    }

    const fertilizerRecs = this.generateFertilizerRecommendations(cropType, data.soilMoisture);
    allRecommendations.push(...fertilizerRecs);

    return {
      alerts: allAlerts,
      recommendations: allRecommendations,
      healthScore: this.calculateHealthScore(data, cropType),
    };
  }

  // Calculate overall crop health score (0-100)
  calculateHealthScore(data, cropType = 'general') {
    let score = 100;

    // Moisture factor (30%)
    if (data.soilMoisture !== null) {
      const threshold = {
        rice: { min: 40, max: 80 },
        wheat: { min: 30, max: 70 },
        corn: { min: 40, max: 75 },
        vegetables: { min: 50, max: 80 },
        general: { min: 40, max: 70 },
      }[cropType] || { min: 40, max: 70 };

      if (
        data.soilMoisture < threshold.min ||
        data.soilMoisture > threshold.max
      ) {
        score -= 30;
      }
    }

    // Temperature factor (25%)
    if (data.temperature !== null) {
      const threshold = {
        rice: { min: 15, max: 35 },
        wheat: { min: 5, max: 25 },
        corn: { min: 10, max: 32 },
        vegetables: { min: 10, max: 28 },
        general: { min: 10, max: 30 },
      }[cropType] || { min: 10, max: 30 };

      if (
        data.temperature < threshold.min ||
        data.temperature > threshold.max
      ) {
        score -= 25;
      }
    }

    // Humidity factor (25%)
    if (data.humidity !== null) {
      if (data.humidity > 85 || data.humidity < 15) {
        score -= 25;
      }
    }

    return Math.max(0, score);
  }
}

module.exports = new PlantMonitoringService();
