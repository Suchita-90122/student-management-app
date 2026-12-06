
import {
  Users,
  GraduationCap,
  BookOpen,
} from "lucide-react";

function StatsCards({ totalStudents, totalCourses, matchingRecords }) {
  return (
    <section className="stats-container">
      <div className="stat-card">
        <div className="stat-icon purple">
          <Users size={24} />
        </div>

        <div>
          <p>Total Students</p>
          <h2>{totalStudents}</h2>
        </div>
      </div>

      <div className="stat-card">
        <div className="stat-icon blue">
          <GraduationCap size={24} />
        </div>

        <div>
          <p>Courses Offered</p>
          <h2>{totalCourses}</h2>
        </div>
      </div>

      <div className="stat-card">
        <div className="stat-icon green">
          <BookOpen size={24} />
        </div>

        <div>
          <p>Matching Records</p>
          <h2>{matchingRecords}</h2>
        </div>
      </div>
    </section>
  );
}

export default StatsCards;
