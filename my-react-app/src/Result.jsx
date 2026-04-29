function Result({ marks }) {
  const isPass = marks >= 40;

  return (
    <article className={`info-card result-card ${isPass ? "pass" : "fail"}`}>
      <h2>Result</h2>
      <p className="result-score">Score: {marks}</p>
      <p className="result-status">Status: {isPass ? "Pass" : "Fail"}</p>
    </article>
  );
}

export default Result;