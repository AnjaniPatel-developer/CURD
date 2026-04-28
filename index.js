const express = require("express")
const hbs = require("hbs")

require("./db-connect")
const Router = require("./routes/Router")

const app = express()
app.use("",Router)
app.set("view engine","hbs")
hbs.registerPartials("./views/partials")

app.listen(8000,()=>console.log('server is running at http://localhost:8000'))