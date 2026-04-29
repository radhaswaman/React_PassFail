function Student({ name, course, marks }) {
  return (
    <article className="info-card">
      <h2>Student</h2>
      <div className="info-list">
        <p>
          <span>Name:</span> {name}
        </p>
        <p>
          <span>Course:</span> {course}
        </p>
        <p>
          <span>Marks:</span> {marks}
        </p>
      </div>
    </article>
  );
}

export default Student;