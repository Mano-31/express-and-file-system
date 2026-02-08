const express = require("express");
const fs = require("fs");
const app = express();
app.use(express.json());
app.post("/register", (req,res) => {
    const UserData = req.body;
    fs.writeFileSync("ace.json", JSON.stringify(UserData));
    res.send("User data saved");
});
app.listen(3000, () => {
    console.log("File save server running")
});
