
import { Pencil, Trash2 } from "lucide-react";

function StudentTable({ students, onEdit, onDelete }) {
  return (
    <div className="table-container">
      <table>
        <thead>
          <tr>
            <th>Student Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Course</th>
            <th>Year</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {students.length > 0 ? (
            students.map((student) => (
              <tr key={student.id}>
                <td>{student.name}</td>
                <td>{student.email}</td>
                <td>{student.phone}</td>
                <td>{student.course}</td>
                <td>{student.year}</td>

                <td>
                  <div className="action-buttons">
                    <button
                      className="icon-button"
                      title="Edit student"
                      onClick={() => onEdit(student)}
                    >
                      <Pencil size={17} />
                    </button>

                    <button
                      className="icon-button delete-button"
                      title="Delete student"
                      onClick={() => onDelete(student.id)}
                    >
                      <Trash2 size={17} />
                    </button>
                  </div>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="6" className="empty-state">
                No students found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default StudentTable;
