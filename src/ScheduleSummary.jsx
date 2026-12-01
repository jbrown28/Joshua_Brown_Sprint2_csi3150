
function ScheduleSummary({ selectedCourses, onRemoveCourse }) {
  const totalCredits = selectedCourses.reduce(
    (total, course) => total + course.credits,
    0
  );

  if (selectedCourses.length === 0) {
    return (
      <section>
        <h2>My Schedule</h2>
        <p>No courses selected yet.</p>
      </section>
    );
  }

  return (
    <section>
      <h2>My Schedule</h2>

      <ul>
        {selectedCourses.map((course) => (
          <li key={course.id}>
            <span>
              <strong>{course.code}</strong> - {course.title} (
              {course.credits} cr)
            </span>

            <button onClick={() => onRemoveCourse(course.id)}>
              Remove
            </button>
          </li>
        ))}
      </ul>

      <p>Total Credits: {totalCredits}</p>

      {totalCredits > 16 && (
        <p>
          Warning: Credit overload (exceeds 16 credits).
        </p>
      )}
    </section>
  );
}

export default ScheduleSummary;
