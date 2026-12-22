import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useAuth } from '../hooks/useAuth'
import { loginSchema, type LoginFormFields } from '../schemas/LoginSchemas'
interface LoginFormProps {
  onSuccess?: () => void
}

export function LoginForm({ onSuccess }: LoginFormProps) {
  const { login, error, isLoading } = useAuth()
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormFields>({
    resolver: zodResolver(loginSchema),
  })

  const onSubmit = async (data: LoginFormFields) => {
    try {
      await login(data)
      onSuccess?.()
    } catch {
      //
    }
  }

  return (
    <section>
      <form className="form" onSubmit={handleSubmit(onSubmit)} noValidate>
        <div className="field">
          <label htmlFor="login-email">Email</label>
          <input
            id="login-email"
            type="email"
            {...register('email')}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'emailError' : undefined}
          />
          {errors.email && (
            <p id="emailError" className="error" role="alert">
              {errors.email.message}
            </p>
          )}
        </div>

        <div className="field">
          <label htmlFor="login-password">Password</label>
          <input
            id="login-password"
            type="password"
            {...register('password')}
            aria-invalid={Boolean(errors.password)}
            aria-describedby={errors.password ? 'passwordError' : undefined}
          />
          {errors.password && (
            <p id="passwordError" className="error" role="alert">
              {errors.password.message}
            </p>
          )}
        </div>

        {error && (
          <p className="error" role="alert">
            {error}
          </p>
        )}

        <button className="submitBtn" type="submit" disabled={isLoading}>
          {isLoading ? 'Entering...' : 'Login'}
        </button>
      </form>
    </section>
  )
}
