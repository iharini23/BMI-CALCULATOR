function HomeCard({ gender, onSelectGender, onContinue, onLogin }) {
  const baseCard =
    'flex flex-col items-center gap-3 rounded-2xl border-2 p-4 transition hover:-translate-y-1'
  const inactiveCard =
    'border-slate-800 bg-slate-900 text-slate-200 shadow-[0_10px_20px_rgba(0,0,0,0.35)]'
  const activeCard =
    'border-cyan-400 bg-slate-800 text-white shadow-[0_14px_26px_rgba(34,211,238,0.25)]'

  return (
    <div className="flex flex-col gap-6 rounded-3xl bg-slate-900/90 p-10 text-center shadow-[0_18px_40px_rgba(0,0,0,0.45)]">
      <h1 className="text-2xl font-semibold text-cyan-300">BMI Calculator</h1>
      <p className="text-lg font-semibold text-slate-100">Choose your Gender</p>

      <div className="grid grid-cols-2 gap-4" role="group" aria-label="Select gender">
        <button
          type="button"
          className={`${baseCard} ${gender === 'male' ? activeCard : inactiveCard}`}
          onClick={() => onSelectGender('male')}
        >
          <span
            className={`grid h-20 w-20 place-items-center rounded-2xl text-xl font-bold ${
              gender === 'male' ? 'bg-cyan-400/20 text-cyan-200' : 'bg-slate-800 text-cyan-200'
            }`}
            aria-hidden="true"
          >
            M
          </span>
          <span className="text-sm font-semibold">Male</span>
        </button>
        <button
          type="button"
          className={`${baseCard} ${gender === 'female' ? activeCard : inactiveCard}`}
          onClick={() => onSelectGender('female')}
        >
          <span
            className={`grid h-20 w-20 place-items-center rounded-2xl text-xl font-bold ${
              gender === 'female' ? 'bg-cyan-400/20 text-cyan-200' : 'bg-slate-800 text-cyan-200'
            }`}
            aria-hidden="true"
          >
            F
          </span>
          <span className="text-sm font-semibold">Female</span>
        </button>
      </div>

      <button
        className="w-full rounded-xl bg-cyan-400 py-3 text-base font-semibold text-slate-900 shadow-[0_12px_22px_rgba(34,211,238,0.35)] transition hover:-translate-y-1"
        type="button"
        onClick={onContinue}
      >
        Continue
      </button>
      <button
        className="text-sm font-semibold text-cyan-200"
        type="button"
        onClick={onContinue}
      >
        Prefer not to choose
      </button>
      <button
        className="text-xs font-semibold uppercase tracking-wide text-slate-400"
        type="button"
        onClick={onLogin}
      >
        Login
      </button>
    </div>
  )
}

export default HomeCard
