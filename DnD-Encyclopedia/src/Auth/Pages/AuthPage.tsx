import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { useNavigate } from 'react-router'
import { LoginForm } from '../components/LoginForm'
import type { AppDispatch } from '../../Shared/store/store'
import { setUserError } from '../../Shared/redux/user/userSlicer'
import { RegisterForm } from '../components/RegisterForm'
import '../../Shared/styles/auth.css'
type AuthMode = 'login' | 'register'

export default function AuthPage() {
  const [mode, setMode] = useState<AuthMode>('login')
  const dispatch = useDispatch<AppDispatch>()
  const navigate = useNavigate()

  const switchMode = (nextMode: AuthMode) => {
    dispatch(setUserError(null))
    setMode(nextMode)
  }

  return (
    <div className="authWrapper">
      <h1 className="formName">{mode === 'login' ? 'Login' : 'Register'}</h1>
      <div className="tabs" role="tablist">
        <button
          type="button"
          role="tab"
          aria-selected={mode === 'login'}
          disabled={mode === 'login'}
          className={`tab ${mode === 'login' ? 'tabActive' : 'tabIsNotActive'}`}
          onClick={() => switchMode('login')}
        >
          Login
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={mode === 'register'}
          disabled={mode === 'register'}
          className={`tab ${mode === 'register' ? 'tabActive' : 'tabIsNotActive'}`}
          onClick={() => switchMode('register')}
        >
          Register
        </button>
      </div>

      {mode === 'login' ? (
        <LoginForm key="login" onSuccess={() => navigate('/')} />
      ) : (
        <RegisterForm key="register" onRegistered={() => switchMode('login')} />
      )}
    </div>
  )
}
