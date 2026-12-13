-- Garage Guide Unit 2
-- Database setup

CREATE DATABASE IF NOT EXISTS garage_guide;

-- Create database user
CREATE USER IF NOT EXISTS 'garage_admin'@'localhost'
IDENTIFIED BY 'REPLACE_WITH_YOUR_PASSWORD';

-- Grant database permissions
GRANT ALL PRIVILEGES ON garage_guide.*
TO 'garage_admin'@'localhost';

-- Select database
USE garage_guide;

-- Verify database permissions
SHOW GRANTS FOR 'garage_admin'@'localhost';