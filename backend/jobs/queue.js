const { Queue } = require("bullmq");
const IORedis = require("ioredis");

const redisConnection = process.env.REDIS_URL
  ? new IORedis(process.env.REDIS_URL, { maxRetriesPerRequest: null })
  : null;

const notificationQueue = redisConnection
  ? new Queue("notifications", { connection: redisConnection })
  : null;

module.exports = { notificationQueue };
