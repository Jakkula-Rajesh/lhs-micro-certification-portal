import React, { useContext } from 'react';
import { AppContext } from '../../App';
import jsPDF from 'jspdf';
import './Certificate.css';

const Certificate = () => {
  const { user, quizResult } = useContext(AppContext);

  if (!quizResult || !user) {
    return <p>No certificate available.</p>;
  }

  const handleDownload = () => {
    const doc = new jsPDF();

    doc.setFontSize(24);
    doc.text(' Micro-Certification Certificate ', 105, 30, null, null, 'center');

    doc.setFontSize(16);
    doc.text(`This certifies that ${user.name}`, 105, 60, null, null, 'center');
    doc.text(`has successfully completed the quiz`, 105, 75, null, null, 'center');
    doc.text(`Score: ${quizResult.score} / ${quizResult.total}`, 105, 90, null, null, 'center');

    doc.setFontSize(12);
    doc.text(`Status: ${quizResult.pass ? 'Passed' : 'Failed'}`, 105, 105, null, null, 'center');

    doc.save(`Certificate_${user.name}.pdf`);
  };

  return (
    <div className="container">
      <div className="card certificate">
        <h2>Certificate</h2>
        <p>Name: {user.name}</p>
        <p>Score: {quizResult.score} / {quizResult.total}</p>
        <p>Status: {quizResult.pass ? 'Passed 🎉' : 'Failed ❌'}</p>
        <button onClick={handleDownload}>Download PDF Certificate</button>
      </div>
    </div>
  );
};

export default Certificate;