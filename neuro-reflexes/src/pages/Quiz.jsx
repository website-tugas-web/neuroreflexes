import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { quizQuestions } from '../data/reflexes'

function shuffle(arr) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

function ProgressBar({ current, total }) {
  const pct = (current / total) * 100
  return (
    <div className="mb-6">
      <div className="flex justify-between text-xs text-slate-500 mb-1.5">
        <span>Question {current} of {total}</span>
        <span>{Math.round(pct)}% complete</span>
      </div>
      <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
        <motion.div
          className="h-full bg-gradient-to-r from-blue-500 to-purple-600 rounded-full"
          initial={false}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
        />
      </div>
    </div>
  )
}

function ScoreCircle({ score, total }) {
  const pct = Math.round((score / total) * 100)
  const grade = pct >= 80 ? 'Excellent' : pct >= 60 ? 'Good' : pct >= 40 ? 'Keep Studying' : 'Needs Work'
  const gradeColor = pct >= 80 ? 'text-green-600' : pct >= 60 ? 'text-blue-600' : pct >= 40 ? 'text-amber-600' : 'text-red-600'
  const ringColor = pct >= 80 ? '#22c55e' : pct >= 60 ? '#3b82f6' : pct >= 40 ? '#f59e0b' : '#ef4444'

  const circumference = 2 * Math.PI * 52
  const strokeDashoffset = circumference * (1 - pct / 100)

  return (
    <div className="flex flex-col items-center gap-2">
      <svg width="140" height="140" viewBox="0 0 140 140">
        <circle cx="70" cy="70" r="52" fill="none" stroke="#f1f5f9" strokeWidth="12" />
        <motion.circle
          cx="70" cy="70" r="52"
          fill="none"
          stroke={ringColor}
          strokeWidth="12"
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset }}
          transition={{ duration: 1.2, ease: 'easeOut', delay: 0.3 }}
          transform="rotate(-90 70 70)"
        />
        <text x="70" y="65" textAnchor="middle" fontSize="28" fontWeight="bold" fill="#1e293b">{score}/{total}</text>
        <text x="70" y="85" textAnchor="middle" fontSize="13" fill="#64748b">{pct}%</text>
      </svg>
      <span className={`text-lg font-bold ${gradeColor}`}>{grade}</span>
    </div>
  )
}

