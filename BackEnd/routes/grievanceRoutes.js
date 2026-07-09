const express = require("express");
const router = express.Router();

const {
    createGrievance,
    getGrievances,
    updateGrievance,
    deleteGrievance
} = require("../controllers/grievanceController");

router.post("/", createGrievance);

router.get("/", getGrievances);

router.put("/:id", updateGrievance);

router.delete("/:id", deleteGrievance);

module.exports = router;