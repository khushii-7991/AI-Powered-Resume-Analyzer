import { useState } from 'react';
import './History.css';

function History({ analyses, onDelete }) {

  const [selectedId, setSelectedId] = useState(null);

  const selectedAnalysis = analyses.find(
    (analysis) => analysis.id === selectedId
  );

  return (
    <div className="history-container">

      <h1>Analysis History</h1>

      <p>View your previous resume analyses.</p>

      {analyses.length === 0 && (
        <p>No previous analyses available.</p>
      )}

      <div className="history-list">

        {analyses.map((analysis) => (

          <div className="history-card" key={analysis.id}>

            <div>
              <h2>{analysis.jobRole}</h2>
              <p>{analysis.resumeName}</p>
              <p>{analysis.date}</p>
            </div>

            <h2>{analysis.matchScore}%</h2>

            <div className="history-actions">

              <button
                type="button"
                className="view-btn"
                onClick={() => setSelectedId(analysis.id)}
              >
                View Report
              </button>

              <button
                type="button"
                className="delete-btn"
                onClick={() => {
                  if (window.confirm('Delete this analysis?')) {
                    onDelete(analysis.id);
                  }
                }}
              >
                Delete
              </button>

            </div>

          </div>

        ))}

      </div>
      {selectedAnalysis && (

  <div className="report-details">

    <div className="report-header">

      <h2>{selectedAnalysis.jobRole}</h2>

      <button
        type="button"
        onClick={() => setSelectedId(null)}
      >
        Close Report
      </button>

    </div>

    <p>
      Match Score: {selectedAnalysis.matchScore}%
    </p>

    <h3>Matching Skills</h3>
    <p>{selectedAnalysis.matchingSkills.join(', ')}</p>

    <h3>Partially Matching Skills</h3>
    <p>{selectedAnalysis.partialSkills.join(', ')}</p>

    <h3>Missing Skills</h3>
    <p>{selectedAnalysis.missingSkills.join(', ')}</p>

    <h3>Recommendations</h3>

    <ul>
      {selectedAnalysis.recommendations.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>

  </div>

)}

    </div>
  );
}

export default History;