-- Updated database schema for simple user registration and comprehensive game tracking

-- Drop existing tables and recreate with new schema
DROP TABLE IF EXISTS GameProgress;
DROP TABLE IF EXISTS GameSession;
DROP TABLE IF EXISTS User;

-- Simple user table with username/password authentication
CREATE TABLE User (
    id TEXT PRIMARY KEY,
    username TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL, -- Will store hashed password
    firstName TEXT NOT NULL,
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
    updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Game definitions table for flexibility
CREATE TABLE Game (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    category TEXT NOT NULL, -- 'geography', 'math', 'history', etc.
    subcategory TEXT, -- 'northeast', 'southeast', etc. for geography
    gameType TEXT NOT NULL, -- 'states', 'capitals', etc.
    description TEXT,
    isActive BOOLEAN DEFAULT true,
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Individual game sessions with detailed tracking
CREATE TABLE GameSession (
    id TEXT PRIMARY KEY,
    userId TEXT NOT NULL,
    gameId TEXT NOT NULL,
    startTime DATETIME NOT NULL,
    endTime DATETIME,
    totalQuestions INTEGER DEFAULT 0,
    correctAnswers INTEGER DEFAULT 0,
    accuracy REAL DEFAULT 0, -- Calculated percentage
    timeSpent INTEGER DEFAULT 0, -- milliseconds
    score INTEGER DEFAULT 0,
    completed BOOLEAN DEFAULT false,
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (userId) REFERENCES User(id) ON DELETE CASCADE,
    FOREIGN KEY (gameId) REFERENCES Game(id) ON DELETE CASCADE
);

-- User statistics per game (wins, best times, etc.)
CREATE TABLE UserGameStats (
    id TEXT PRIMARY KEY,
    userId TEXT NOT NULL,
    gameId TEXT NOT NULL,
    totalPlays INTEGER DEFAULT 0,
    wins INTEGER DEFAULT 0, -- Completed games with 100% accuracy
    bestTime INTEGER, -- Best completion time in milliseconds
    bestAccuracy REAL DEFAULT 0, -- Best accuracy percentage
    averageAccuracy REAL DEFAULT 0,
    averageTime INTEGER, -- Average completion time
    totalScore INTEGER DEFAULT 0,
    lastPlayedAt DATETIME,
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
    updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (userId) REFERENCES User(id) ON DELETE CASCADE,
    FOREIGN KEY (gameId) REFERENCES Game(id) ON DELETE CASCADE,
    UNIQUE(userId, gameId)
);

-- Create indexes for performance
CREATE INDEX idx_user_username ON User(username);
CREATE INDEX idx_gamesession_user ON GameSession(userId);
CREATE INDEX idx_gamesession_game ON GameSession(gameId);
CREATE INDEX idx_gamesession_completed ON GameSession(completed);
CREATE INDEX idx_usergamestats_user ON UserGameStats(userId);
CREATE INDEX idx_usergamestats_game ON UserGameStats(gameId);
CREATE INDEX idx_game_category ON Game(category, subcategory);

-- Insert initial games for the states application
INSERT INTO Game (id, name, category, subcategory, gameType, description) VALUES
('states-northeast-states', 'Northeast States', 'geography', 'northeast', 'states', 'Identify northeastern US states on the map'),
('states-northeast-capitals', 'Northeast Capitals', 'geography', 'northeast', 'capitals', 'Match northeastern states with their capitals'),
('states-southeast-states', 'Southeast States', 'geography', 'southeast', 'states', 'Identify southeastern US states on the map'),
('states-southeast-capitals', 'Southeast Capitals', 'geography', 'southeast', 'capitals', 'Match southeastern states with their capitals');