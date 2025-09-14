import React, { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppContext } from '../../App';
import './Quiz.css';

// Mock quiz data for demo
const quizData = [
  {
    id: 1,
    questionText: "What is the capital of France?",
    options: ["Berlin", "London", "Paris", "Madrid"],
    correctAnswer: "Paris",
  },
  {
    id: 2,
    questionText: "Which language is used for web apps?",
    options: ["Python", "JavaScript", "C++", "Java"],
    correctAnswer: "JavaScript",
  },
  {
    id: 3,
    questionText: "2 + 2 * 2 = ?",
    options: ["6", "8", "4", "2"],
    correctAnswer: "6",
  },
  {
    id: 4,
    questionText: "Which company developed the C programming language",
    options: ["Microsoft", "IBM", "Bell Labs", "Google"],
    correctAnswer: "Bell Labs",
  },
  {
  id: 5,
  questionText: "Which data structure uses FIFO (First In First Out)?",
  options: ["Stack", "Queue", "Tree", "Graph"],
  correctAnswer: "Queue",
},
{
  id: 6,
  questionText: "What is the output of 5 === '5' in JavaScript?",
  options: ["true", "false", "undefined", "Error"],
  correctAnswer: "false",
},
{
  id: 7,
  questionText: "Which of these is NOT a programming language?",
  options: ["Python", "HTML", "Java", "C++"],
  correctAnswer: "HTML",
},
{
  id: 8,
  questionText: "Find the next number in the series: 1, 4, 9, 16, ?",
  options: ["20", "25", "30", "36"],
  correctAnswer: "25",
},
{
  id: 9,
  questionText: "Which HTTP method is used to update a resource?",
  options: ["GET", "POST", "PUT", "DELETE"],
  correctAnswer: "PUT",
},
{
  id: 10,
  questionText: "Which of these is a relational database?",
  options: ["MongoDB", "PostgreSQL", "Redis", "Cassandra"],
  correctAnswer: "PostgreSQL",
},
{
  id: 11,
  questionText: "If all cats are animals, and all animals are living beings, are all cats living beings?",
  options: ["Yes", "No", "Cannot Determine", "Sometimes"],
  correctAnswer: "Yes",
},
{
  id: 12,
  questionText: "What is the binary equivalent of decimal 19?",
  options: ["10011", "10101", "11001", "11100"],
  correctAnswer: "10011",
},
{
  id: 13,
  questionText: "Which sorting algorithm is the fastest on average for large datasets?",
  options: ["Bubble Sort", "Insertion Sort", "Quick Sort", "Selection Sort"],
  correctAnswer: "Quick Sort",
},
{
  id: 14,
  questionText: "Find the missing number: 2, 6, 12, 20, ?",
  options: ["28", "30", "32", "36"],
  correctAnswer: "30",
},
{
  id: 15,
  questionText: "Which of these is used for version control?",
  options: ["Git", "Docker", "Jenkins", "Kubernetes"],
  correctAnswer: "Git",
},
{
  id: 16,
  questionText: "What is the time complexity of searching an element in a balanced binary search tree?",
  options: ["O(1)", "O(n)", "O(log n)", "O(n log n)"],
  correctAnswer: "O(log n)",
},
{
  id: 17,
  questionText: "If 3 pencils cost 15 rupees, how much do 7 pencils cost?",
  options: ["30", "35", "25", "40"],
  correctAnswer: "35",
},
{
  id: 18,
  questionText: "Which of the following is a client-side scripting language?",
  options: ["PHP", "JavaScript", "Python", "Java"],
  correctAnswer: "JavaScript",
},
{
  id: 19,
  questionText: "Find the next number in the sequence: 5, 10, 20, 40, ?",
  options: ["60", "70", "80", "80"],
  correctAnswer: "80",
},
{
  id: 20,
  questionText: "Which of these is a NoSQL database?",
  options: ["MySQL", "MongoDB", "PostgreSQL", "SQLite"],
  correctAnswer: "MongoDB",
}
];

const Quiz = () => {
  const { setQuizResult } = useContext(AppContext);
  const navigate = useNavigate();

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOptions, setSelectedOptions] = useState({});

  const currentQuestion = quizData[currentIndex];

  const handleOptionSelect = (option) => {
    setSelectedOptions({ ...selectedOptions, [currentQuestion.id]: option });
  };

  const handleNext = () => {
    if (currentIndex < quizData.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const handleSubmit = () => {
    // Calculate score
    let score = 0;
    quizData.forEach((q) => {
      if (selectedOptions[q.id] === q.correctAnswer) {
        score += 1;
      }
    });

    const result = {
      score,
      total: quizData.length,
      pass: score >= Math.ceil(quizData.length * 0.5),
    };

    setQuizResult(result);
    navigate('/result');
  };

  return (
    <div className="container">
      <div className="card">
        <h2>Quiz Question {currentIndex + 1} of {quizData.length}</h2>
        <div className="quiz-question">
          <h3>{currentQuestion.questionText}</h3>
          {currentQuestion.options.map((option) => (
            <div
              key={option}
              className={`option ${selectedOptions[currentQuestion.id] === option ? 'selected' : ''}`}
              onClick={() => handleOptionSelect(option)}
            >
              {option}
            </div>
          ))}
        </div>
        <div>
          <button onClick={handlePrev} disabled={currentIndex === 0}>Previous</button>
          {currentIndex < quizData.length - 1 ? (
            <button onClick={handleNext}>Next</button>
          ) : (
            <button onClick={handleSubmit}>Submit</button>
          )}
        </div>
      </div>
    </div>
  );
};

export default Quiz;