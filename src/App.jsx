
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
import {
  getStudents,
  addStudent,
  updateStudent,
  deleteStudent,
} from "./api";

import "./App.css";

const initialForm = {
  name: "",
  email: "",
  phone: "",
  course: "",
  year: "",
};

function App() {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [apiError, setApiError] = useState("");

  async function loadStudents() {
    try {
      const data = await getStudents();
      setStudents(data.students || []);
      setApiError("");
    } catch (error) {
      setApiError(
        error.message || "Unable to load students. Check the backend and database."
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadStudents();
  }, []);

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setErrors((previous) => ({
      ...previous,
      [name]: "",
    }));
  }

  function validateForm() {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required.";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Enter a valid email address.";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required.";
    } else if (!/^\d{10}$/.test(formData.phone.trim())) {
      newErrors.phone = "Enter a valid 10-digit phone number.";
    }

    if (!formData.course.trim()) {
      newErrors.course = "Course is required.";
    }

    if (!formData.year) {
      newErrors.year = "Year is required.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  function resetForm() {
    setFormData(initialForm);
    setErrors({});
    setEditingId(null);
    setShowForm(false);
  }

  function handleAddStudent() {
    setFormData(initialForm);
    setErrors({});
    setEditingId(null);
    setMessage("");
    setShowForm(true);
  }

  function handleEdit(student) {
    setFormData({
      name: student.name || "",
      email: student.email || "",
      phone: String(student.phone || ""),
      course: student.course || "",
      year: String(student.year || ""),
    });

    setEditingId(student.id);
    setErrors({});
    setMessage("");
    setShowForm(true);
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (!validateForm()) return;

    const cleanedData = {
      name: formData.name.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim(),
      course: formData.course.trim(),
      year: formData.year,
    };

    try {
      setApiError("");

      if (editingId !== null) {
        await updateStudent(editingId, cleanedData);
        setMessage("Student updated successfully!");
      } else {
        await addStudent(cleanedData);
        setMessage("Student added successfully!");
      }

      await loadStudents();
      resetForm();
    } catch (error) {
      setApiError(error.message || "Unable to save student.");

      if (error.message?.toLowerCase().includes("email")) {
        setErrors({ email: error.message });
      }
    }
  }

  async function handleDelete(id) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this student?"
    );

    if (!confirmed) return;

    try {
      setApiError("");
      await deleteStudent(id);
      await loadStudents();
      setMessage("Student deleted successfully!");
    } catch (error) {
      setApiError(error.message || "Unable to delete student.");
    }
  }

  const searchTerm = search.trim().toLowerCase();

  const filteredStudents = students.filter((student) => {
    return (
      String(student.name || "").toLowerCase().includes(searchTerm) ||
      String(student.email || "").toLowerCase().includes(searchTerm) ||
      String(student.course || "").toLowerCase().includes(searchTerm)
    );
  });

  const totalCourses = new Set(
    students.map((student) => student.course)
  ).size;

  return (
    <div className="app-container">
      <aside className="sidebar">
        <div className="logo">
          <GraduationCap size={28} />
          <h2>StudentHub</h2>
        </div>

        <nav className="sidebar-nav">
          <a href="#" className="active">
            <LayoutDashboard size={19} />
            Dashboard
          </a>

          <a href="#students">
            <Users size={19} />
            Students
          </a>

          <a href="#courses">
            <BookOpen size={19} />
            Courses
          </a>

          <a href="#settings">
            <Settings size={19} />
            Settings
          </a>
        </nav>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <h1>Student Dashboard</h1>
            <p>Manage your student records in one place.</p>
          </div>

          <button className="add-student-btn" onClick={handleAddStudent}>
            <UserPlus size={18} />
            Add Student
          </button>
        </header>

        {apiError && (
          <div className="error-message">
            {apiError}
          </div>
        )}

        {message && (
          <div className="success-message">
            {message}
          </div>
        )}

        <StatsCards
          totalStudents={students.length}
          totalCourses={totalCourses}
          matchingRecords={filteredStudents.length}
        />

        {showForm && (
          <StudentForm
            formData={formData}
            errors={errors}
            onChange={handleChange}
            onSubmit={handleSubmit}
            onCancel={resetForm}
            editingId={editingId}
          />
        )}

        <section className="students-section" id="students">
          <div className="section-header">
            <div>
              <h2>Student Records</h2>
              <p>View, search, edit, and manage students.</p>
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

          {loading ? (
            <p>Loading student records...</p>
          ) : (
            <StudentTable
              students={filteredStudents}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          )}
        </section>
      </main>
    </div>
  );
}

export default App;
