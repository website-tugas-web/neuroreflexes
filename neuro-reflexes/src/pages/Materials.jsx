import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { physiologicalReflexes, pathologicalReflexes, gradingScale, clinicalTips } from '../data/reflexes'

const tabs = ['Introduction', 'Physiological', 'Pathological', 'Grading Scale', 'Clinical Tips']

function TabBar({ active, onChange }) {
  return (
    <div className="flex flex-wrap gap-2 mb-8">
      {tabs.map((tab) => (
        <button
          key={tab}
          onClick={() => onChange(tab)}
          className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
            active === tab
              ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-md'
              : 'bg-white text-slate-600 border border-slate-200 hover:border-blue-300 hover:text-blue-600'
          }`}
        >
          {tab}
        </button>
      ))}
    </div>
  )
}

function MnemonicBox({ title, children }) {
  return (
    <div className="bg-gradient-to-r from-amber-50 to-yellow-50 border border-amber-200 rounded-xl p-4 my-4">
      <div className="flex items-center gap-2 mb-2">
        <span className="text-xl">💡</span>
        <span className="font-semibold text-amber-800">{title}</span>
      </div>
      <div className="text-amber-900 text-sm leading-relaxed">{children}</div>
    </div>
  )
}

function ExamTip({ children }) {
  return (
    <div className="bg-blue-50 border-l-4 border-blue-400 rounded-r-xl p-4 my-3">
      <div className="flex items-start gap-2">
        <span className="text-blue-500 mt-0.5">🩺</span>
        <p className="text-blue-800 text-sm leading-relaxed">{children}</p>
      </div>
    </div>
  )
}

function IntroSection() {
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
        <h3 className="text-xl font-bold text-slate-800 mb-3">What is a Reflex?</h3>
        <p className="text-slate-600 leading-relaxed mb-4">
          A reflex is an involuntary, stereotyped response to a stimulus that does not require conscious processing.
          Reflexes are mediated by a fixed neural pathway called the <strong>reflex arc</strong>, which passes through the spinal cord.
        </p>
        <div className="bg-slate-50 rounded-xl p-4">
          <h4 className="font-semibold text-slate-700 mb-3">The 5 Components of a Reflex Arc</h4>
          <div className="grid grid-cols-1 sm:grid-cols-5 gap-2">
            {[
              { num: '1', label: 'Receptor', desc: 'Muscle spindle / tendon receptor', color: 'bg-blue-100 text-blue-700' },
              { num: '2', label: 'Afferent nerve', desc: 'Sensory neuron → dorsal horn', color: 'bg-purple-100 text-purple-700' },
              { num: '3', label: 'Spinal cord', desc: 'Integration centre', color: 'bg-pink-100 text-pink-700' },
              { num: '4', label: 'Efferent nerve', desc: 'Motor neuron → muscle', color: 'bg-orange-100 text-orange-700' },
              { num: '5', label: 'Effector', desc: 'Muscle contraction', color: 'bg-green-100 text-green-700' },
            ].map((c) => (
              <div key={c.num} className={`${c.color} rounded-lg p-3 text-center`}>
                <div className="font-bold text-lg">{c.num}</div>
                <div className="font-medium text-xs">{c.label}</div>
                <div className="text-xs opacity-80 mt-1">{c.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
          <h3 className="text-lg font-bold text-slate-800 mb-3">Clinical Importance</h3>
          <ul className="space-y-2 text-slate-600 text-sm">
            <li className="flex gap-2"><span className="text-green-500 mt-0.5">✓</span><span>Localise lesions in the neurological system</span></li>
            <li className="flex gap-2"><span className="text-green-500 mt-0.5">✓</span><span>Differentiate UMN vs LMN lesions</span></li>
            <li className="flex gap-2"><span className="text-green-500 mt-0.5">✓</span><span>Monitor disease progression</span></li>
            <li className="flex gap-2"><span className="text-green-500 mt-0.5">✓</span><span>Assess severity of spinal cord injury</span></li>
            <li className="flex gap-2"><span className="text-green-500 mt-0.5">✓</span><span>Screen for peripheral neuropathy</span></li>
          </ul>
        </div>
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
          <h3 className="text-lg font-bold text-slate-800 mb-3">UMN vs LMN Quick Reference</h3>
          <div className="space-y-2 text-sm">
            <div className="grid grid-cols-3 gap-2 text-xs font-semibold text-slate-500 pb-1 border-b border-slate-100">
              <div>Feature</div><div className="text-center">UMN</div><div className="text-center">LMN</div>
            </div>
            {[
              ['Tone', 'Increased (spastic)', 'Decreased (flaccid)'],
              ['Reflexes', 'Increased', 'Decreased/absent'],
              ['Babinski', 'Positive (↑)', 'Negative (↓)'],
              ['Wasting', 'Late/absent', 'Early + prominent'],
              ['Fascics', 'Absent', 'Present'],
            ].map(([feat, umn, lmn]) => (
              <div key={feat} className="grid grid-cols-3 gap-2 text-xs py-1">
                <div className="text-slate-600 font-medium">{feat}</div>
                <div className="text-center text-blue-700 bg-blue-50 rounded px-1">{umn}</div>
                <div className="text-center text-red-700 bg-red-50 rounded px-1">{lmn}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <MnemonicBox title="UMN vs LMN Mnemonic — 'FLAP'">
        <strong>F</strong>laccid = LMN &nbsp;|&nbsp; <strong>L</strong>ow tone = LMN &nbsp;|&nbsp;
        <strong>A</strong>bsent reflexes = LMN &nbsp;|&nbsp; <strong>P</strong>atient has fasciculations = LMN
        <br />Everything opposite → UMN (spastic, high tone, hyperreflexia, no fascics, Babinski positive)
      </MnemonicBox>
    </motion.div>
  )
}

function ReflexCard({ reflex, index }) {
  const [open, setOpen] = useState(false)
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08 }}
      className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden"
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between p-5 text-left hover:bg-slate-50 transition-colors"
      >
        <div className="flex items-center gap-3">
          <span className="text-2xl">{reflex.emoji}</span>
          <div>
            <div className="font-semibold text-slate-800">{reflex.name}</div>
            <div className="text-xs text-blue-600 font-medium">{reflex.nerve} — {reflex.nerve_name}</div>
          </div>
        </div>
        <span className={`text-slate-400 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}>▼</span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <div className="px-5 pb-5 space-y-4 border-t border-slate-50">
              <div className="grid sm:grid-cols-2 gap-4 pt-4">
                <div>
                  <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">Technique</div>
                  <p className="text-sm text-slate-700 leading-relaxed">{reflex.technique}</p>
                </div>
                <div>
                  <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">Normal Findings</div>
                  <p className="text-sm text-slate-700 leading-relaxed">{reflex.normal}</p>
                </div>
              </div>
              <div>
                <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">Clinical Significance</div>
                <p className="text-sm text-slate-700 leading-relaxed">{reflex.significance}</p>
              </div>
              <ExamTip>{reflex.tip}</ExamTip>
              <div className="inline-flex items-center gap-2 bg-green-50 text-green-700 text-xs font-medium px-3 py-1.5 rounded-full">
                <span>⚖️</span> Expected Grade: {reflex.grade}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

function PathReflexCard({ reflex, index }) {
  const [open, setOpen] = useState(false)
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08 }}
      className={`${reflex.bg} ${reflex.border} border rounded-2xl overflow-hidden`}
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between p-5 text-left"
      >
        <div className="flex items-center gap-3">
          <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${reflex.color} flex items-center justify-center text-xl shadow-sm`}>
            {reflex.emoji}
          </div>
          <div className="font-semibold text-slate-800">{reflex.name}</div>
        </div>
        <span className={`text-slate-400 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}>▼</span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <div className="px-5 pb-5 space-y-3 border-t border-white/60">
              <div className="pt-4">
                <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">How to Perform</div>
                <p className="text-sm text-slate-700 leading-relaxed">{reflex.how}</p>
              </div>
              <div>
                <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">Positive Findings</div>
                <p className="text-sm text-slate-700 leading-relaxed">{reflex.positive}</p>
              </div>
              <div>
                <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">Associated Lesion</div>
                <p className="text-sm text-slate-700 leading-relaxed">{reflex.lesion}</p>
              </div>
              <div className="bg-white/60 rounded-xl p-3 flex items-start gap-2">
                <span className="text-base">🩺</span>
                <p className="text-sm text-slate-700">{reflex.tip}</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

function GradingSection() {
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 mb-2">
        <h3 className="text-xl font-bold text-slate-800 mb-1">The NINDS Reflex Grading Scale</h3>
        <p className="text-slate-500 text-sm">Used universally in clinical neurology to quantify deep tendon reflex responses.</p>
      </div>
      {gradingScale.map((item) => (
        <motion.div
          key={item.grade}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          whileHover={{ x: 4 }}
          className="bg-white rounded-xl p-5 shadow-sm border border-slate-100 flex gap-4 items-start"
        >
          <div className={`${item.color} rounded-xl px-3 py-2 text-2xl font-extrabold min-w-[56px] text-center`}>
            {item.grade}
          </div>
          <div>
            <div className="font-semibold text-slate-800 mb-1">{item.label}</div>
            <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
          </div>
        </motion.div>
      ))}
      <MnemonicBox title="Grading Mnemonic — Think '0 to 4'">
        <strong>0</strong> = absent &nbsp;|&nbsp; <strong>1+</strong> = diminished &nbsp;|&nbsp;
        <strong>2+</strong> = normal &nbsp;|&nbsp; <strong>3+</strong> = brisk &nbsp;|&nbsp; <strong>4+</strong> = clonus
        <br />Remember: 2+ is your target "normal" grade.
      </MnemonicBox>
    </motion.div>
  )
}

