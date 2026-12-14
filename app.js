
// /* //! Step one: Import packages */
// const mysql = require("mysql");
// const express = require("express");

// /* //! Step two: Initiate Express app */
// var app = express();

// /* //! Step four: Connect to MySQL database */
// var mysqlConnection = mysql.createConnection({
//     host: "127.0.0.1",
//     user: "Abera",
//     password: "Abera",
//     database: "mydata",
//     port: 3306
// });

// /* //! Create a GET route */
// app.get("/test", (req, res) => {
//     res.send("backend is running");
// });

// // mysqlConnection.connect();

// /* //! Step five: Check MySQL connection */
// // mysqlConnection.connect((err) => {
// //     if (err) {
// //         console.log(err);
// //     } else {
// //         console.log("Connected to MySQL");
// //     }
// // });

// /* //! Step three: Create listener (Start Express server) */
// // let port = 3001 and put that variable in the listener

// var port = 3001;
// /* //! Start MySQL connection and Express server */
// function startconnection() {
//     mysqlConnection.connect((err) => {
//         if (err) {
//             console.log("MySQL connection failed:", err.message);
//             return;
//         }
//         console.log("Database connected successfully");
//         app.listen(port, () => {
//             console.log("Listening on port " + port);
//         });
//     });
// }
// startconnection();

// //! creating table syntax 
// //! create statment is used to create new table in a database
// // CREATE TABLE table_name (
// //     column1 datatype,
// //     column2 datatype, 
// //     column3 datatype, 
// //     ...
// // );

// //demo:
// //create table
console.log("running");
console.log("Hello, I am learning Nodemon!");