import elasticApm from 'elastic-apm-node';

const apm = elasticApm.start({
    active: true,
    serviceName: 'development-service',
    environment: 'development',
    logLevel: 'debug'
});