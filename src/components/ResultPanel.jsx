function ResultPanel({ bmiResult, bmiType, onBack, getBmiMessage }) {
  const markerPosition = bmiResult
    ? Math.min(Math.max((bmiResult - 10) / 30, 0), 1)
    : 0.5
  const bmiStatus = bmiType ? `Your BMI is ${bmiType}` : 'Your BMI Result'

  return (
    <div className="flex flex-col gap-6 rounded-3xl bg-slate-900/90 p-10 text-center shadow-[0_18px_40px_rgba(0,0,0,0.45)]">
      <button
        className="self-start text-sm font-semibold text-cyan-200"
        type="button"
        onClick={onBack}
      >
        Back
      </button>
      <h2 className="text-2xl font-semibold text-cyan-300">BMI Calculator</h2>
      <p className="text-lg font-semibold text-slate-100">Your BMI Result</p>

      <div className="relative mx-auto grid h-40 w-40 place-items-center rounded-full border-[6px] border-slate-800 bg-slate-950">
        <span className="text-3xl font-semibold text-cyan-200">{bmiResult ?? '--'}</span>
      </div>

      <p className="text-base font-semibold text-emerald-300">{bmiStatus}</p>
      <div className="relative h-4 rounded-full bg-gradient-to-r from-amber-300 via-emerald-400 to-orange-500">
        <span
          className="absolute -top-2 h-8 w-[2px] bg-slate-100"
          style={{ left: `${markerPosition * 100}%`, transform: 'translateX(-50%)' }}
        />
      </div>

      {bmiType && (
        <p className="text-sm font-medium text-slate-300">
          {getBmiMessage(bmiType)}
        </p>
      )}

      <button
        className="w-full rounded-xl bg-cyan-400 py-3 text-base font-semibold text-slate-900 shadow-[0_12px_22px_rgba(34,211,238,0.35)] transition hover:-translate-y-1"
        type="button"
        onClick={onBack}
      >
        Try Again
      </button>
    </div>
  )
}

export default ResultPanel
