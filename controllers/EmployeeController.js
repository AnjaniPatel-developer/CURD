const Employee = require("../models/Employees")

async function homePage(req, res) {
    try {
        let data = await Employee.find()
        res.render("index", {
            data: data
        })
    } catch (error) {
        console.log(error)

    }
}

async function addPage(req, res) {
    res.render("add", {
        data: {},
        errorMessage: {}
    })
}

async function addStorePage(req, res) {
    try {


        const data = new Employee(req.body)
        await data.save()

        res.redirect("/")
    } catch (error) {
        let errorMessage = {}

        if (error.errors) {
            for (let field in error.errors) {
                errorMessage[field] = error.errors[field].message
            }
        }

        res.render("add", {
            data: req.body,
            errorMessage
        })
    }
}

async function deletePage(req, res) {
    try {
        let data = await Employee.findOne({ _id: req.params._id })
        if (data)
            await data.deleteOne()
        res.redirect("/")
    } catch (error) {
        res.redirect("/")
    }
}

async function updatePage(req, res) {
    try {
        let data = await Employee.findOne({ _id: req.params._id })
        if (data) {
            res.render("update", {
                data: data,
                errorMessage: {}
            })
        }
        else
            res.redirect("/")
    } catch (error) {
        res.redirect("/")
    }
}
  async function updateStorePage(req, res) {
    try {
        let updateData = {}

        
        for (let key in req.body) {
            if (req.body[key] !== "") {
                updateData[key] = req.body[key]
            }
        }

        await Employee.findByIdAndUpdate(
            req.params._id,
            { $set: updateData }
        )

        res.redirect("/")
    } catch (error) {
        let errorMessage = {}

        errorMessage.name = error.errors?.name ? error.errors.name.message : ""
        errorMessage.email = error.errors?.email ? error.errors.email.message : ""
        errorMessage.phone = error.errors?.phone ? error.errors.phone.message : ""
        errorMessage.designation = error.errors?.designation ? error.errors.designation.message : ""
        errorMessage.salary = error.errors?.salary ? error.errors.salary.message : ""
        errorMessage.state = error.errors?.state ? error.errors.state.message : ""
        errorMessage.city = error.errors?.city ? error.errors.city.message : ""

        res.render("update", {
            data: req.body,
            errorMessage
        })
    }
}
    module.exports = {
        homePage: homePage,
        addPage: addPage,
        addStorePage: addStorePage,
        deletePage: deletePage,
        updatePage: updatePage,
        updateStorePage: updateStorePage
    }