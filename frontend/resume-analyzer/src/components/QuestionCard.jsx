
import { useState } from 'react';

function QuestionCard({ question, index }) {

  const [showAnswer, setShowAnswer] = useState(false);

  return (
    <div className="question-card">

      <div className="question-meta">

        <span className="question-category">
          {question.category.replace(/-/g, ' ')}
        </span>

        <span
          className={`question-difficulty ${question.difficulty}`}
        >
          {question.difficulty}
        </span>

      </div>

      <h3>
        {index + 1}. {question.question}
      </h3>

      <button
        type="button"
        className="answer-toggle"
        aria-expanded={showAnswer}
        onClick={() => setShowAnswer(prev => !prev)}
      >

        {showAnswer
          ? 'Hide Suggested Answer'
          : 'Show Suggested Answer'
        }

      </button>

      {showAnswer && (

        <div className="suggested-answer">

          <h4>Suggested Answer</h4>

          <p>{question.suggestedAnswer}</p>

        </div>

      )}

    </div>
  );
}

export default QuestionCard;
