const clampValue = (value, min, max) => Math.min(Math.max(value, min), max)

function BmiPanel({
  height,
  weight,
  age,
  bmiResult,
  bmiType,
  bmiMessage,
  onHeightChange,
  onWeightChange,
  onAgeChange,
  onCalculate,
  onBack,
  getBmiMessage,
}) {
  const markerPosition = bmiResult
    ? clampValue((bmiResult - 10) / 30, 0, 1)
    : 0.5

  const bmiStatus = bmiType ? `Your BMI is ${bmiType}` : 'Your BMI Result'

  return (
    <div className="flex flex-col gap-6 rounded-3xl bg-slate-900/90 p-10 text-left shadow-[0_18px_40px_rgba(0,0,0,0.45)]">
      <button
        className="self-start text-sm font-semibold text-cyan-200"
        type="button"
        onClick={onBack}
      >
        Back
      </button>
      <h2 className="text-center text-2xl font-semibold text-cyan-300">BMI Calculator</h2>
      <p className="text-center text-lg font-semibold text-slate-100">
        Choose your Height & Weight
      </p>

      <div className="flex justify-center" role="tablist" aria-label="Units">
        <div className="inline-flex gap-2 rounded-full bg-slate-800 p-1">
          <button
            className="rounded-full bg-slate-950 px-5 py-2 text-sm font-semibold text-cyan-200 shadow-[0_6px_12px_rgba(0,0,0,0.4)]"
            type="button"
          >
            Metric
          </button>
          <button className="rounded-full px-5 py-2 text-sm font-semibold text-slate-400" type="button">
            Imperial
          </button>
        </div>
      </div>

      <div className="grid gap-6">
        <div className="grid gap-5 rounded-2xl border border-slate-800 bg-slate-900 p-5">
          <div className="grid gap-2">
            <div className="flex items-center justify-between text-sm font-semibold text-slate-200">
              <span>Height</span>
              <span className="text-cyan-200">{height} cm</span>
            </div>
            <input
              className="bmi-range"
              type="range"
              min="120"
              max="220"
              value={height}
              onChange={(event) => onHeightChange(event.target.value)}
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="grid gap-3 rounded-2xl border border-slate-800 bg-slate-900 p-4 text-center">
            <p className="text-sm font-semibold text-slate-300">Weight</p>
            <p className="text-2xl font-semibold text-white">{weight}</p>
            <div className="flex items-center justify-center gap-3">
              <button
                type="button"
                className="grid h-9 w-9 place-items-center rounded-full border border-slate-700 text-lg font-semibold text-cyan-200"
                onClick={() => onWeightChange(Math.max(35, weight - 1))}
              >
                -
              </button>
              <button
                type="button"
                className="grid h-9 w-9 place-items-center rounded-full border border-slate-700 text-lg font-semibold text-cyan-200"
                onClick={() => onWeightChange(Math.min(120, weight + 1))}
              >
                +
              </button>
            </div>
          </div>
          <div className="grid gap-3 rounded-2xl border border-slate-800 bg-slate-900 p-4 text-center">
            <p className="text-sm font-semibold text-slate-300">Age</p>
            <p className="text-2xl font-semibold text-white">{age}</p>
            <div className="flex items-center justify-center gap-3">
              <button
                type="button"
                className="grid h-9 w-9 place-items-center rounded-full border border-slate-700 text-lg font-semibold text-cyan-200"
                onClick={() => onAgeChange(Math.max(10, age - 1))}
              >
                -
              </button>
              <button
                type="button"
                className="grid h-9 w-9 place-items-center rounded-full border border-slate-700 text-lg font-semibold text-cyan-200"
                onClick={() => onAgeChange(Math.min(90, age + 1))}
              >
                +
              </button>
            </div>
          </div>
        </div>

        <button
          className="w-full rounded-xl bg-cyan-400 py-3 text-base font-semibold text-slate-900 shadow-[0_12px_22px_rgba(34,211,238,0.35)] transition hover:-translate-y-1"
          type="button"
          onClick={onCalculate}
        >
          Calculate BMI
        </button>
      </div>
    </div>
  )
}

export default BmiPanel
