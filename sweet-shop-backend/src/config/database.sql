-- Sweet Shop Management System Database Schema
-- Run this script to set up the database tables

-- Users table
CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    username VARCHAR(255) UNIQUE NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    role VARCHAR(50) DEFAULT 'user',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Sweets table
CREATE TABLE IF NOT EXISTS sweets (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    category VARCHAR(255) NOT NULL,
    price DECIMAL(10, 2) NOT NULL,
    quantity INTEGER NOT NULL DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
    
-- Create index for faster searches
CREATE INDEX IF NOT EXISTS idx_sweets_name ON sweets(name);
CREATE INDEX IF NOT EXISTS idx_sweets_category ON sweets(category);
CREATE INDEX IF NOT EXISTS idx_sweets_price ON sweets(price);

-- Sample data (optional)
INSERT INTO sweets (name, category, price, quantity) VALUES
    ('Chocolate Bar', 'Chocolate', 5.99, 100),
    ('Gummy Bears', 'Candy', 3.99, 150),
    ('Lollipop', 'Candy', 1.99, 200),
    ('Caramel', 'Toffee', 4.99, 80),
    ('Marshmallow', 'Soft Candy', 2.99, 120)
ON CONFLICT DO NOTHING;

