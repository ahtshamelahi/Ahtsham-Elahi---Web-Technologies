const express = require("express")
const printinfo = require('./print')
const Students = require('./student')
const app = express()
const Port = 2000

app.use((req, res, next) => { // app.use This registers middleware in the  Express application.
    console.log("Middleware executed");
    console.log("Method:" + req.method);
    console.log("URL :" + req.url);
    next();  // this tells "Middleware execution is complete. Continue to the next middleware or matching route handler."
});
// app.get("/", (req, res) => {
//     res.send("Home page Responding")
// })
// app.get("/login", (req, res) => {
//     res.send("Login Page Display")
// })
// app.get("/signup", (req, res) => {
//     res.send("Signup Page Display")
// })
// app.get("/contact", (req, res) => {
//     res.send("contact Page Display")
// })
// app.get("/print", (req, res) => {
//     const result = printinfo("Ahtsham Elahi", 21, "Kot Radha Kishen")
//     res.send(result)
// })
// app.get("/student", (req, res) => {
//     res.json(Students)

// })
// app.get("/student/:id", (req, res) => {
//     const id = req.params.id;
//     const student = Students.find(s => s.id === Number(id));
//     if (student) {
//         res.json(student)
//     } else {
//         res.status(404).send("Student does not exist ")
//     }
// })
// app.get("/student/:id/:type", (req, res) => {
//     const id = req.params.id;
//     const type = req.params.type;
//     const student = Students.find(s => s.id === Number(id) && s.type === type);
//     if (student) {
//         res.json(student)
//     } else {
//         res.status(404).send("Student type does not exist ")
//     }
// })
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static("public"));
app.get("/login", (req, res) => {
    res.sendFile(__dirname + "/public/login.html")
})
app.post("/login", (req, res) => {
    const username = req.body.username;
    const password = req.body.password;
    res.send("Username : " + username + "\n" + "Password :" + password)

})
app.get("/signup", (req, res) => {
    res.sendFile(__dirname + "/public/signup.html")
})
app.listen(Port, () => {
    console.log("Server running on port " + Port)
})
