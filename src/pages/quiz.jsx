import React, { useState } from "react";
import quizzes from "../data/quizzes.json";
import { useParams } from "react-router-dom";

const QuizPage = () => {
    const [answers, setAnswers] = useState({});
    const { id } = useParams();

    // Load quizzes from localStorage
    const stored = localStorage.getItem("quizzes");
    const quizzes = stored ? JSON.parse(stored) : [];

    const quiz = quizzes.find(q => q.id.toString() === id);

    if (!quiz) {
        // This will trigger the errorElement defined in the router
        return (
            <h1 className="text-3xl font-bold text-gray-800 mb-6">Quiz not found   </h1>
        )
    }

    const handleOptionChange = (quizId, questionId, optionIdx) => {
        setAnswers(prev => ({
            ...prev,
            [quizId]: {
                ...prev[quizId],
                [questionId]: optionIdx
            }
        }));
    };

    return (
        <div className="min-h-screen bg-gray-50 p-4 md:p-8">
            <div className="max-w-4xl mx-auto">
                <h1 className="text-3xl font-bold text-gray-800 mb-6">Quiz</h1>

                <div className="bg-white rounded-lg shadow p-6 mb-8">
                    <h2 className="text-2xl font-semibold text-gray-800 mb-4">
                        {quiz.title}
                    </h2>

                    {quiz.questions.map((q, questionIdx) => (
                        <div key={q.id} className="mb-6">
                            <p className="text-gray-700 font-medium mb-2">
                                {questionIdx + 1}. {q.text}
                            </p>
                            <div className="space-y-2">
                                {q.options.map((opt, idx) => {
                                    const isChecked = answers[quiz.id]?.[q.id] === idx;

                                    return (
                                        <label
                                            key={idx}
                                            className={`flex items-center gap-3 px-4 py-2 rounded-lg border cursor-pointer transition ${
                                                isChecked
                                                    ? "bg-blue-50 border-blue-600"
                                                    : "bg-gray-50 hover:bg-gray-100 border-gray-300"
                                            }`}
                                        >
                                            <input
                                                type="radio"
                                                name={`${quiz.id}-${q.id}`}
                                                checked={isChecked}
                                                onChange={() =>
                                                    handleOptionChange(quiz.id, q.id, idx)
                                                }
                                                className="form-radio text-blue-600"
                                            />
                                            <span className="text-gray-700">{opt}</span>
                                        </label>
                                    );
                                })}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default QuizPage;
