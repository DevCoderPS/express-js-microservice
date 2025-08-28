const os = require('os');
const v8 = require('v8');

const healthCheck = (req, res) => {
    const health = {
        status: 'OK',
        timestamp: new Date().toISOString(),
        uptime: process.uptime(),
        memory: process.memoryUsage(),
        cpu: os.loadavg(),
        heap: v8.getHeapStatistics()
    };
    
    res.status(200).json(health);
};

const readinessCheck = (req, res) => {
  // Add your service-specific readiness checks here
  // For example: database connection, external service availability
  
    const readiness = {
        status: 'READY',
        timestamp: new Date().toISOString(),
        services: {
        database: 'connected', // This should be dynamic based on actual checks
        cache: 'connected'
        }
    };
    
    res.status(200).json(readiness);
};

module.exports = { healthCheck, readinessCheck };