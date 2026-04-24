const mongoose = require('mongoose');

mongoose.connect("mongodb+srv://hazwaaa:hAzWaA@cluster0.gs8rzcw.mongodb.net/?appName=Cluster0")
.then(() => {
    console.log("connected")
})
.catch((err) => {
    console.log(err)
});