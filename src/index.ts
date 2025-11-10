import elasticApm from 'elastic-apm-node';
import { Kafka } from 'kafkajs';

elasticApm.start({
    active: true,
    serverUrl: 'https://apm.cnvr.in:443',
    serviceName: 'development-kafka-service',
    environment: 'development',
    logLevel: 'debug',
    transactionSampleRate: 1
});

async function run() {
    const kafka = new Kafka({
        brokers: ['kafka:19092'],
        clientId: 'development-kafka-service',
        retry: {
            retries: 32
        }
    });
    const consumer = kafka.consumer({
        groupId: 'development-kafka-service-group',
        sessionTimeout:180000,
    });
    await consumer.connect();
    await consumer.subscribe({ topic: 'test-topic', fromBeginning: true });
    await consumer.run({
        eachMessage: async ({ topic, partition, message }) => {
            console.log({
                topic,
                partition,
                key: message.key?.toString(),
                value: message.value?.toString(),
            });
        },
    });
}

run();