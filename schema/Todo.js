const mongoose = require("mongoose");

const TodoSchema = mongoose.Schema({
    name:{
        type:String,
        min:5,
        max:50,
        required:true,
    },
    description:{
        type:String,
        min:5,
        max:150,
        default:"Todo",
    },
        // yeni özellik tamamlama durumu
    completed: {
        type: Boolean,
        default: false 
    }
},
{
    timestamps: true,
    versionKey: false,

});

module.exports = mongoose.model("todo", TodoSchema);