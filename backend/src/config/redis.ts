/**
 * redis.ts
 * ------------------------------------------------------
 * This file exports a Redis connection object thatBullMQ
 * (Queue + Worker) uses to communicate with Redis.
 */

import { RedisOptions } from "ioredis";

export const redis: RedisOptions = {
  host: "127.0.0.1",   // Redis running locally (Docker)
  port: 6379,          // Default Redis port
};
