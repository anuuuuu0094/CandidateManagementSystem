const express = require('express')
const cors = require('cors')
const candiroutes = require("./routes/candidateRoutes")
const app = express()

app.use(cors())
app.use(express.json())

app.use("/api" , candiroutes)

app.listen(8000 , () => {
    console.log(`Server running on port 8000`);
    
})