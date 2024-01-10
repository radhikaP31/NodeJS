const mongoose = require('mongoose');

const userSchema = mongoose.Schema(
    {
        id:{
            type: Number,
            required : [true, "Please enter an id"],
        },
        name:{
            type: String,
            required : [true, "Please enter an user name"],
        },
        gender: {
            type: String,
        },
        dob: {
            type: Date,
        }
    },{
        timestamps : true
    }
);

const User = mongoose.model('User',userSchema);

module.exports = User;