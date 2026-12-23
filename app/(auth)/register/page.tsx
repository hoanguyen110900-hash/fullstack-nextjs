'use client'

import { FormCard, FormError, SubmitButton } from '@/app/components/Form'
import { registerUser } from '@/app/actions/users'
import { useActionState, useState } from 'react'

export default function RegisterPage() {
  const [state, formAction, pending] = useActionState(registerUser, {
    error: '',
    field: '',
  })
  const [username, setUsername] = useState('')
  const [name, setName] = useState('')
  const [password, setPassword] = useState('')
  const [passwordConfirm, setPasswordConfirm] = useState('')

  return (
    <main className='max-w-[50rem]'>
      <h1>Register</h1>
      <FormCard action={formAction} noValidate>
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
        <label>
          Name
          <input name='name' value={name} onChange={event => setName(event.target.value)} />
        </label>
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
        <FormError field={state.field} message={state.error} />
        <SubmitButton data-testid='register-button' disabled={pending}>
          {pending ? 'Registering…' : 'Register'}
        </SubmitButton>
      </FormCard>
    </main>
  )
}
