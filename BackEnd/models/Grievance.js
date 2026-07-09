const mongoose = require("mongoose");

const grievanceSchema = new mongoose.Schema(
{
    name: {
        type: String,
        required: true
    },
    phone: {
        type: String,
        required: true
    },
    constituency: {
        type: String,
        required: true
    },
    category: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    status: {
        type: String,
        default: "Pending"
    }
},
{
    timestamps: true
}
);

module.exports = mongoose.model("Grievance", grievanceSchema);
