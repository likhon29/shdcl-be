const { ObjectId } = require("mongodb");
const mongoose = require("mongoose");
const { Employee, Project } = require(".");
const Team = require("./team.model");

const expenseSchema = mongoose.Schema({
    userId:{
        type: ObjectId,
        ref: Team,
    },
    projectId:{
        type: ObjectId,
        ref: Project,
    },
    date:{
        type: String,
        required: [true, "date shouldn't be empty"]
    },
    expense:[{
        title:{
            type: String,
            required: [true, "title is required"],
        },
        amount:{
            type: Number,
        },
        description:{
            type: String,
        }
    }]
},
{
    timestamps: true,
});

const Expense = mongoose.model("Expense", expenseSchema);
module.exports = Expense;