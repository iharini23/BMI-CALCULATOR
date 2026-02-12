import { useState } from 'react'
import BmiPanel from './components/BmiPanel.jsx'
import ResultPanel from './components/ResultPanel.jsx'
import HomeCard from './components/HomeCard.jsx'
import AuthPanel from './components/AuthPanel.jsx'
import { computeBmi, getBmiMessage } from './utils/bmi.js'

function App() {
  const [height, setHeight] = useState(165)
  const [weight, setWeight] = useState(55)
  const [age, setAge] = useState(22)
  const [bmiResult, setBmiResult] = useState(null)
  const [bmiType, setBmiType] = useState('')
  const [bmiMessage, setBmiMessage] = useState('')
  const [gender, setGender] = useState('female')

  const [view, setView] = useState('home')
  const [activeAuth, setActiveAuth] = useState('login')
  const [authMessage, setAuthMessage] = useState('')
  const [loginData, setLoginData] = useState({
    identifier: '',
    password: '',
  })
  const [signupData, setSignupData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  })

  const handleBmiCalc = () => {
    if (!height || !weight) {
      setBmiMessage('Please enter both height and weight.')
      setBmiResult(null)
      setBmiType('')
      return
    }

    const { message, value, type } = computeBmi(height, weight)
    setBmiResult(value)
    setBmiType(type)
    setBmiMessage(message)
    if (!message) {
      setView('result')
    }
  }

  const goHome = () => {
    setView('home')
    setBmiMessage('')
    setAuthMessage('')
  }

  const goInput = () => {
    setView('input')
    setBmiMessage('')
  }

  const handleLoginSubmit = (event) => {
    event.preventDefault()
    if (!loginData.identifier || !loginData.password) {
      setAuthMessage('Please fill in email/username and password.')
      return
    }

    setView('home')
    setLoginData({ identifier: '', password: '' })
    setAuthMessage('')
  }

  const handleSignupSubmit = (event) => {
    event.preventDefault()
    const { name, email, password, confirmPassword } = signupData

    if (!name || !email || !password || !confirmPassword) {
      setAuthMessage('Please complete all sign-up fields.')
      return
    }

    if (password !== confirmPassword) {
      setAuthMessage('Passwords do not match.')
      return
    }

    setView('home')
    setSignupData({ name: '', email: '', password: '', confirmPassword: '' })
    setAuthMessage('')
  }

  const handleLoginChange = (field, value) => {
    setLoginData((prev) => ({ ...prev, [field]: value }))
  }

  const handleSignupChange = (field, value) => {
    setSignupData((prev) => ({ ...prev, [field]: value }))
  }

  return (
    <div className="min-h-screen w-full bg-slate-950 px-6 py-10 text-slate-100">
      <div className="mx-auto w-full max-w-md">
        {view === 'home' && (
          <HomeCard
            gender={gender}
            onSelectGender={setGender}
            onContinue={() => setView('input')}
            onLogin={() => {
              setActiveAuth('login')
              setView('auth')
            }}
          />
        )}

        {view === 'input' && (
          <BmiPanel
            height={height}
            weight={weight}
            age={age}
            bmiResult={bmiResult}
            bmiType={bmiType}
            bmiMessage={bmiMessage}
            onHeightChange={(value) => {
              setHeight(Number(value))
              setBmiMessage('')
            }}
            onWeightChange={(value) => {
              setWeight(Number(value))
              setBmiMessage('')
            }}
            onAgeChange={(value) => {
              setAge(value)
            }}
            onCalculate={handleBmiCalc}
            onBack={goHome}
            getBmiMessage={getBmiMessage}
          />
        )}

        {view === 'result' && (
          <ResultPanel
            bmiResult={bmiResult}
            bmiType={bmiType}
            onBack={goInput}
            getBmiMessage={getBmiMessage}
          />
        )}

        {view === 'auth' && (
          <AuthPanel
            activeAuth={activeAuth}
            authMessage={authMessage}
            loginData={loginData}
            signupData={signupData}
            onBack={goHome}
            onToggleAuth={setActiveAuth}
            onLoginChange={handleLoginChange}
            onSignupChange={handleSignupChange}
            onLoginSubmit={handleLoginSubmit}
            onSignupSubmit={handleSignupSubmit}
          />
        )}
      </div>
    </div>
  )
}

export default App
