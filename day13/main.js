// // Practice sql queries on my  sql server

// -- Basic SQL queries
// -- SELECT 'Hello world';
// -- SELECT 'शुभम';

// -- Creating database
// CREATE DATABASE TodoAppDB;

// USE TodoAppDB;

// -- Creating Users table
// CREATE TABLE Users
// (
//     UserID INT AUTO_INCREMENT PRIMARY KEY,
//     FullName VARCHAR(100) NOT NULL,
//     Email VARCHAR(150) NOT NULL,
//     CreatedAt DATETIME DEFAULT CURRENT_TIMESTAMP,

//     CONSTRAINT UQ_Users_Email UNIQUE(Email)
// );

// -- Creating Categories table
// CREATE TABLE Categories
// (
//     CategoryId INT AUTO_INCREMENT PRIMARY KEY,
//     CategoryName VARCHAR(58) NOT NULL,

//     CONSTRAINT UQ_Categories_CategoryName UNIQUE(CategoryName)
// );

// -- Creating Tasks table with foreign keys
// CREATE TABLE Tasks
// (
//     TaskId INT AUTO_INCREMENT NOT NULL,
//     UserId INT NOT NULL,
//     CategoryId INT NULL,
//     Title VARCHAR(200) NOT NULL,
//     IsCompleted BOOLEAN DEFAULT 0,
//     DueDate DATE NULL,
//     CreatedDate DATETIME DEFAULT CURRENT_TIMESTAMP,

//     CONSTRAINT PK_Tasks PRIMARY KEY (TaskId),

//     -- Connecting Tasks with Users table
//     CONSTRAINT FK_Tasks_Users
//     FOREIGN KEY (UserId) REFERENCES Users(UserId),

//     -- Connecting Tasks with Categories table
//     CONSTRAINT FK_Tasks_Categories
//     FOREIGN KEY (CategoryId) REFERENCES Categories(CategoryId)
// );

// -- Inserting records into Users table
// INSERT INTO Users(FullName, Email)
// VALUES
// ("Shubham", "123@gmail.com"),
// ("Chetan", "234@gmail.com");

// -- Adding different categories
// INSERT INTO Categories(CategoryId, CategoryName)
// VALUES
// (101, "Personal"),
// (102, "Work"),
// (103, "Learning"),
// (104, "Shopping");

// -- Assigning tasks to users and categories
// INSERT INTO Tasks(Title, UserId, CategoryId)
// VALUES
// ("Read a book", 1, 101),
// ("Play football", 2, 102);

// -- Updating user details
// UPDATE Users
// SET FullName = 'Ashish Yadav'
// WHERE UserId = 2;

// -- Displaying all users
// SELECT * FROM Users;

// -- Displaying category-wise task count
// SELECT CategoryId, COUNT(*) AS TotalTasks
// FROM Tasks
// GROUP BY CategoryId;
