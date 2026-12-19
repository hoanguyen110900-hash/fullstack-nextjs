'use client'

import { registerUser } from '@/app/actions/users'
import { useActionState, useState } from 'react'

export default function RegisterPage() {
  const [state, formAction, pending] = useActionState(registerUser, {
    error: '',
  })
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [passwordConfirm, setPasswordConfirm] = useState('')

  return (
    <main className='form-page'>
      <h1>Register</h1>
      <form className='form-card' action={formAction} noValidate>
        <div>
          <label>
            Username
            <input
              name='username'
              required
              minLength={4}
              value={username}
              onChange={(event) => setUsername(event.target.value)}
            />
          </label>
        </div>
        <div>
          <label>
            Password
            <input
              type='password'
              name='password'
              required
              minLength={4}
              value={password}
              onChange={(event) => setPassword(event.target.value)}
            />
          </label>
        </div>
        <div>
          <label>
            Confirm Password
            <input
              type='password'
              name='passwordConfirm'
              required
              minLength={4}
              value={passwordConfirm}
              onChange={(event) => setPasswordConfirm(event.target.value)}
            />
          </label>
        </div>
        {state.error && <p className='form-error' role='alert'>{state.error}</p>}
        <button type='submit' disabled={pending}>
          {pending ? 'Registering…' : 'Register'}
        </button>
      </form>
    </main>
  )
}
