import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppContext } from '../../App';
import './Result.css';

const Result = () => {
  const { quizResult } = useContext(AppContext);
  const navigate = useNavigate();

  if (!quizResult) {
    return <p>No result available.</p>;
  }

  return (
    <div className="container">
      <div className="card result">
        <h2>Quiz Result</h2>
        <h3>
          Score: {quizResult.score} / {quizResult.total}
        </h3>
        <h3 style={{ color: quizResult.pass ? 'green' : 'red' }}>
          {quizResult.pass ? 'Passed 🎉' : 'Failed ❌'}
        </h3>
        <button onClick={() => navigate('/certificate')}>Download Certificate</button>
      </div>
    </div>
  );
};

export default Result;