import React, { useState, useEffect } from 'react';
import './App.css';

const questionsData = [
  { question: "What is 2 + 2?", options: ["3", "4", "5", "6"], correct: 1 },
  { question: "Capital of France?", options: ["Rome", "Paris", "Berlin", "Madrid"], correct: 1 },
  { question: "Who developed React?", options: ["Google", "Facebook", "Microsoft", "Twitter"], correct: 1 },
  { question: "What is the value of PI?", options: ["3.12", "3.14", "3.16", "3.18"], correct: 1 },
  { question: "HTML stands for?", options: ["Hyper Trainer Marking Language", "Hyper Text Markup Language", "Hyper Text Marking Language", "Hyper Tool Multi Language"], correct: 1 }
];

export default function App() {
  const [quizStarted, setQuizStarted] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [score, setScore] = useState(0);
  const [showResults, setShowResults] = useState(false);
  const [answersSummary, setAnswersSummary] = useState([]);
  const [timer, setTimer] = useState(30);

  useEffect(() => {
    if (quizStarted && !showResults) {
      const countdown = setInterval(() => {
        setTimer((prev) => {
          if (prev === 1) {
            handleNext();
            return 30;
          }
          return prev - 1;
        });
      }, 1000);
      return () => clearInterval(countdown);
    }
  }, [quizStarted, currentQuestion, showResults]);

  const startQuiz = () => {
    setQuizStarted(true);
    setShowResults(false);
    setCurrentQuestion(0);
    setScore(0);
    setAnswersSummary([]);
    setTimer(30);
  };

  const handleNext = () => {
    const correctAnswer = questionsData[currentQuestion].correct;
    const isCorrect = selectedAnswer === correctAnswer;

    setAnswersSummary([...answersSummary, {
      question: questionsData[currentQuestion].question,
      selected: selectedAnswer,
      correct: correctAnswer
    }]);

    if (isCorrect) setScore(score + 1);
    setSelectedAnswer(null);

    if (currentQuestion + 1 < questionsData.length) {
      setCurrentQuestion(currentQuestion + 1);
      setTimer(30);
    } else {
      setShowResults(true);
    }
  };

  if (!quizStarted) {
    return (
      <div className="quiz-container">
        <h1>React Quiz App</h1>
        <button onClick={startQuiz}>Start Quiz</button>
      </div>
    );
  }

  if (showResults) {
    return (
      <div className="quiz-container">
        <h2>Results</h2>
        <p>You scored {score} / {questionsData.length}</p>
        <ul>
          {answersSummary.map((item, index) => (
            <li key={index}>
              <strong>{item.question}</strong><br />
              Your answer: {questionsData[index].options[item.selected] || 'None'}<br />
              Correct answer: {questionsData[index].options[item.correct]}
            </li>
          ))}
        </ul>
        <button onClick={startQuiz}>Restart Quiz</button>
      </div>
    );
  }

  const currentQ = questionsData[currentQuestion];

  return (
    <div className="quiz-container">
      <h2>Question {currentQuestion + 1} of {questionsData.length}</h2>
      <p>{currentQ.question}</p>
      <div className="options">
        {currentQ.options.map((option, index) => (
          <button
            key={index}
            className={selectedAnswer === index ? 'selected' : ''}
            onClick={() => setSelectedAnswer(index)}
          >
            {option}
          </button>
        ))}
      </div>
      <p>Time Left: {timer}s</p>
      <button onClick={handleNext} disabled={selectedAnswer === null}>Next</button>
    </div>
  );
}
