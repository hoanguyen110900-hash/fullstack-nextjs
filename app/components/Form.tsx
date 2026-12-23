import type { ComponentPropsWithoutRef } from 'react'

type FormCardProps = Omit<ComponentPropsWithoutRef<'form'>, 'className'>
type SubmitButtonProps = Omit<ComponentPropsWithoutRef<'button'>, 'className' | 'type'>

export function FormCard(props: FormCardProps) {
  return <form className='card mt-4 grid gap-4' {...props} />
}

export function FormError({ message, field }: { message: string; field?: string }) {
  if (!message) return null
  return (
    <p className='text-error' role='alert' data-testid={field ? `${field}-error` : 'error-message'}>
      {message}
    </p>
  )
}

export function SubmitButton(props: SubmitButtonProps) {
  return <button className='button justify-self-start' type='submit' {...props} />
}
