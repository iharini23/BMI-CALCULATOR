function AuthPanel({
  activeAuth,
  authMessage,
  loginData,
  signupData,
  onBack,
  onToggleAuth,
  onLoginChange,
  onSignupChange,
  onLoginSubmit,
  onSignupSubmit,
}) {
  return (
    <div className="flex flex-col gap-6 rounded-3xl bg-slate-900/90 p-10 text-left shadow-[0_18px_40px_rgba(0,0,0,0.45)]">
      <button
        className="self-start text-sm font-semibold text-cyan-200"
        type="button"
        onClick={onBack}
      >
        Back
      </button>
      <h2 className="text-center text-2xl font-semibold text-cyan-300">
        {activeAuth === 'login' ? 'Login' : 'Sign Up'}
      </h2>
      <p className="text-center text-sm font-medium text-slate-300">
        Access your account details below.
      </p>

      <div className="flex justify-center" role="tablist" aria-label="Auth form switch">
        <div className="inline-flex gap-2 rounded-full bg-slate-800 p-1">
          <button
            type="button"
            className={`rounded-full px-5 py-2 text-xs font-semibold uppercase tracking-wide ${
              activeAuth === 'login'
                ? 'bg-slate-950 text-cyan-200 shadow-[0_6px_12px_rgba(0,0,0,0.4)]'
                : 'text-slate-400'
            }`}
            onClick={() => onToggleAuth('login')}
            aria-pressed={activeAuth === 'login'}
          >
            Login
          </button>
          <button
            type="button"
            className={`rounded-full px-5 py-2 text-xs font-semibold uppercase tracking-wide ${
              activeAuth === 'signup'
                ? 'bg-slate-950 text-cyan-200 shadow-[0_6px_12px_rgba(0,0,0,0.4)]'
                : 'text-slate-400'
            }`}
            onClick={() => onToggleAuth('signup')}
            aria-pressed={activeAuth === 'signup'}
          >
            Sign Up
          </button>
        </div>
      </div>

      {activeAuth === 'login' ? (
        <form className="grid gap-4" onSubmit={onLoginSubmit}>
          <label className="grid gap-2 text-sm font-semibold text-slate-200">
            Email / Username
            <input
              className="w-full rounded-xl border border-slate-800 bg-slate-950 px-4 py-3 text-sm text-slate-100 outline-none focus:border-cyan-300"
              type="text"
              value={loginData.identifier}
              onChange={(event) => onLoginChange('identifier', event.target.value)}
              placeholder="you@example.com"
            />
          </label>
          <label className="grid gap-2 text-sm font-semibold text-slate-200">
            Password
            <input
              className="w-full rounded-xl border border-slate-800 bg-slate-950 px-4 py-3 text-sm text-slate-100 outline-none focus:border-cyan-300"
              type="password"
              value={loginData.password}
              onChange={(event) => onLoginChange('password', event.target.value)}
              placeholder="********"
            />
          </label>
          <button
            className="w-full rounded-xl bg-cyan-400 py-3 text-base font-semibold text-slate-900 shadow-[0_12px_22px_rgba(34,211,238,0.35)] transition hover:-translate-y-1"
            type="submit"
          >
            Login
          </button>
        </form>
      ) : (
        <form className="grid gap-4" onSubmit={onSignupSubmit}>
          <label className="grid gap-2 text-sm font-semibold text-slate-200">
            Name
            <input
              className="w-full rounded-xl border border-slate-800 bg-slate-950 px-4 py-3 text-sm text-slate-100 outline-none focus:border-cyan-300"
              type="text"
              value={signupData.name}
              onChange={(event) => onSignupChange('name', event.target.value)}
              placeholder="Jane Doe"
            />
          </label>
          <label className="grid gap-2 text-sm font-semibold text-slate-200">
            Email
            <input
              className="w-full rounded-xl border border-slate-800 bg-slate-950 px-4 py-3 text-sm text-slate-100 outline-none focus:border-cyan-300"
              type="email"
              value={signupData.email}
              onChange={(event) => onSignupChange('email', event.target.value)}
              placeholder="jane@example.com"
            />
          </label>
          <label className="grid gap-2 text-sm font-semibold text-slate-200">
            Password
            <input
              className="w-full rounded-xl border border-slate-800 bg-slate-950 px-4 py-3 text-sm text-slate-100 outline-none focus:border-cyan-300"
              type="password"
              value={signupData.password}
              onChange={(event) => onSignupChange('password', event.target.value)}
              placeholder="Create password"
            />
          </label>
          <label className="grid gap-2 text-sm font-semibold text-slate-200">
            Confirm Password
            <input
              className="w-full rounded-xl border border-slate-800 bg-slate-950 px-4 py-3 text-sm text-slate-100 outline-none focus:border-cyan-300"
              type="password"
              value={signupData.confirmPassword}
              onChange={(event) => onSignupChange('confirmPassword', event.target.value)}
              placeholder="Repeat password"
            />
          </label>
          <button
            className="w-full rounded-xl bg-cyan-400 py-3 text-base font-semibold text-slate-900 shadow-[0_12px_22px_rgba(34,211,238,0.35)] transition hover:-translate-y-1"
            type="submit"
          >
            Sign Up
          </button>
        </form>
      )}

      {authMessage && (
        <p className="rounded-xl border border-rose-500/40 bg-rose-500/10 px-4 py-3 text-sm font-semibold text-rose-200">
          {authMessage}
        </p>
      )}
    </div>
  )
}

export default AuthPanel
