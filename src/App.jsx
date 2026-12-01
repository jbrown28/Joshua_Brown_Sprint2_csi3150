
import { useState } from "react";
import { COURSES } from "./courses";
import CourseList from "./CourseList";
import ScheduleSummary from "./ScheduleSummary";

function App() {
  const [selectedCourses, setSelectedCourses] = useState([]);

  // Add a course if it hasn't already been selected
  function handleAddCourse(course) {
    setSelectedCourses((previousCourses) => {
      const alreadyAdded = previousCourses.some(
        (item) => item.id === course.id
      );

      if (alreadyAdded) return previousCourses;

      return [...previousCourses, course];
    });
  }

  // Remove a course from the selected courses
  function handleRemoveCourse(courseId) {
    setSelectedCourses((previousCourses) =>
      previousCourses.filter((course) => course.id !== courseId)
    );
  }

  return (
    <main>
      <h1>OU CSE Semester Course Planner</h1>

      <p>Selected Courses: {selectedCourses.length}</p>

      <CourseList
        courses={COURSES}
        onAddCourse={handleAddCourse}
      />

      <hr />

      <ScheduleSummary
        selectedCourses={selectedCourses}
        onRemoveCourse={handleRemoveCourse}
      />
    </main>
  );
}

export default App;
