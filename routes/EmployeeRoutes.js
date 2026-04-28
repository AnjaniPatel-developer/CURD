const bodyParser = require("body-parser")
const encoder = bodyParser.urlencoded({ extended: true })

const EmployeeRouter = require("express").Router()

const {
    homePage,
    addPage,
    addStorePage,
    deletePage,
    updatePage,
    updateStorePage,
} = require("../controllers/EmployeeController")

EmployeeRouter.get("/", homePage)
EmployeeRouter.get("/add", addPage)
EmployeeRouter.post("/add", encoder, addStorePage)
EmployeeRouter.get("/delete/:_id",deletePage)
EmployeeRouter.get("/update/:_id",updatePage)
EmployeeRouter.post("/update/:_id",encoder,updateStorePage)


module.exports = EmployeeRouter