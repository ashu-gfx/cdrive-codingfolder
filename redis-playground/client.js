const Redis = require('ioredis');

// connect to the Redis running inside Docker container
const client = new Redis({
  host: '127.0.0.1',
  port: 6379
});

module.exports = client;