export default function Quiz() {
  const [questions, setQuestions] = useState([])
  const [currentIdx, setCurrentIdx] = useState(0)
  const [selected, setSelected] = useState(null)
  const [answered, setAnswered] = useState(false)
  const [score, setScore] = useState(0)
  const [finished, setFinished] = useState(false)
  const [answers, setAnswers] = useState([])

  const initQuiz = useCallback(() => {
    setQuestions(shuffle(quizQuestions))
    setCurrentIdx(0)
    setSelected(null)
    setAnswered(false)
    setScore(0)
    setFinished(false)
    setAnswers([])
  }, [])

  useEffect(() => { initQuiz() }, [initQuiz])

  const currentQ = questions[currentIdx]

  function handleSelect(optIdx) {
    if (answered) return
    setSelected(optIdx)
    setAnswered(true)
    const correct = optIdx === currentQ.correct
    if (correct) setScore(s => s + 1)
    setAnswers(prev => [...prev, { question: currentQ.question, selected: optIdx, correct: currentQ.correct, isCorrect: correct }])
  }

  function handleNext() {
    if (currentIdx + 1 >= questions.length) {
      setFinished(true)
    } else {
      setCurrentIdx(i => i + 1)
      setSelected(null)
      setAnswered(false)
    }
  }

  if (questions.length === 0) return null

  if (finished) {
    return (
      <main className="max-w-2xl mx-auto px-4 py-12">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white rounded-3xl shadow-xl border border-slate-100 p-8 text-center"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', bounce: 0.4, delay: 0.1 }}
            className="text-5xl mb-4"
          >
            {score / questions.length >= 0.8 ? '🏆' : score / questions.length >= 0.6 ? '🎉' : '📚'}
          </motion.div>
          <h2 className="text-2xl font-extrabold text-slate-900 mb-2">Quiz Complete!</h2>
          <p className="text-slate-500 mb-8">You answered {score} out of {questions.length} questions correctly.</p>

          <div className="flex justify-center mb-8">
            <ScoreCircle score={score} total={questions.length} />
          </div>

          <div className="text-left mb-8 space-y-3">
            <h3 className="font-semibold text-slate-700 mb-3">Review Your Answers</h3>
            {answers.map((a, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className={`rounded-xl p-4 text-sm ${a.isCorrect ? 'bg-green-50 border border-green-100' : 'bg-red-50 border border-red-100'}`}
              >
                <div className="flex items-start gap-2">
                  <span className="mt-0.5">{a.isCorrect ? '✅' : '❌'}</span>
                  <div>
                    <p className="font-medium text-slate-800 mb-1">{a.question}</p>
                    {!a.isCorrect && (
                      <p className="text-xs text-red-600">
                        Correct answer: {questions.find(q => q.question === a.question)?.options[a.correct]}
                      </p>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <button
            onClick={initQuiz}
            className="w-full py-3.5 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold hover:scale-105 transition-transform shadow-lg"
          >
            Try Again 🔄
          </button>
        </motion.div>
      </main>
    )
  }

  return (
    <main className="max-w-2xl mx-auto px-4 py-10">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <div className="flex items-center justify-between mb-1">
          <h1 className="text-2xl font-extrabold text-slate-900">Reflex Quiz</h1>
          <div className="flex items-center gap-2 bg-white rounded-full px-3 py-1.5 shadow-sm border border-slate-100">
            <span className="text-sm">⭐</span>
            <span className="text-sm font-semibold text-slate-700">{score} pts</span>
          </div>
        </div>
        <p className="text-slate-500 text-sm">Test your neurological reflex knowledge.</p>
      </motion.div>

      <ProgressBar current={currentIdx + 1} total={questions.length} />

      <AnimatePresence mode="wait">
        <motion.div
          key={currentIdx}
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -40 }}
          transition={{ duration: 0.25 }}
          className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden"
        >
          <div className="p-6 pb-4">
            <div className="flex items-start gap-3">
              <span className="flex-shrink-0 w-7 h-7 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 text-white text-xs font-bold flex items-center justify-center mt-0.5">
                {currentIdx + 1}
              </span>
              <p className="text-slate-800 font-semibold text-base leading-relaxed">{currentQ.question}</p>
            </div>
          </div>

          <div className="px-6 pb-6 space-y-3">
            {currentQ.options.map((opt, i) => {
              let style = 'bg-slate-50 border-slate-200 text-slate-700 hover:border-blue-300 hover:bg-blue-50'
              if (answered) {
                if (i === currentQ.correct) style = 'bg-green-50 border-green-400 text-green-800'
                else if (i === selected && i !== currentQ.correct) style = 'bg-red-50 border-red-400 text-red-800'
                else style = 'bg-slate-50 border-slate-200 text-slate-400'
              }

              return (
                <motion.button
                  key={i}
                  whileHover={!answered ? { scale: 1.01 } : {}}
                  whileTap={!answered ? { scale: 0.99 } : {}}
                  onClick={() => handleSelect(i)}
                  className={`w-full text-left px-4 py-3.5 rounded-xl border-2 transition-all duration-200 text-sm font-medium ${style} ${answered ? 'cursor-default' : 'cursor-pointer'}`}
                >
                  <span className="flex items-center gap-3">
                    <span className={`w-6 h-6 rounded-full border-2 flex-shrink-0 flex items-center justify-center text-xs font-bold ${
                      answered && i === currentQ.correct ? 'border-green-500 bg-green-500 text-white' :
                      answered && i === selected ? 'border-red-500 bg-red-500 text-white' :
                      'border-slate-300'
                    }`}>
                      {answered && i === currentQ.correct ? '✓' : answered && i === selected ? '✗' : String.fromCharCode(65 + i)}
                    </span>
                    {opt}
                  </span>
                </motion.button>
              )
            })}
          </div>

          <AnimatePresence>
            {answered && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden"
              >
                <div className={`mx-6 mb-4 rounded-xl p-4 ${selected === currentQ.correct ? 'bg-green-50 border border-green-200' : 'bg-amber-50 border border-amber-200'}`}>
                  <div className="flex items-start gap-2">
                    <span className="text-base mt-0.5">{selected === currentQ.correct ? '✅' : '💡'}</span>
                    <div>
                      <p className={`text-sm font-semibold mb-1 ${selected === currentQ.correct ? 'text-green-800' : 'text-amber-800'}`}>
                        {selected === currentQ.correct ? 'Correct!' : 'Not quite — here\'s why:'}
                      </p>
                      <p className="text-sm text-slate-700 leading-relaxed">{currentQ.explanation}</p>
                    </div>
                  </div>
                </div>

                <div className="px-6 pb-6">
                  <button
                    onClick={handleNext}
                    className="w-full py-3 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold hover:scale-[1.02] transition-transform shadow-md"
                  >
                    {currentIdx + 1 >= questions.length ? 'See Results 🏆' : 'Next Question →'}
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </AnimatePresence>

      <div className="mt-4 flex justify-center">
        <div className="flex gap-1.5">
          {questions.map((_, i) => (
            <div
              key={i}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i < answers.length
                  ? answers[i]?.isCorrect ? 'bg-green-400 w-4' : 'bg-red-400 w-4'
                  : i === currentIdx ? 'bg-blue-500 w-6' : 'bg-slate-200 w-1.5'
              }`}
            />
          ))}
        </div>
      </div>
    </main>
  )
}
