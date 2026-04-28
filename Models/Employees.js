const mongoose = require("mongoose"); 

const EmployeeSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Name field is mandatory"]
  },
  email: {
    type: String,
    required: [true, "Email field is mandatory"]
  },
  phone: {
    type: String,
    required: [true, "Phone field is mandatory"]
  },
  designation: {
    type: String,
    required: [true, "Designation field is mandatory"]
  },
  salary: {
    type: String,
    required: [true, "Salary field is mandatory"]
  },
  state: {
    type: String,
    required: [true, "State field is mandatory"]
  },
  city: {
    type: String,
    required: [true, "City field is mandatory"]
  }
});

const Employee = mongoose.model("Employee", EmployeeSchema); 

module.exports = Employee;