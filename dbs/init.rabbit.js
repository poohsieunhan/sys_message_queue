'use strict'

const amqp = require('amqplib');
//const { collection } = require('../../tip01/src/models/notification.model');

const connectToRabbitMQ = async () => {
    try {
        const connection = await amqp.connect('amqp://guest:guest@localhost:5672');
        if(!connection) {
            throw new Error('Failed to connect to RabbitMQ');
        }
        const channel = await connection.createChannel();
        if(!channel) {
            throw new Error('Failed to create channel');
        }
        return { connection, channel };
    } catch (error) {
        console.log('Error connecting to RabbitMQ:', error);
    }
}

const connectToRabbitMQForTest = async () => {
    try {
        const { connection, channel } = await connectToRabbitMQ();

        const queueName = 'test_queue';
        const messages = 'Hello World! from Test';
        await channel.assertQueue(queueName, { durable: true });
        await channel.sendToQueue(queueName, Buffer.from(messages), { persistent: true });

        await connection.close();
    } catch (error) {
        console.log('Error in test producer:', error);
    }
}

module.exports = { 
    connectToRabbitMQ,
    connectToRabbitMQForTest
};