import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

const features = [
  {
    icon: '💪',
    title: 'Physiological Reflexes',
    desc: 'Biceps, triceps, brachioradialis, patellar, Achilles — nerve roots, technique, and clinical significance.',
    color: 'from-blue-400 to-cyan-400',
    bg: 'bg-blue-50',
    border: 'border-blue-100',
  },
  {
    icon: '⚡',
    title: 'Pathological Reflexes',
    desc: 'Babinski, Chaddock, Oppenheim, Hoffman, Clonus — upper vs lower motor neuron lesions explained.',
    color: 'from-purple-400 to-pink-400',
    bg: 'bg-purple-50',
    border: 'border-purple-100',
  },
  {
    icon: '🎯',
    title: 'Interactive Quiz',
    desc: 'Test your knowledge with randomised MCQs, instant feedback, and a gamified scoring system.',
    color: 'from-emerald-400 to-teal-400',
    bg: 'bg-emerald-50',
    border: 'border-emerald-100',
  },
  {
    icon: '🩺',
    title: 'Clinical Examination Guide',
    desc: 'Grading scale, positioning tips, reinforcement maneuvers, and common examination pearls.',
    color: 'from-orange-400 to-amber-400',
    bg: 'bg-orange-50',
    border: 'border-orange-100',
  },
]

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
}

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
}

export default function Home() {
  return (
    <main>
      {/* Hero */}
      <section className="relative overflow-hidden pt-20 pb-28 px-4">
        {/* Background decoration */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-10 left-1/4 w-72 h-72 bg-blue-200/40 rounded-full blur-3xl" />
          <div className="absolute top-20 right-1/4 w-96 h-96 bg-purple-200/40 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-64 h-64 bg-cyan-200/30 rounded-full blur-3xl" />
        </div>

        <div className="max-w-4xl mx-auto text-center">
          {/* Floating brain */}
          <motion.div
            animate={{ y: [-8, 8, -8] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            className="text-7xl mb-6 inline-block"
          >
            🧠
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-5xl sm:text-6xl font-extrabold tracking-tight text-slate-900 mb-5"
          >
            Master{' '}
            <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-500 bg-clip-text text-transparent">
              Neurological
            </span>
            <br />
            Reflexes
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="text-lg sm:text-xl text-slate-500 max-w-2xl mx-auto mb-10"
          >
            Comprehensive, visual, exam-ready content covering physiological and pathological reflexes — built for medical students who want to ace OSCEs and clinical exams.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link
              to="/materials"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold shadow-lg hover:shadow-blue-200 hover:scale-105 transition-all duration-200"
            >
              Start Learning →
            </Link>
            <Link
              to="/quiz"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-white border-2 border-slate-200 text-slate-700 font-semibold hover:border-blue-300 hover:text-blue-700 transition-all duration-200"
            >
              Take the Quiz 🎯
            </Link>
          </motion.div>
        </div>

        {/* Reflex arc animation strip */}
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.6, ease: 'easeOut' }}
          className="mt-16 max-w-2xl mx-auto"
        >
          <div className="relative flex items-center justify-between gap-0">
            {['Stimulus', 'Sensory Nerve', 'Spinal Cord', 'Motor Nerve', 'Response'].map((step, i) => (
              <motion.div
                key={step}
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.8 + i * 0.15 }}
                className="flex flex-col items-center gap-1.5 flex-1"
              >
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-xs font-bold shadow-lg">
                  {i + 1}
                </div>
                {i < 4 && (
                  <div className="absolute" style={{ left: `${(i + 1) * 20 - 8}%`, top: '20px', width: '14%', height: '2px', background: 'linear-gradient(to right, #6366f1, #8b5cf6)' }} />
                )}
                <span className="text-xs text-slate-500 text-center leading-tight font-medium">{step}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Feature Cards */}
      <section className="max-w-6xl mx-auto px-4 pb-24">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-bold text-slate-900 mb-3">Everything you need to pass</h2>
          <p className="text-slate-500 max-w-xl mx-auto">From nerve roots to clinical significance — we've got the complete picture.</p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
        >
          {features.map((f) => (
            <motion.div
              key={f.title}
              variants={cardVariants}
              whileHover={{ y: -4, scale: 1.02 }}
              className={`${f.bg} ${f.border} border rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-200`}
            >
              <div className={`inline-flex w-12 h-12 rounded-xl bg-gradient-to-br ${f.color} items-center justify-center text-2xl mb-4 shadow-sm`}>
                {f.icon}
              </div>
              <h3 className="font-semibold text-slate-800 mb-2">{f.title}</h3>
              <p className="text-sm text-slate-500 leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Progress CTA */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-700 py-16 px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto text-center text-white"
        >
          <div className="text-4xl mb-4">🏆</div>
          <h2 className="text-3xl font-bold mb-4">Ready to master reflexes?</h2>
          <p className="text-blue-100 mb-8 text-lg">
            Join thousands of medical students who've aced their neurology exams using structured, exam-focused content.
          </p>
          <Link
            to="/materials"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-white text-blue-700 font-semibold hover:shadow-xl hover:scale-105 transition-all duration-200"
          >
            Start Learning Now →
          </Link>
        </motion.div>
      </section>
    </main>
  )
}
