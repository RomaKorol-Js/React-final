import { useForm } from 'react-hook-form'

import { zodResolver } from '@hookform/resolvers/zod'
import {
  registerSchema,
  type RegisterFormFields,
} from '../schemas/LoginSchemas'
import { useAuth } from '../hooks/useAuth'

interface RegisterFormProps {
  onRegistered?: () => void
}

export function RegisterForm({ onRegistered }: RegisterFormProps) {
  const { register: registerUser, error, isLoading } = useAuth()
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormFields>({
    resolver: zodResolver(registerSchema),
  })

  const onSubmit = async (data: RegisterFormFields) => {
    try {
      await registerUser(data)
      onRegistered?.()
    } catch {
      //
    }
  }

  return (
    <section>
      <form className="form" onSubmit={handleSubmit(onSubmit)} noValidate>
        <div className="field">
          <label htmlFor="register-name">Name</label>
          <input
            id="register-name"
            type="text"
            {...register('name')}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'nameError' : undefined}
          />
          {errors.name && (
            <p id="nameError" className="error" role="alert">
              {errors.name.message}
            </p>
          )}
        </div>

        <div className="field">
          <label htmlFor="register-email">Email</label>
          <input
            id="register-email"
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
          <label htmlFor="register-password">Password</label>
          <input
            id="register-password"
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
          {isLoading ? 'Registering...' : 'Register'}
        </button>
      </form>
    </section>
  )
}
