require("mongoose")
.connect("mongodb://localhost:27017/crud_2_30_pm_april_2026")
.then(()=>{
    console.log("Database is connected")
})
.catch(error=>{
    console.log(error)
})