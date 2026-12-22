
import express from "express";

const app = express();
const PORT = 5000;

// Middleware
app.use(express.json());

// Logging middleware
app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
});

// Employee data
let employees = [
    {
        id: 1,
        name: "Anil Kumar",
        department: "HR",
        designation: "Manager",
        salary: 55000,
        leavesLeft: 12
    },
    {
        id: 2,
        name: "Pooja Sharma",
        department: "IT",
        designation: "Developer",
        salary: 60000,
        leavesLeft: 8
    },
    {
        id: 3,
        name: "Rahul Verma",
        department: "IT",
        designation: "Tester",
        salary: 45000,
        leavesLeft: 0
    }
];

// Q1. HTML Routes

app.get("/", (req, res) => {
    res.status(200).send(`
        <h1>Welcome to ABC Company</h1>
        <p>Employee Directory Application</p>
    `);
});

app.get("/contact", (req, res) => {
    res.status(200).send(`
        <h1>Contact Us</h1>
        <p>Company: ABC Company</p>
        <p>Address: Delhi, India</p>
        <p>Working Hours: 9 AM to 6 PM</p>
    `);
});

// Q2. JSON Routes

// Get all employees or filter by department
app.get("/employees", (req, res) => {
    const department = req.query.department;

    if (department) {
        const filteredEmployees = employees.filter(
            emp => emp.department.toLowerCase() === department.toLowerCase()
        );

        return res.status(200).json(filteredEmployees);
    }

    res.status(200).json(employees);
});

// Get employee by ID
app.get("/employees/:id", (req, res) => {
    const id = Number(req.params.id);

    const employee = employees.find(emp => emp.id === id);

    if (!employee) {
        return res.status(404).json({
            message: "Employee not found"
        });
    }

    res.status(200).json(employee);
});

// Q3. Add employee
app.post("/employees", (req, res) => {
    const { id, name, department, designation, salary, leavesLeft } = req.body;

    if (
        id === undefined ||
        !name ||
        !department ||
        !designation ||
        salary === undefined ||
        leavesLeft === undefined ||
        typeof salary !== "number" ||
        salary <= 0
    ) {
        return res.status(400).json({
            message: "Missing fields or invalid salary"
        });
    }

    const existingEmployee = employees.find(emp => emp.id === Number(id));

    if (existingEmployee) {
        return res.status(409).json({
            message: "Employee ID already exists"
        });
    }

    const newEmployee = {
        id: Number(id),
        name,
        department,
        designation,
        salary,
        leavesLeft
    };

    employees.push(newEmployee);

    res.status(201).json({
        message: "Employee added successfully",
        employee: newEmployee
    });
});

// Update employee
app.put("/employees/:id", (req, res) => {
    const id = Number(req.params.id);

    const employee = employees.find(emp => emp.id === id);

    if (!employee) {
        return res.status(404).json({
            message: "Employee not found"
        });
    }

    const { id: ignoredId, ...updates } = req.body;

    Object.assign(employee, updates);

    res.status(200).json({
        message: "Employee updated successfully",
        employee
    });
});

// Delete employee
app.delete("/employees/:id", (req, res) => {
    const id = Number(req.params.id);

    const index = employees.findIndex(emp => emp.id === id);

    if (index === -1) {
        return res.status(404).json({
            message: "Employee not found"
        });
    }

    const deletedEmployee = employees.splice(index, 1);

    res.status(200).json({
        message: "Employee deleted successfully",
        employee: deletedEmployee[0]
    });
});

// Q4. Unknown route
app.use((req, res) => {
    res.status(404).json({
        message: "Route not found"
    });
});

// Error handling middleware
app.use((err, req, res, next) => {

    if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
        return res.status(400).json({
            message: "Invalid JSON format"
        });
    }

    console.error(err);

    res.status(500).json({
        message: "Internal Server Error"
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Express Server running at http://localhost:${PORT}`);
});

