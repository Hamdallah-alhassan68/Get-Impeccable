-- =====================================================================
--  GET IMPECCABLE — DATABASE SCHEMA
--  Import this file into phpMyAdmin / MySQL to create the database.
--  Database name: get_impeccable
-- =====================================================================

CREATE DATABASE IF NOT EXISTS get_impeccable
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE get_impeccable;

-- ---------------------------------------------------------------
-- 1. NEWSLETTER SUBSCRIBERS
-- ---------------------------------------------------------------
CREATE TABLE IF NOT EXISTS newsletter_subscribers (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  email VARCHAR(255) NOT NULL UNIQUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- ---------------------------------------------------------------
-- 2. CONTACT MESSAGES
-- ---------------------------------------------------------------
CREATE TABLE IF NOT EXISTS contact_messages (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  subject VARCHAR(255) DEFAULT NULL,
  message TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- ---------------------------------------------------------------
-- 3. PARTNERSHIP APPLICATIONS
-- ---------------------------------------------------------------
CREATE TABLE IF NOT EXISTS partnership_applications (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  organization VARCHAR(255) DEFAULT NULL,
  partnership_type VARCHAR(255) DEFAULT NULL,
  message TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- ---------------------------------------------------------------
-- 4. DELEGATE APPLICATIONS
-- ---------------------------------------------------------------
CREATE TABLE IF NOT EXISTS delegate_applications (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  country VARCHAR(255) DEFAULT NULL,
  age VARCHAR(10) DEFAULT NULL,
  motivation TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- ---------------------------------------------------------------
-- 5. DONATIONS / PLEDGES
-- ---------------------------------------------------------------
CREATE TABLE IF NOT EXISTS donations (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) DEFAULT NULL,
  email VARCHAR(255) DEFAULT NULL,
  amount VARCHAR(50) DEFAULT NULL,
  frequency VARCHAR(20) DEFAULT 'one-time',
  cause VARCHAR(255) DEFAULT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- ---------------------------------------------------------------
-- 6. CLASS RESERVATIONS
-- ---------------------------------------------------------------
CREATE TABLE IF NOT EXISTS class_reservations (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) DEFAULT NULL,
  email VARCHAR(255) DEFAULT NULL,
  class_name VARCHAR(255) DEFAULT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- ---------------------------------------------------------------
-- 7. OPPORTUNITY NOTIFICATIONS ("notify me" signups)
-- ---------------------------------------------------------------
CREATE TABLE IF NOT EXISTS opportunity_signups (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) DEFAULT NULL,
  email VARCHAR(255) NOT NULL,
  interest VARCHAR(255) DEFAULT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;