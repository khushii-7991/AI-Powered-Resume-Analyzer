function ScoreCard({ score, jobRole }) {

  let status;

  if (score >= 80) {
    status = 'Strong Match';
  } else if (score >= 60) {
    status = 'Moderate Match';
  } else {
    status = 'Needs Improvement';
  }

  return (
    <div className="chart-card">

      <h2>Job Match Score</h2>

      <div
        className="score-circle"
        style={{
          background: `conic-gradient(
            #6366f1 ${score}%,
            #334155 ${score}%
          )`
        }}
      >
        <div className="score-inner">
          <h2>{score}%</h2>
          <p>Job Match</p>
        </div>
      </div>

      <h3 className="score-status">{status}</h3>
      <p className="score-role">{jobRole}</p>

    </div>
  );
}

export default ScoreCard;