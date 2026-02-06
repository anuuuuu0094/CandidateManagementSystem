const express = require('express')
const router = express.Router()

const controller = require("../controllers/candidateControllers")


router.get("/candidates" , controller.getCandidates)
router.get("/candidates/:id" , controller.getCandidate)
router.post("/candidates" , controller.addCandidate)
router.put("/candidates/:id" , controller.updateCandidate)
router.delete("/candidates/:id" , controller.deleteCandidate)


module.exports = router;