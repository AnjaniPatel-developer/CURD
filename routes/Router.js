const Router =require("express").Router()

const Employeerouter = require ("./Employeeroutes")

Router.use("/",Employeerouter)

module.exports =Router