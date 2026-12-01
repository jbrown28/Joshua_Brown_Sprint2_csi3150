function CourseList({ courses, onAddCourse }) {
  return (
    <section>
      <h2>Available OU CSE Courses</h2>

      <ul>
        {courses.map((course) => (
          <li key={course.id}>
            <span>
              <strong>{course.code}</strong> — {course.title} (
              {course.credits} cr)
            </span>

            <button onClick={() => onAddCourse(course)}>
              Add
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default CourseList;