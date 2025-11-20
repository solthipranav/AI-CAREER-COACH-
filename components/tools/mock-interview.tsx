"use client"

import { useState } from "react"
import { ChevronRight } from "lucide-react"

interface Question {
  id: number
  question: string
  options: string[]
  correctAnswer: number
  explanation: string
}

export default function MockInterview() {
  const [subject, setSubject] = useState("")
  const [started, setStarted] = useState(false)
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [score, setScore] = useState(0)
  const [answered, setAnswered] = useState<number | null>(null)
  const [completed, setCompleted] = useState(false)

  const questions: Question[] = [
    {
      id: 1,
      question: "What is the time complexity of binary search?",
      options: ["O(n)", "O(log n)", "O(n²)", "O(n log n)"],
      correctAnswer: 1,
      explanation: "Binary search divides the search space in half each time, resulting in O(log n) complexity.",
    },
    {
      id: 2,
      question: "Which data structure is LIFO?",
      options: ["Queue", "Stack", "Array", "Linked List"],
      correctAnswer: 1,
      explanation: "Stack (Last-In-First-Out) is the correct answer. Queue is FIFO.",
    },
    {
      id: 3,
      question: "What is the space complexity of merge sort?",
      options: ["O(1)", "O(n)", "O(n log n)", "O(n²)"],
      correctAnswer: 1,
      explanation: "Merge sort requires O(n) auxiliary space for merging.",
    },
  ]

  const handleAnswer = (optionIndex: number) => {
    if (answered === null) {
      setAnswered(optionIndex)
      if (optionIndex === questions[currentQuestion].correctAnswer) {
        setScore(score + 1)
      }
    }
  }

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
      setAnswered(null)
    } else {
      setCompleted(true)
    }
  }

  return (
    <div className="space-y-6">
      {!started ? (
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Select Subject/Role</label>
            <select
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="">Select a subject...</option>
              <option value="python">Python</option>
              <option value="java">Java</option>
              <option value="sql">SQL</option>
              <option value="dsa">Data Structures & Algorithms</option>
              <option value="hr">HR Round</option>
            </select>
          </div>

          <button
            onClick={() => subject && setStarted(true)}
            disabled={!subject}
            className="w-full bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 disabled:opacity-50 disabled:cursor-not-allowed text-primary-foreground font-medium py-2 rounded-lg transition-all"
          >
            Start Mock Interview
          </button>
        </div>
      ) : completed ? (
        <div className="text-center space-y-6">
          <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-lg p-12">
            <div className="text-6xl font-bold text-primary mb-4">
              {score}/{questions.length}
            </div>
            <p className="text-muted-foreground mb-4">Your Score</p>
            <div className="w-full bg-secondary rounded-full h-3 overflow-hidden max-w-xs mx-auto">
              <div
                className="bg-gradient-to-r from-primary to-accent h-full transition-all duration-1000"
                style={{ width: `${(score / questions.length) * 100}%` }}
              ></div>
            </div>
          </div>

          <div className="bg-secondary/30 rounded-lg p-6 border border-border">
            <h3 className="font-semibold text-foreground mb-3">Recommendations</h3>
            <ul className="space-y-2 text-sm text-muted-foreground text-left">
              <li>• Focus more on SQL Joins and Indexing</li>
              <li>• Practice more binary tree problems</li>
              <li>• Review graph traversal algorithms</li>
            </ul>
          </div>

          <button
            onClick={() => {
              setStarted(false)
              setSubject("")
              setCurrentQuestion(0)
              setScore(0)
              setAnswered(null)
              setCompleted(false)
            }}
            className="w-full bg-secondary hover:bg-secondary/80 text-foreground font-medium py-2 rounded-lg transition-colors"
          >
            Retake Quiz
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm text-muted-foreground">
              Question {currentQuestion + 1} of {questions.length}
            </span>
            <div className="flex items-center gap-1">
              <div className="w-32 h-2 bg-secondary rounded-full overflow-hidden">
                <div
                  className="bg-primary h-full transition-all"
                  style={{
                    width: `${((currentQuestion + 1) / questions.length) * 100}%`,
                  }}
                ></div>
              </div>
            </div>
          </div>

          <div className="bg-secondary/10 rounded-lg p-6 border border-border">
            <h3 className="text-lg font-semibold text-foreground mb-6">{questions[currentQuestion].question}</h3>

            <div className="space-y-3 mb-6">
              {questions[currentQuestion].options.map((option, idx) => (
                <button
                  key={idx}
                  onClick={() => handleAnswer(idx)}
                  disabled={answered !== null}
                  className={`w-full p-4 text-left rounded-lg border-2 transition-all ${
                    answered === null
                      ? "border-border hover:border-primary/50 cursor-pointer"
                      : idx === questions[currentQuestion].correctAnswer
                        ? "border-green-500 bg-green-50 dark:bg-green-500/10"
                        : idx === answered
                          ? "border-red-500 bg-red-50 dark:bg-red-500/10"
                          : "border-border"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-6 h-6 rounded-full border-2 flex items-center justify-center text-sm font-medium ${
                        answered !== null && idx === questions[currentQuestion].correctAnswer
                          ? "border-green-500 bg-green-500 text-white"
                          : answered === idx
                            ? "border-red-500 text-red-500"
                            : "border-gray-400"
                      }`}
                    >
                      {String.fromCharCode(65 + idx)}
                    </div>
                    <span className="text-foreground">{option}</span>
                  </div>
                </button>
              ))}
            </div>

            {answered !== null && (
              <div
                className={`p-4 rounded-lg mb-6 ${
                  answered === questions[currentQuestion].correctAnswer
                    ? "bg-green-50 dark:bg-green-500/10 text-green-700 dark:text-green-400 border border-green-200 dark:border-green-500/30"
                    : "bg-red-50 dark:bg-red-500/10 text-red-700 dark:text-red-400 border border-red-200 dark:border-red-500/30"
                }`}
              >
                <p className="font-semibold mb-1">
                  {answered === questions[currentQuestion].correctAnswer ? "Correct!" : "Incorrect"}
                </p>
                <p className="text-sm">{questions[currentQuestion].explanation}</p>
              </div>
            )}
          </div>

          {answered !== null && (
            <button
              onClick={handleNext}
              className="w-full bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 text-primary-foreground font-medium py-2 rounded-lg transition-all flex items-center justify-center gap-2"
            >
              {currentQuestion === questions.length - 1 ? "See Results" : "Next Question"}
              <ChevronRight className="w-5 h-5" />
            </button>
          )}
        </div>
      )}
    </div>
  )
}
