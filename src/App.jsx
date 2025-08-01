import { useState } from "react";
import questions from "./questions";

export default function App() {
  const [page, setPage] = useState(0);
  const [answers, setAnswers] = useState({});
  const [submittedPages, setSubmittedPages] = useState({});

  const questionsPerPage = 25; // 4 страницы
  const start = page * questionsPerPage;
  const current = questions.slice(start, start + questionsPerPage);

  const handleSelect = (absoluteIndex, option) => {
    setAnswers((prev) => ({ ...prev, [absoluteIndex]: option }));
  };

  const handleSubmit = () => {
    setSubmittedPages((prev) => ({ ...prev, [page]: true }));
  };

  const isPageSubmitted = submittedPages[page];

  return (
    <div
      className="min-h-screen p-6 text-gray-800"
      style={{
        background:
          "linear-gradient(to right, #f9bbae, #f3acb4, #c794b0, #ba7ea4, #b59dd1)",
      }}
    >
      {!isPageSubmitted && (
        <>
          {current.map((q, idx) => {
            const absoluteIndex = start + idx;
            const selectedAnswer = answers[absoluteIndex];
            return (
              <div
                key={absoluteIndex}
                className="mb-6 p-4 bg-white rounded-xl shadow"
              >
                <p className="mb-4 font-semibold">
                  {absoluteIndex + 1}. {q.text}
                </p>
                <div className="flex gap-4">
                  {["at", "on", "in"].map((opt) => {
                    const selected = selectedAnswer === opt;
                    return (
                      <button
                        key={opt}
                        onClick={() => handleSelect(absoluteIndex, opt)}
                        className={`px-5 py-2 font-semibold transition-all duration-300 rounded-full
                        ${
                          selected
                          ? "bg-[#ba7ea4] text-white shadow-lg scale-105"
                            : "bg-[#f9bbae] text-gray-700 hover:bg-[#f3acb4]"}
                          `}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}

          <div className="flex justify-between">
            {page > 0 && (
              <button
                className="px-4 py-2 bg-gray-800 text-white rounded-lg"
                onClick={() => setPage(page - 1)}
              >
                Previous
              </button>
            )}

            {page < Math.ceil(questions.length / questionsPerPage) - 1 && (
              <button
                className="px-4 py-2 bg-gray-800 text-white rounded-lg"
                onClick={() => setPage(page + 1)}
              >
                Next
              </button>
            )}

            <button
              className="px-4 py-2 bg-[#ba7ea4] text-white rounded-lg"
              onClick={handleSubmit}
            >
              Submit
            </button>
          </div>
        </>
      )}

      {isPageSubmitted && (
        <div className="bg-white p-6 rounded-xl">
          <h2 className="text-2xl font-bold mb-4">
            Results for page {page + 1}
          </h2>

          {/* Подсчёт результатов только для этой страницы */}
          {(() => {
            const pageScore = current.reduce((acc, q, idx) => {
              const absoluteIndex = start + idx;
              if (answers[absoluteIndex] === q.answer) acc++;
              return acc;
            }, 0);
            return (
              <p className="text-lg font-semibold mb-6">
                You got {pageScore} out of {current.length}
              </p>
            );
          })()}

          {current.map((q, idx) => {
            const absoluteIndex = start + idx;
            const userAnswer = answers[absoluteIndex];
            const correct = userAnswer === q.answer;
            return (
              <div
                key={absoluteIndex}
                className={`p-3 rounded-lg mb-3 ${
                  !userAnswer
                    ? "bg-[#f3acb4]"
                    : correct
                    ? "bg-[#c794b0]"
                    : "bg-[#f9bbae]"
                }`}
              >
                <p className="font-semibold">
                  {absoluteIndex + 1}. {q.text}
                </p>

                <p>
                  {correct ? (
                    <span className="text-green-700 font-bold">Correct!</span>
                  ) : !userAnswer ? (
                    <span className="text-yellow-700 font-bold">No answer</span>
                  ) : (
                    <span className="text-red-700 font-bold">Incorrect!</span>
                  )}
                </p>

                <p>Your answer: {userAnswer || "No answer"}</p>
                {!correct && <p>Correct answer: {q.answer}</p>}
              </div>
            );
          })}

          <div className="flex justify-between mt-4">
            {page > 0 && (
              <button
                className="px-4 py-2 bg-gray-800 text-white rounded-lg"
                onClick={() => setPage(page - 1)}
              >
                Previous
              </button>
            )}
            {page < Math.ceil(questions.length / questionsPerPage) - 1 && (
              <button
                className="px-4 py-2 bg-gray-800 text-white rounded-lg"
                onClick={() => setPage(page + 1)}
              >
                Next
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}