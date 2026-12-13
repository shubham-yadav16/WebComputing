// USE todoappdb;

// -- 1. Students Table
// CREATE TABLE Students (
//     StudentID INT PRIMARY KEY AUTO_INCREMENT,
//     StudentName VARCHAR(50) NOT NULL,
//     City VARCHAR(50),
//     CourseID INT
// );

// -- 2. Courses Table
// CREATE TABLE Courses (
//     CourseID INT PRIMARY KEY,
//     CourseName VARCHAR(50) NOT NULL
// );

// -- 3. Marks Table
// CREATE TABLE Marks (
//     MarkID INT PRIMARY KEY AUTO_INCREMENT,
//     StudentID INT,
//     Subject VARCHAR(50),
//     Marks INT
// );

// -- 4. Teachers Table
// CREATE TABLE Teachers (
//     TeacherID INT PRIMARY KEY AUTO_INCREMENT,
//     TeacherName VARCHAR(50),
//     CourseID INT
// );

// -- Inserting student records
// INSERT INTO Students (StudentName, City, CourseID)
// VALUES
// ('Shubham', 'Mumbai', 101),
// ('Chetan', 'Pune', 102),
// ('Abhishek', 'Mumbai', 101),
// ('Aditya', 'Nashik', NULL),
// ('Yash', 'Thane', 105);

// -- Inserting course records
// INSERT INTO Courses (CourseID, CourseName)
// VALUES
// (101, 'Computer'),
// (102, 'IT'),
// (103, 'Mechanical'),
// (104, 'Civil');

// -- Inserting student marks
// INSERT INTO Marks (StudentID, Subject, Marks)
// VALUES
// (1, 'DBMS', 85),
// (1, 'Java', 90),
// (2, 'DBMS', 75),
// (3, 'DBMS', 95),
// (5, 'Java', 80);

// -- Inserting teacher records
// INSERT INTO Teachers (TeacherName, CourseID)
// VALUES
// ('Rahul', 101),
// ('Priya', 102),
// ('Amit', 103),
// ('Sneha', 105);

// -- Displaying teacher records
// SELECT * FROM Teachers;

// -- INNER JOIN: Returns only matching records from both tables
// SELECT
//     Students.StudentName,
//     Students.City,
//     Courses.CourseName
// FROM Students
// INNER JOIN Courses
// ON Students.CourseID = Courses.CourseID;

// -- LEFT JOIN: Returns all students and their matching marks
// SELECT
//     Students.StudentName,
//     Marks.Marks
// FROM Students
// LEFT JOIN Marks
// ON Students.StudentID = Marks.StudentID;

// -- RIGHT JOIN: Returns all marks and matching student records
// SELECT
//     Students.StudentName,
//     Marks.Marks
// FROM Students
// RIGHT JOIN Marks
// ON Students.StudentID = Marks.StudentID;

// -- LEFT OUTER JOIN: Same as LEFT JOIN
// SELECT
//     Students.StudentName,
//     Courses.CourseName
// FROM Students
// LEFT OUTER JOIN Courses
// ON Students.CourseID = Courses.CourseID;

// -- RIGHT OUTER JOIN: Same as RIGHT JOIN
// SELECT
//     Students.StudentName,
//     Courses.CourseName
// FROM Students
// RIGHT OUTER JOIN Courses
// ON Students.CourseID = Courses.CourseID;

// -- FULL OUTER JOIN using UNION
// -- Combines matching and non-matching records from both tables
// SELECT
//     Students.StudentName,
//     Courses.CourseName
// FROM Students
// LEFT JOIN Courses
// ON Students.CourseID = Courses.CourseID

// UNION

// SELECT
//     Students.StudentName,
//     Courses.CourseName
// FROM Students
// RIGHT JOIN Courses
// ON Students.CourseID = Courses.CourseID;

// -- Displaying all available tables
// SHOW TABLES;

// -- Checking table records
// SELECT * FROM Students;
// SELECT * FROM Courses;
// SELECT * FROM Marks;
