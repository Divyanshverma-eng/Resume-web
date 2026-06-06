require("dotenv").config()
const app = require("./src/app")
const connectToDB = require("./src/config/database")

// const {resume, selfDescription, jobDescription} = require("./src/services/temp")
// const generateInterviewReport = require("./src/services/ai.service") // only for checking 

connectToDB()
// generateInterviewReport({resume, selfDescription, jobDescription})  only for checking purpose
app.listen(3000,()=>{
  console.log("server is running on port 3000")
})