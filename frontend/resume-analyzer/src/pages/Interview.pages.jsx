
import { useState } from 'react';
import { Link } from 'react-router-dom';

import QuestionCard from '../components/QuestionCard';

import './Interview.css';

function Interview({ latestAnalysis }) {

  // 1. Filter states
  const [category, setCategory] = useState('all');

  const [difficulty, setDifficulty] = useState('all');


  // 2. Empty state
  if (!latestAnalysis) {

    return (
      <div className="interview-container">

        <div className="interview-empty">

          <h1>Interview Preparation</h1>

          <p>
            Analyze your resume first to generate
            personalized interview questions.
          </p>

          <Link
            to="/analyze"
            className="interview-action"
          >
            Analyze Resume
          </Link>

        </div>

      </div>
    );
  }


  // 3. Get actual backend questions
  const questions =
    latestAnalysis.interviewQuestions;


  // 4. Filter questions
  const filteredQuestions = questions.filter(question => {

    const categoryMatch =
      category === 'all' ||
      question.category === category;

    const difficultyMatch =
      difficulty === 'all' ||
      question.difficulty === difficulty;

    return categoryMatch && difficultyMatch;

  });


  return (
    <div className="interview-container">

      {/* Page Header */}

      <div className="interview-header">

        <h1>AI Interview Preparation</h1>

        <p>
          Practice personalized interview questions
          based on your resume and target job.
        </p>

        <Link
          to="/dashboard"
          className="interview-back-link"
        >
          Back to Dashboard
        </Link>

      </div>


      {/* Filters */}

      <div className="interview-filters">

        <div className="interview-filter">

          <label htmlFor="questionCategory">
            Question Category
          </label>

          <select
            id="questionCategory"
            value={category}
            onChange={e =>
              setCategory(e.target.value)
            }
          >

            <option value="all">
              All Categories
            </option>

            <option value="technical">
              Technical
            </option>

            <option value="project-based">
              Project Based
            </option>

            <option value="skill-gap">
              Skill Gap
            </option>

            <option value="behavioral">
              Behavioral
            </option>

          </select>

        </div>


        <div className="interview-filter">

          <label htmlFor="questionDifficulty">
            Difficulty
          </label>

          <select
            id="questionDifficulty"
            value={difficulty}
            onChange={e =>
              setDifficulty(e.target.value)
            }
          >

            <option value="all">
              All Difficulties
            </option>

            <option value="easy">Easy</option>

            <option value="medium">Medium</option>

            <option value="hard">Hard</option>

          </select>

        </div>

      </div>


      {/* Question Count */}

      <p className="question-count">

        Showing {filteredQuestions.length} of
        {' '}{questions.length} questions

      </p>


      {/* Question Cards */}

      <div className="questions-list">

        {filteredQuestions.length > 0 ? (

          filteredQuestions.map((question, index) => (

            <QuestionCard
              key={questions.indexOf(question)}
              question={question}
              index={index}
            />

          ))

        ) : (

          <div className="interview-empty">

            <h2>No Matching Questions</h2>

            <p>
              Try selecting a different category
              or difficulty level.
            </p>

          </div>

        )}

      </div>

    </div>
  );
}

export default Interview;
