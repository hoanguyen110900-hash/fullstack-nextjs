import type { ComponentPropsWithoutRef } from 'react'

type FormCardProps = Omit<ComponentPropsWithoutRef<'form'>, 'className'>
type SubmitButtonProps = Omit<ComponentPropsWithoutRef<'button'>, 'className' | 'type'>

export function FormCard(props: FormCardProps) {
  return <form className='card mt-4 grid gap-4' {...props} />
}

export function FormError({ message }: { message: string }) {
  if (!message) return null
  return <p className='text-error' role='alert'>{message}</p>
}

export function SubmitButton(props: SubmitButtonProps) {
  return <button className='button justify-self-start' type='submit' {...props} />
}