function ClinicalTipsSection() {
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="grid sm:grid-cols-2 gap-5">
      {clinicalTips.map((section) => (
        <div key={section.category} className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
          <div className="flex items-center gap-2 mb-4">
            <span className="text-2xl">{section.icon}</span>
            <h3 className="font-bold text-slate-800">{section.category}</h3>
          </div>
          <ul className="space-y-2">
            {section.tips.map((tip, i) => (
              <li key={i} className="flex gap-2 text-sm text-slate-600">
                <span className="text-blue-400 mt-0.5 flex-shrink-0">▶</span>
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </motion.div>
  )
}

export default function Materials() {
  const [activeTab, setActiveTab] = useState('Introduction')

  const renderContent = () => {
    switch (activeTab) {
      case 'Introduction':
        return <IntroSection />
      case 'Physiological':
        return (
          <motion.div key="physio" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
            <div className="bg-blue-50 rounded-2xl p-5 border border-blue-100 mb-6">
              <h3 className="font-bold text-blue-900 mb-1">Physiological (Deep Tendon) Reflexes</h3>
              <p className="text-blue-700 text-sm">These are normal reflexes present in healthy individuals. They test the integrity of specific spinal reflex arcs and nerve roots. Click each reflex to expand its details.</p>
            </div>
            {physiologicalReflexes.map((r, i) => <ReflexCard key={r.name} reflex={r} index={i} />)}
            <MnemonicBox title="Nerve Root Mnemonic for Deep Tendon Reflexes">
              <strong>1,2 — Squeeze</strong> (S1-S2 = Ankle jerk) &nbsp;|&nbsp;
              <strong>3,4 — Kick the floor</strong> (L3-L4 = Knee jerk) &nbsp;|&nbsp;
              <strong>5,6 — Pick up sticks</strong> (C5-C6 = Biceps/Brachioradialis) &nbsp;|&nbsp;
              <strong>7,8 — Lay them straight</strong> (C7-C8 = Triceps)
            </MnemonicBox>
          </motion.div>
        )
      case 'Pathological':
        return (
          <motion.div key="path" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
            <div className="bg-red-50 rounded-2xl p-5 border border-red-100 mb-6">
              <h3 className="font-bold text-red-900 mb-1">Pathological Reflexes</h3>
              <p className="text-red-700 text-sm">These reflexes are absent or minimal in healthy adults but emerge with corticospinal tract (UMN) lesions. Their presence always requires investigation.</p>
            </div>
            {pathologicalReflexes.map((r, i) => <PathReflexCard key={r.name} reflex={r} index={i} />)}
            <MnemonicBox title="Pathological Reflex Mnemonic — 'BCO Hops'">
              <strong>B</strong>abinski (plantar stroke) &nbsp;|&nbsp;
              <strong>C</strong>haddock (lateral malleolus) &nbsp;|&nbsp;
              <strong>O</strong>ppenheim (anterior tibia) &nbsp;|&nbsp;
              <strong>H</strong>offmann (finger flick, upper limb) &nbsp;|&nbsp;
              <strong>C</strong>lonus (sustained oscillation)
            </MnemonicBox>
          </motion.div>
        )
      case 'Grading Scale':
        return <GradingSection />
      case 'Clinical Tips':
        return <ClinicalTipsSection />
      default:
        return null
    }
  }

  return (
    <main className="max-w-4xl mx-auto px-4 py-10">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-3xl font-extrabold text-slate-900 mb-2">Study Materials</h1>
        <p className="text-slate-500">Comprehensive neurological reflex reference for medical students.</p>
      </motion.div>

      <TabBar active={activeTab} onChange={setActiveTab} />

      <AnimatePresence mode="wait">
        <motion.div key={activeTab} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.2 }}>
          {renderContent()}
        </motion.div>
      </AnimatePresence>
    </main>
  )
}
