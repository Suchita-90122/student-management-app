
import { X } from "lucide-react";

function StudentForm({
  formData,
  errors,
  editingId,
  onChange,
  onSubmit,
  onCancel,
}) {
  return (
    <section className="registration-form">
      <div className="form-heading">
        <h2>
          {editingId !== null
            ? "Edit Student Details"
            : "Register New Student"}
        </h2>

        <button
          className="close-button"
          onClick={onCancel}
          type="button"
          aria-label="Close form"
        >
          <X size={20} />
        </button>
      </div>

      <form onSubmit={onSubmit}>
        <div className="form-grid">

          <div className="form-group">
            <label htmlFor="name">Full Name</label>
            <input
              id="name"
              type="text"
              name="name"
              placeholder="Enter full name"
              value={formData.name}
              onChange={onChange}
            />
            {errors.name && (
              <small className="error">{errors.name}</small>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              id="email"
              type="email"
              name="email"
              placeholder="Enter email address"
              value={formData.email}
              onChange={onChange}
            />
            {errors.email && (
              <small className="error">{errors.email}</small>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="phone">Phone Number</label>
            <input
              id="phone"
              type="tel"
              name="phone"
              placeholder="10-digit phone number"
              maxLength="10"
              value={formData.phone}
              onChange={onChange}
            />
            {errors.phone && (
              <small className="error">{errors.phone}</small>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="course">Course</label>
            <select
              id="course"
              name="course"
              value={formData.course}
              onChange={onChange}
            >
              <option value="">Select Course</option>
              <option value="Computer Science">Computer Science</option>
              <option value="Information Technology">Information Technology</option>
              <option value="Electronics">Electronics</option>
              <option value="Business Administration">Business Administration</option>
              <option value="Mechanical Engineering">Mechanical Engineering</option>
            </select>
            {errors.course && (
              <small className="error">{errors.course}</small>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="year">Academic Year</label>
            <select
              id="year"
              name="year"
              value={formData.year}
              onChange={onChange}
            >
              <option value="">Select Year</option>
              <option value="1st Year">1st Year</option>
              <option value="2nd Year">2nd Year</option>
              <option value="3rd Year">3rd Year</option>
              <option value="4th Year">4th Year</option>
            </select>
            {errors.year && (
              <small className="error">{errors.year}</small>
            )}
          </div>

        </div>

        <div className="form-actions">
          <button
            type="button"
            className="cancel-button"
            onClick={onCancel}
          >
            Cancel
          </button>

          <button type="submit" className="submit-button">
            {editingId !== null
              ? "Update Student"
              : "Register Student"}
          </button>
        </div>
      </form>
    </section>
  );
}

export default StudentForm;
