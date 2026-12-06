
import { useEffect, useState } from "react";

import {
  Users,
  UserPlus,
  GraduationCap,
  Search,
  LayoutDashboard,
  BookOpen,
  Settings,
} from "lucide-react";

import StudentForm from "./components/StudentForm";
import StudentTable from "./components/StudentTable";
import StatsCards from "./components/StatsCards";

import "./App.css";

const initialForm = {
  name: "",
  email: "",
  phone: "",
  course: "",
  year: "",
};

function App() {
  const [students, setStudents] = useState(() => {
    try {
      const savedStudents = localStorage.getItem("students");
      const parsedStudents = savedStudents
        ? JSON.parse(savedStudents)
        : [];

      return Array.isArray(parsedStudents) ? parsedStudents : [];
    } catch {
      return [];
    }
  });

  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");
  const [editingId, setEditingId] = useState(null);

  // Save students to LocalStorage
  useEffect(() => {
    localStorage.setItem("students", JSON.stringify(students));
  }, [students]);

  // Handle form changes
  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));

    setErrors((previousErrors) => ({
      ...previousErrors,
      [name]: "",
    }));
  }

  // Validate form
  function validateForm() {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Full name is required.";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email address is required.";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())
    ) {
      newErrors.email = "Enter a valid email address.";
    }

    if (!/^\d{10}$/.test(formData.phone.trim())) {
      newErrors.phone = "Enter a valid 10-digit phone number.";
    }

    if (!formData.course) {
      newErrors.course = "Please select a course.";
    }

    if (!formData.year) {
      newErrors.year = "Please select an academic year.";
    }

    return newErrors;
  }

  // Register or update student
  function handleSubmit(event) {
    event.preventDefault();

    const validationErrors = validateForm();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setMessage("");
      return;
    }

    const cleanedData = {
      ...formData,
      name: formData.name.trim(),
      email: formData.email.trim().toLowerCase(),
      phone: formData.phone.trim(),
    };

    // Check duplicate email
    const emailExists = students.some(
      (student) =>
        student.email.toLowerCase() === cleanedData.email &&
        student.id !== editingId
    );

    if (emailExists) {
      setErrors({
        email: "This email is already registered.",
      });
      setMessage("");
      return;
    }

    if (editingId !== null) {
      setStudents((previousStudents) =>
        previousStudents.map((student) =>
          student.id === editingId
            ? { ...student, ...cleanedData }
            : student
        )
      );

      setMessage("Student updated successfully!");
    } else {
      const newStudent = {
        id: Date.now(),
        ...cleanedData,
      };

      setStudents((previousStudents) => [
        ...previousStudents,
        newStudent,
      ]);

      setMessage("Student registered successfully!");
    }

    resetForm();
  }

  // Reset form
  function resetForm() {
    setFormData(initialForm);
    setErrors({});
    setEditingId(null);
    setShowForm(false);
  }

  // Open registration form
  function handleAddStudent() {
    setMessage("");
    setFormData(initialForm);
    setErrors({});
    setEditingId(null);
    setShowForm(true);
  }

  // Edit student
  function handleEdit(student) {
    setFormData({
      name: student.name,
      email: student.email,
      phone: student.phone,
      course: student.course,
      year: student.year,
    });

    setEditingId(student.id);
    setErrors({});
    setMessage("");
    setShowForm(true);
  }

  // Delete student
  function handleDelete(id) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this student?"
    );

    if (!confirmed) return;

    setStudents((previousStudents) =>
      previousStudents.filter((student) => student.id !== id)
    );

    setMessage("Student deleted successfully!");
  }

  // Search students
  const searchTerm = search.trim().toLowerCase();

  const filteredStudents = students.filter((student) => {
    return (
      student.name.toLowerCase().includes(searchTerm) ||
      student.email.toLowerCase().includes(searchTerm) ||
      student.course.toLowerCase().includes(searchTerm)
    );
  });

  // Count unique courses
  const totalCourses = new Set(
    students.map((student) => student.course)
  ).size;

  return (
    <div className="app-container">

      {/* Sidebar */}
      <aside className="sidebar">
        <div className="logo">
          <GraduationCap size={30} />
          <h2>StudentHub</h2>
        </div>

        <nav className="sidebar-nav">
          <a href="#dashboard" className="nav-item active">
            <LayoutDashboard size={19} />
            Dashboard
          </a>

          <a href="#students" className="nav-item">
            <Users size={19} />
            Students
          </a>

          <a href="#courses" className="nav-item">
            <BookOpen size={19} />
            Courses
          </a>

          <a href="#settings" className="nav-item">
            <Settings size={19} />
            Settings
          </a>
        </nav>

        <div className="sidebar-footer">
          <p>Student Management System</p>
          <span>Version 1.0</span>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content" id="dashboard">

        {/* Header */}
        <header className="topbar">
          <div>
            <h1>Dashboard</h1>
            <p>Manage your student records efficiently.</p>
          </div>

          <button
            className="add-button"
            onClick={handleAddStudent}
          >
            <UserPlus size={18} />
            Add Student
          </button>
        </header>

        {/* Statistics */}
        <StatsCards
          totalStudents={students.length}
          totalCourses={totalCourses}
          matchingRecords={filteredStudents.length}
        />

        {/* Success Message */}
        {message && (
          <div className="success-message">
            {message}
          </div>
        )}

        {/* Registration Form */}
        {showForm && (
          <StudentForm
            formData={formData}
            errors={errors}
            editingId={editingId}
            onChange={handleChange}
            onSubmit={handleSubmit}
            onCancel={resetForm}
          />
        )}

        {/* Student Records */}
        <section className="students-section" id="students">

          <div className="section-heading">
            <div>
              <h2>Student Records</h2>
              <p>View and manage registered students.</p>
            </div>

            <div className="search-box">
              <Search size={18} />

              <input
                type="text"
                placeholder="Search students..."
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
            </div>
          </div>

          <StudentTable
            students={filteredStudents}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />

        </section>
      </main>
    </div>
  );
}

export default App;
