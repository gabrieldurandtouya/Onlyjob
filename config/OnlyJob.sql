CREATE DATABASE IF NOT EXISTS OnlyJob;
USE OnlyJob;

-- Table Roles
DROP TABLE IF EXISTS `Roles`;
CREATE TABLE `Roles` (
  `Id_Role` int NOT NULL AUTO_INCREMENT,
  `User_role` varchar(50) NOT NULL,
  PRIMARY KEY (`Id_Role`)
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4;
INSERT INTO `Roles` VALUES (1,'candidate'),(2,'recruiter'),(3,'admin');

-- Table Company
DROP TABLE IF EXISTS `Company`;
CREATE TABLE `Company` (
  `Id_Company` int NOT NULL AUTO_INCREMENT,
  `Email` varchar(100) NOT NULL,
  `Password` varchar(255) NOT NULL,
  `Name` varchar(100) NOT NULL,
  `Description` text NOT NULL,
  `Localisation` varchar(100) NOT NULL,
  `Creation_date` datetime DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`Id_Company`),
  UNIQUE KEY `Email` (`Email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
INSERT INTO `Company` VALUES (1,'contact@company1.com','$2b$10$dummyhashedpwd','Company One','Description of Company One','Paris','2025-10-10 10:00:00'),(2,'contact@company2.com','$2b$10$dummyhashedpwd','Company Two','Description of Company Two','Lyon','2025-10-11 11:00:00');

-- Table Users
DROP TABLE IF EXISTS `Users`;
CREATE TABLE `Users` (
  `Id_User` int NOT NULL AUTO_INCREMENT,
  `Email` varchar(100) NOT NULL,
  `Password` varchar(255) NOT NULL,
  `Last_name` varchar(100) NOT NULL,
  `First_name` varchar(100) NOT NULL,
  `Age` int DEFAULT NULL,
  `Role` int NOT NULL,
  `Creation_date` datetime DEFAULT CURRENT_TIMESTAMP,
  `Mobile` varchar(100) DEFAULT NULL,
  PRIMARY KEY (`Id_User`),
  UNIQUE KEY `Email` (`Email`),
  UNIQUE KEY `Mobile` (`Mobile`),
  KEY `Role` (`Role`),
  CONSTRAINT `Users_ibfk_1` FOREIGN KEY (`Role`) REFERENCES `Roles` (`Id_Role`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=10 DEFAULT CHARSET=utf8mb4;
INSERT INTO `Users` VALUES (1,'candidate1@test.com','$2b$10$hashedpwd','Doe','John',28,1,'2025-10-10 10:10:00','0612345678'),(2,'recruiter1@test.com','$2b$10$hashedpwd','Smith','Alice',35,2,'2025-10-11 11:15:00','0623456789'),(3,'admin@test.com','$2b$10$hashedpwd','Admin','Super',40,3,'2025-10-12 12:00:00','0634567890');

-- Table Advertisement
DROP TABLE IF EXISTS `Advertisement`;
CREATE TABLE `Advertisement` (
  `Id_Advertisement` int NOT NULL AUTO_INCREMENT,
  `Title` varchar(100) NOT NULL,
  `Description` text NOT NULL,
  `Information` TEXT DEFAULT NULL,
  `Localisation` varchar(100) NOT NULL,
  `Id_Company` int NOT NULL,
  `Salary` decimal(15,2) NOT NULL,
  `Contract_type` varchar(100) NOT NULL,
  `Creation_date` datetime DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`Id_Advertisement`),
  KEY `Id_Company` (`Id_Company`),
  CONSTRAINT `Advertisement_ibfk_1` FOREIGN KEY (`Id_Company`) REFERENCES `Company` (`Id_Company`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO `Advertisement` (Title, Description, Information, Localisation, Id_Company, Salary, Contract_type, Creation_date) VALUES
('Frontend Developer','Develop amazing front-end features.','As a Senior Frontend Developer, you will be responsible for: Leading the frontend development of our web applications; Contributing to the technical architecture and technological choices; Implementing development best practices; Mentoring and training junior developers. Required profile: 5+ years of experience, Mastery of React & TypeScript.','Paris',1,55000.00,'Full-time','2025-10-12 09:00:00'),
('Backend Developer','Create robust back-end APIs.','As a Backend Developer, you will be in charge of: Developing and maintaining our REST APIs; Optimizing database performance; Participating in the microservices architecture. Required profile: 4+ years of experience in backend development, proficiency in Node.js and SQL databases.','Lyon',2,60000.00,'Full-time','2025-10-13 10:00:00');

-- Table Applications
DROP TABLE IF EXISTS `Applications`;
CREATE TABLE `Applications` (
  `Id_Application` int NOT NULL AUTO_INCREMENT,
  `Id_User` int NOT NULL,
  `Id_Advertisement` int NOT NULL,
  `CV_path` varchar(255) NOT NULL,
  `Cover_letter` text,
  `Application_date` datetime DEFAULT CURRENT_TIMESTAMP,
  `Status` varchar(100) DEFAULT 'submitted',
  `Email_sent` varchar(100) DEFAULT NULL,
  PRIMARY KEY (`Id_Application`),
  KEY `Id_User` (`Id_User`),
  KEY `Id_Advertisement` (`Id_Advertisement`),
  CONSTRAINT `Applications_ibfk_1` FOREIGN KEY (`Id_User`) REFERENCES `Users` (`Id_User`) ON DELETE CASCADE,
  CONSTRAINT `Applications_ibfk_2` FOREIGN KEY (`Id_Advertisement`) REFERENCES `Advertisement` (`Id_Advertisement`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
INSERT INTO `Applications` VALUES (1,1,1,'/cv/john_doe.pdf','I am very interested in this position.','2025-10-12 10:00:00','submitted','yes'),(2,1,2,'/cv/john_doe.pdf','I have experience in back-end development.','2025-10-13 11:00:00','submitted','yes'),(3,2,1,'/cv/alice_smith.pdf','Looking forward to joining your team.','2025-10-14 12:00:00','submitted','yes');