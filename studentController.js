const Student = require('../models/Student');

// Get all students
exports.getAllStudents = async (req, res) => {
    try {
        const students = await Student.find().sort({ createdAt: -1 });
        res.render('index', { students });
    } catch (error) {
        res.status(500).send('Error fetching students');
    }
};

// Show add form
exports.showAddForm = (req, res) => {
    res.render('add');
};

// Add new student
exports.addStudent = async (req, res) => {
    try {
        const student = new Student(req.body);
        await student.save();
        res.redirect('/');
    } catch (error) {
        res.status(400).send('Error adding student');
    }
};

// Show edit form
exports.showEditForm = async (req, res) => {
    try {
        const student = await Student.findById(req.params.id);
        res.render('edit', { student });
    } catch (error) {
        res.status(404).send('Student not found');
    }
};

// Update student
exports.updateStudent = async (req, res) => {
    try {
        await Student.findByIdAndUpdate(req.params.id, req.body);
        res.redirect('/');
    } catch (error) {
        res.status(400).send('Error updating student');
    }
};

// Delete student
exports.deleteStudent = async (req, res) => {
    try {
        await Student.findByIdAndDelete(req.params.id);
        res.redirect('/');
    } catch (error) {
        res.status(500).send('Error deleting student');
    }
};