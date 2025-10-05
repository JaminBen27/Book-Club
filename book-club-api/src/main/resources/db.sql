USE bookClubDb;

CREATE TABLE IF NOT EXISTS users (
    -- auto incr. primary key. Do not need to insert, will automatically be assigned
    id INT AUTO_INCREMENT PRIMARY KEY,
    userName TEXT NOT NULL,
    password TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS bookClubs (
    id INT AUTO_INCREMENT PRIMARY KEY,
    groupName TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS groupMembers (
    membershipId INT AUTO_INCREMENT PRIMARY KEY,
    clubId INT NOT NULL,
    userId INT NOT NULL,

    -- references group and users to link them. If either is deleted, their associated memberships will be deleted
    FOREIGN KEY (clubId) REFERENCES bookClubs(id) ON DELETE CASCADE,
    FOREIGN KEY (userId) REFERENCES  users(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS meetings (
    meetingId INT AUTO_INCREMENT PRIMARY KEY,
    clubId INT NOT NULL,

    -- references group
    FOREIGN KEY (clubId) REFERENCES bookClubs(id) ON DELETE CASCADE,

    startTime DATETIME
);

CREATE TABLE IF NOT EXISTS userBookList (
    id INT AUTO_INCREMENT PRIMARY KEY,
    userId INT NOT NULL,

    -- references user
    FOREIGN KEY (userId) REFERENCES users(id) ON DELETE CASCADE,

    bookName TEXT NOT NULL
);
