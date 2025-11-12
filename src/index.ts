import './elastic-apm-start.js';
import { Kafka } from 'kafkajs';
import express from 'express';

async function run() {
    const kafka = new Kafka({
        brokers: ['kafka:19092'],
        clientId: 'development-kafka-service',
        retry: {
            retries: 32
        },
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
    consumer.on('consumer.group_join', () => {
        console.log('Consumer connected');
    });

    const app = express();
    app.get('/health', (req, res) => {
        console.log('Health route called');
        res.send('OK');
    });

    app.get('/error', (req, res) => {
        console.log('Error route called');
        throw new Error('Error route called');
    });

    app.listen(3000, () => {
        console.log('Server is running on port 3000');
    });
}

run();