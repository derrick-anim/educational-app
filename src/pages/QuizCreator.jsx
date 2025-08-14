import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { v4 as uuidv4 } from 'uuid';

const QuizCreator = () => {
    const [title, setTitle] = useState('');
    const [questions, setQuestions] = useState([]);
    const navigate = useNavigate();

    const handleAddQuestion = () => {
        setQuestions(prevQuestions => [
            ...prevQuestions,
            {
                id: uuidv4(),
                text: '',
                options: ['', '', '', ''],
                correctOptionIdx: null
            }
        ]);
    };

    const handleChangeQuestionText = (index, newText) => {
        const newQuestions = [...questions];
        newQuestions[index].text = newText;
        setQuestions(newQuestions);
    };

    const handleChangeOption = (questionIdx, optionIdx, newOption) => {
        const newQuestions = [...questions];
        newQuestions[questionIdx].options[optionIdx] = newOption;
        setQuestions(newQuestions);
    };

    const handleSelectCorrectOption = (questionIdx, optionIdx) => {
        const newQuestions = [...questions];
        newQuestions[questionIdx].correctOptionIdx = optionIdx;
        setQuestions(newQuestions);
    };

    const handleSaveQuiz = () => {
        const newQuiz = {
            id: uuidv4(),
            title,
            questions
        };

        // Get existing quizzes from localStorage
        const stored = localStorage.getItem("quizzes");
        const existingQuizzes = stored ? JSON.parse(stored) : [];

        // Add new quiz
        const updatedQuizzes = [...existingQuizzes, newQuiz];

        // Save to localStorage
        localStorage.setItem("quizzes", JSON.stringify(updatedQuizzes));

        // Navigate to the quiz page
        navigate(`/quiz/${newQuiz.id}`);
    };

    return (
        <div className="min-h-screen bg-gray-50 p-4 md:p-8">
            <div className="max-w-4xl mx-auto">
                <h1 className="text-3xl font-bold text-gray-800 mb-6">Create Quiz</h1>

                <div className="bg-white rounded-lg shadow p-6 mb-8">
                    <div className="mb-6">
                        <label htmlFor="quiz-title" className="block text-gray-700 font-medium mb-2">
                            Quiz Title
                        </label>
                        <input
                            id="quiz-title"
                            type="text"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            className="w-full p-3 border border-gray-300 rounded-lg"
                            placeholder="Enter quiz title"
                        />
                    </div>

                    {questions.map((q, questionIdx) => (
                        <div key={q.id} className="mb-6">
                            <label htmlFor={`question-${q.id}`} className="block text-gray-700 font-medium mb-2">
                                Question {questionIdx + 1}
                            </label>
                            <input
                                id={`question-${q.id}`}
                                type="text"
                                value={q.text}
                                onChange={(e) => handleChangeQuestionText(questionIdx, e.target.value)}
                                className="w-full p-3 border border-gray-300 rounded-lg"
                                placeholder="Enter question text"
                            />

                            {q.options.map((option, optIdx) => (
                                <div key={optIdx} className="flex items-center gap-3 mt-2">
                                    <input
                                        type="text"
                                        value={option}
                                        onChange={(e) => handleChangeOption(questionIdx, optIdx, e.target.value)}
                                        className="w-full p-3 border border-gray-300 rounded-lg"
                                        placeholder={`Option ${optIdx + 1}`}
                                    />
                                    <input
                                        type="radio"
                                        name={`correct-${q.id}`}
                                        checked={q.correctOptionIdx === optIdx}
                                        onChange={() => handleSelectCorrectOption(questionIdx, optIdx)}
                                        className="form-radio text-blue-600"
                                    />
                                    <span>Correct</span>
                                </div>
                            ))}
                        </div>
                    ))}

                    <div className="flex justify-between items-center">
                        <button
                            onClick={handleAddQuestion}
                            className="bg-blue-600 text-white p-3 rounded-lg"
                        >
                            Add Question
                        </button>
                        <button
                            onClick={handleSaveQuiz}
                            className="bg-green-600 text-white p-3 rounded-lg"
                        >
                            Save Quiz
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default QuizCreator;
