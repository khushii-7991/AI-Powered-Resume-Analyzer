
import ScoreCard from '../components/ScoreCard';
import SkillsChart from '../components/SkillsChart';
import SkillGapChart from '../components/SkillGapChart';
import StatCard from '../components/StatCard';

import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';

import './Dashboard.css';


// Reusable component for text lists
function AnalysisList({ title, items }) {

  return (
    <div className="chart-card">

      <h2>{title}</h2>

      {items.length > 0 ? (

        <ul className="analysis-list">

          {items.map((item, index) => (
            <li key={index}>{item}</li>
          ))}

        </ul>

      ) : (

        <p className="analysis-muted">
          No information identified.
        </p>

      )}

    </div>
  );
}


// Reusable component for skill tags
function SkillList({ title, skills, type }) {

  return (
    <div className="chart-card">

      <h2>{title}</h2>

      <div className="skill-tags">

        {skills.length > 0 ? (

          skills.map((skill, index) => (
            <span
              className={`skill-tag ${type}`}
              key={index}
            >
              {skill}
            </span>
          ))

        ) : (

          <p className="analysis-muted">
            No skills identified.
          </p>

        )}

      </div>

    </div>
  );
}


// Main Dashboard component
function Dashboard({ latestAnalysis }) {

  const { user } = useAuth();

  console.log(
  'Analysis fields:',
  Object.keys(latestAnalysis || {})
);


  // 1. Empty state
  if (!latestAnalysis) {

    return (
      <div className="dashboard-container">

        <h1>Welcome, {user?.name || 'User'}!</h1>

        <div className="dashboard-empty">

          <h2>No Analyses Yet</h2>

          <p>Upload a resume to get started.</p>

          <Link
            to="/analyze"
            className="dashboard-action"
          >
            Analyze Resume
          </Link>

        </div>

      </div>
    );
  }


  // 2. Extract actual AI results
  const matchingCount =
    latestAnalysis.matchingSkills.length;

  const missingCount =
    latestAnalysis.missingSkills.length;

  const matchScore =
    latestAnalysis.matchScore;


  return (
    <div className="dashboard-container">

      {/* Dashboard Header */}

      <div className="dashboard-header">

        <div>

          <h1>
            Welcome, {user?.name || 'User'}!
          </h1>

          <p>
            Track your resume analysis and interview
            preparation.
          </p>

        </div>

        <Link
          to="/analyze"
          className="dashboard-action"
        >
          + New Analysis
        </Link>

      </div>


      {/* Statistics */}

      <div className="stats-grid">

        <StatCard
          title="Current Analysis"
          value={1}
        />

        <StatCard
          title="Latest Match Score"
          value={
            matchScore === null
              ? 'N/A'
              : `${matchScore}%`
          }
        />

        <StatCard
          title="Matching Skills"
          value={matchingCount}
        />

        <StatCard
          title="Missing Skills"
          value={missingCount}
        />

      </div>


      {/* Match Score and Pie Chart */}

      <div className="charts-grid">

        {matchScore !== null ? (

          <ScoreCard
            score={matchScore}
            jobRole="Target Job"
          />

        ) : (

          <div className="chart-card">

            <h2>Job Match Score</h2>

            <p>
              No mandatory technical skills
              were identified.
            </p>

          </div>

        )}

        <SkillsChart
          matching={matchingCount}
          missing={missingCount}
        />

      </div>


      {/* Score Explanation */}

      <div className="chart-card analysis-section">

        <h2>Score Explanation</h2>

        <p>
          {matchScore === null
            ? 'Insufficient technical requirements to calculate a match score.'
            : `${matchingCount} out of ${latestAnalysis.totalRequiredSkills} required technical skills are evidenced in your resume.`
          }
        </p>

      </div>


      {/* Bar Chart */}

      <SkillGapChart
        matching={matchingCount}
        missing={missingCount}
      />


      {/* Professional Summary */}

      <div className="chart-card analysis-section">

        <h2>Professional Summary</h2>

        <p>{latestAnalysis.summary}</p>

      </div>


      {/* Technical and Soft Skills */}

      <div className="analysis-grid">

        <SkillList
          title="Technical Skills"
          skills={latestAnalysis.technicalSkills}
          type="neutral-skill"
        />

        <SkillList
          title="Soft Skills"
          skills={latestAnalysis.softSkills}
          type="neutral-skill"
        />

        <SkillList
          title="Matching Skills"
          skills={latestAnalysis.matchingSkills}
          type="matched-skill"
        />

        <SkillList
          title="Missing Skills"
          skills={latestAnalysis.missingSkills}
          type="missing-skill"
        />

      </div>


      {/* Education, Experience and Projects */}

      <div className="analysis-grid">

        <AnalysisList
          title="Education"
          items={latestAnalysis.education}
        />

        <AnalysisList
          title="Work Experience"
          items={latestAnalysis.experience}
        />

        <AnalysisList
          title="Projects"
          items={latestAnalysis.projects}
        />

        <SkillList
          title="Required Job Skills"
          skills={latestAnalysis.requiredSkills}
          type="neutral-skill"
        />

      </div>


      {/* Strengths and Weaknesses */}

      <div className="analysis-grid">

        <AnalysisList
          title="Resume Strengths"
          items={latestAnalysis.strengths}
        />

        <AnalysisList
          title="Areas for Improvement"
          items={latestAnalysis.weaknesses}
        />

      </div>


      {/* Personalized Improvement Plan */}

      <section className="improvement-section">

        <h2>Personalized Improvement Plan</h2>

        <p className="analysis-muted">
          Actionable recommendations based on your
          resume and target job.
        </p>

        <div className="improvement-grid">

          {latestAnalysis.improvementPlan.length > 0 ? (

            latestAnalysis.improvementPlan.map(
              (item, index) => (

                <div
                  className="improvement-card"
                  key={index}
                >

                  <div className="improvement-meta">

                    <span
                      className={`recommendation-priority ${item.priority}`}
                    >
                      {item.priority} priority
                    </span>

                    <span className="recommendation-category">
                      {item.category.replace(/-/g, ' ')}
                    </span>

                  </div>

                  <h3>{item.title}</h3>

                  <p>{item.reason}</p>

                  <div className="recommendation-action">

                    <strong>Action:</strong>

                    <p>{item.action}</p>

                  </div>

                </div>

              )
            )

          ) : (

            <p>No recommendations available.</p>

          )}

        </div>

      </section>


      {/* Interview Preparation */}

      <div className="chart-card interview-preview">

        <h2>Personalized Interview Preparation</h2>

        <p>
          {latestAnalysis.interviewQuestions.length}
          {' AI-generated questions based on your resume and target role.'}
        </p>

        <Link
          to="/interview"
          className="dashboard-action"
        >
          Start Interview Preparation
        </Link>

      </div>

    </div>
  );
}

export default Dashboard;
