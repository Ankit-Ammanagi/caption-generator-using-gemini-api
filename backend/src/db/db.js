const mongoose = require('mongoose');

function connectToDb(){
    mongoose.connect(process.env.MONGOOSE_URL).then(()=>{
        console.log("Database connected successfully")
    })
}

module.exports = connectToDb;