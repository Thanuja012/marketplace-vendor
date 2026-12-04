-- marketplace_db seed script
-- Run this ONLY if you want to manually seed data instead of using the Spring Boot DataSeeder.
-- The application auto-seeds on first startup via DataSeeder.java.

CREATE DATABASE IF NOT EXISTS marketplace_db
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE marketplace_db;
