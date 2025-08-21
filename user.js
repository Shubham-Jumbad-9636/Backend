const express = require('express');
const { default: mongoose } = require('mongoose');
const app = express();

app.use(express.json()); 

//connect mongoDB
mongoose.connect('mongodb://localhost:27017').then(() => console.log("MongoDB connected successfully"));
const userSchema = mongoose.Schema({
    name:{type: String,required: true},
    email:{type: String,required: true,unique:true},
    password:{type:String,required:true}
})

let userdata = null; 

app.post('/Register', (req, res) => {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
        return res.status(400).json({ message: "Please provide name, email, and password" });
    } else {
        console.log("User Registration Data:", req.body); 
        console.log("name:", name);
        console.log("email:", email);
        console.log("Password:", password);
    }

    userdata = { name, email, password };

    res.json({
        message: "User Registered Successfully",
        user: userdata
    });
});

app.get('/Profile', (req, res) => {
    if (!userdata) {
        return res.status(404).json({ message: "No user registered yet" });
    }

    res.json({
        message: "User Profile",
        user: userdata
    });
});

app.listen(3000, () => {
    console.log(" Server is running on http://localhost:3000");
});
