import { useEffect, useState } from "react";

function Courses() {
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then(res => res.json())
      .then(data => setCourses(data));
  }, []);

  return (
    <div className="page">
      <h1>Courses</h1>

      <div className="course-grid">
        {courses.map(course => (
          <div key={course.id} className="card">
            <img src={course.image} alt={course.title} />
            <h3>{course.title}</h3>
            <p>${course.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Courses;