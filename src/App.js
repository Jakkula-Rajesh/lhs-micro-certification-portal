// src/App.js
import React, { useState, createContext } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './components/Auth/Login';
import Register from './components/Auth/Register';
import Quiz from './components/Quiz/Quiz';
import Result from './components/Result/Result';
import Certificate from './components/Certificate/Certificate';
import './App.css';

// Context to share user & quiz info
export const AppContext = createContext();

function App() {
  const [user, setUser] = useState(null); // Stores logged-in user info
  const [quizResult, setQuizResult] = useState(null); // Stores quiz score & details

  return (
    <AppContext.Provider value={{ user, setUser, quizResult, setQuizResult }}>
      <Router>
        <div className="App">
          <Routes>
            <Route path="/" element={user ? <Navigate to="/quiz" /> : <Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/quiz" element={user ? <Quiz /> : <Navigate to="/" />} />
            <Route path="/result" element={user && quizResult ? <Result /> : <Navigate to="/" />} />
            <Route path="/certificate" element={user && quizResult ? <Certificate /> : <Navigate to="/" />} />
          </Routes>
        </div>
      </Router>
    </AppContext.Provider>
  );
}

export default App;