import { StrictMode } from 'react'
import React from 'react';
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './index.css'
import App from './App.jsx'
import Dashboard from './pages/dashboard.jsx'
import QuizPage from './pages/quiz.jsx';
import QuizCreator from './pages/QuizCreator.jsx';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/quiz-creator" element={<QuizCreator />} />
        <Route path="/quiz/:id" element={<QuizPage />} errorElement={<div>Quiz </div>} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
)


