-- Garage Guide Unit 2
-- Initial sample data
-- Run after Spring Boot creates the database tables

USE garage_guide;

-- Insert sample vehicles into an empty database
INSERT INTO vehicle (year, make, model, type)
SELECT 1996, 'Toyota', 'Supra', 'Car'
WHERE NOT EXISTS (
    SELECT 1 FROM vehicle
    WHERE year = 1996
    AND make = 'Toyota'
    AND model = 'Supra'
    AND type = 'Car'
);

INSERT INTO vehicle (year, make, model, type)
SELECT 2011, 'Honda', 'Civic Si Coupe', 'Car'
WHERE NOT EXISTS (
    SELECT 1 FROM vehicle
    WHERE year = 2011
    AND make = 'Honda'
    AND model = 'Civic Si Coupe'
    AND type = 'Car'
);

INSERT INTO vehicle (year, make, model, type)
SELECT 1993, 'Mazda', 'RX-7', 'Car'
WHERE NOT EXISTS (
    SELECT 1 FROM vehicle
    WHERE year = 1993
    AND make = 'Mazda'
    AND model = 'RX-7'
    AND type = 'Car'
);

INSERT INTO vehicle (year, make, model, type)
SELECT 1998, 'Toyota', 'MR2', 'Car'
WHERE NOT EXISTS (
    SELECT 1 FROM vehicle
    WHERE year = 1998
    AND make = 'Toyota'
    AND model = 'MR2'
    AND type = 'Car'
);

INSERT INTO vehicle (year, make, model, type)
SELECT 2019, 'Honda', 'Rebel 500', 'Motorcycle'
WHERE NOT EXISTS (
    SELECT 1 FROM vehicle
    WHERE year = 2019
    AND make = 'Honda'
    AND model = 'Rebel 500'
    AND type = 'Motorcycle'
);

-- Insert Toyota Supra owner's manual
INSERT INTO manual (manual_type, url, vehicle_id)
SELECT
    'Owner''s Manual',
    'https://carmanuals2.com/toyota/supra-1996-owner-s-manual-88666',
    v.id
FROM vehicle v
WHERE v.year = 1996
AND v.make = 'Toyota'
AND v.model = 'Supra'
AND v.type = 'Car'
AND NOT EXISTS (
    SELECT 1 FROM manual m
    WHERE m.vehicle_id = v.id
    AND m.manual_type = 'Owner''s Manual'
);

-- Insert Toyota Supra service manual
INSERT INTO manual (manual_type, url, vehicle_id)
SELECT
    'Service Manual',
    'https://tsrm.sasquatchvc.com/mk4/tsrm',
    v.id
FROM vehicle v
WHERE v.year = 1996
AND v.make = 'Toyota'
AND v.model = 'Supra'
AND v.type = 'Car'
AND NOT EXISTS (
    SELECT 1 FROM manual m
    WHERE m.vehicle_id = v.id
    AND m.manual_type = 'Service Manual'
);

-- Insert Honda Civic owner's manual
INSERT INTO manual (manual_type, url, vehicle_id)
SELECT
    'Owner''s Manual',
    'https://www.manua.ls/honda/civic-si-coupe-2011/manual',
    v.id
FROM vehicle v
WHERE v.year = 2011
AND v.make = 'Honda'
AND v.model = 'Civic Si Coupe'
AND v.type = 'Car'
AND NOT EXISTS (
    SELECT 1 FROM manual m
    WHERE m.vehicle_id = v.id
    AND m.manual_type = 'Owner''s Manual'
);

-- Insert Mazda RX-7 service manual
INSERT INTO manual (manual_type, url, vehicle_id)
SELECT
    'Service Manual',
    'https://www.jdmfsm.info/Auto/Japan/Mazda/RX7/1993%20Mazda%20RX7%20Workshop%20Manual/',
    v.id
FROM vehicle v
WHERE v.year = 1993
AND v.make = 'Mazda'
AND v.model = 'RX-7'
AND v.type = 'Car'
AND NOT EXISTS (
    SELECT 1 FROM manual m
    WHERE m.vehicle_id = v.id
    AND m.manual_type = 'Service Manual'
);

-- Verify sample data
SELECT * FROM vehicle;
SELECT * FROM manual;