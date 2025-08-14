import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
    const [quizzes, setQuizzes] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        // Get quizzes from localStorage
        const stored = localStorage.getItem("quizzes");
        const existingQuizzes = stored ? JSON.parse(stored) : [];
        setQuizzes(existingQuizzes);
    }, []);

    const handleViewClick = (id) => {
        navigate(`/quiz/${id}`);
    };

    const handleCreateQuizClick = () => {
        navigate("/quiz-creator");
    };

    return (
        <div className="min-h-screen bg-gray-50 p-4 md:p-8">
            <div className="max-w-4xl mx-auto">
                <header className="mb-8 flex flex-col md:flex-row md:items-center md:justify-between">
                    <h1 className="text-3xl font-bold text-gray-800 mb-2 md:mb-0">
                        Quiz Dashboard
                    </h1>
                    <button
                        onClick={handleCreateQuizClick}
                        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
                    >
                        Create New Quiz
                    </button>
                </header>
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {quizzes.length === 0 ? (
                        <div className="col-span-full text-center text-gray-500">
                            No quizzes available.
                        </div>
                    ) : (
                        quizzes.map((quiz) => (
                            <div
                                key={quiz.id}
                                className="bg-white rounded-lg shadow p-6 flex flex-col justify-between"
                            >
                                <div>
                                    <h2 className="text-xl font-semibold text-gray-700 mb-2">
                                        {quiz.title}
                                    </h2>
                                    <p className="text-gray-500 mb-4">{quiz.description}</p>
                                    <span className="inline-block bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded">
                                        {quiz.questions.length} Questions
                                    </span>

                                </div>
                                <div className="mt-4 flex items-center justify-between">
                                    <span
                                        className={`text-xs font-medium px-2 py-1 rounded ${
                                            quiz.status === "Active"
                                                ? "bg-green-100 text-green-700"
                                                : quiz.status === "Upcoming"
                                                ? "bg-yellow-100 text-yellow-700"
                                                : "bg-gray-200 text-gray-500"
                                        }`}
                                    >
                                        {quiz.status}
                                    </span>
                                    <button
                                        onClick={() => handleViewClick(quiz.id)}
                                        className="text-blue-600 hover:underline text-sm"
                                    >
                                        View
                                    </button>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
}
