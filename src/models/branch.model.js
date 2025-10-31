const mongoose = require("mongoose");

const branchSchema = mongoose.Schema({
        branchName:{
        type:String,
    },
        branchType:{
       type: String,
       enum:["Corporate-Office","Head-Office"]
    },
    address:{
        type:String,
    },
    contactInfo:{
        type:String,
    },
    branchManager:{
        type:String,
    },
    photo:{
        type:String,
    }
},
{
    timestamps:true,
});

const Branch = mongoose.model("Branch", branchSchema);

module.exports = Branch;
