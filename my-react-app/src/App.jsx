import { useState } from "react";
import Student from "./Student";
import Result from "./Result";
import "./App.css";

function App() {
  const [marks, setMarks] = useState(72);

  const studentName = "Radha";
  const course = "React Development";

  const handleMarksChange = (event) => {
    const value = Number(event.target.value);
    setMarks(Number.isNaN(value) ? 0 : value);
  };

  return (
    <main className="app-shell">
      <section className="hero-card">
        <p className="eyebrow">Parent Child Communication</p>
        <h1>Student Result Dashboard</h1>
        <p className="intro">
          The parent component owns the marks state and passes data to the child components through props.
        </p>

        <label className="marks-control" htmlFor="marks">
          <span>Marks</span>
          <input
            id="marks"
            type="number"
            min="0"
            max="100"
            value={marks}
            onChange={handleMarksChange}
          />
        </label>

        <div className="quick-actions" aria-label="Quick marks actions">
          <button type="button" onClick={() => setMarks(35)}>
            Set 35
          </button>
          <button type="button" onClick={() => setMarks(55)}>
            Set 55
          </button>
          <button type="button" onClick={() => setMarks(85)}>
            Set 85
          </button>
        </div>
      </section>

      <section className="cards-grid">
        <Student name={studentName} course={course} marks={marks} />
        <Result marks={marks} />
      </section>
    </main>
  );
}

export default App;