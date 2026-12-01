import { useId, useState } from 'react'
import type { InputHTMLAttributes } from 'react'
import { Eye, EyeOff, AlertCircle } from 'lucide-react'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
  helperText?: string
  error?: string
  containerClassName?: string
}

export function Input({
  label,
  helperText,
  error,
  type = 'text',
  id,
  required,
  disabled,
  className = '',
  containerClassName = '',
  ...props
}: InputProps) {
  const [showPassword, setShowPassword] = useState(false)

  const isPassword = type === 'password'
  const inputType = isPassword ? (showPassword ? 'text' : 'password') : type

  const generatedId = useId()
  const inputId = id ?? generatedId

  return (
    <div className={`w-full space-y-1.5 ${containerClassName}`}>
      {label && (
        <label
          htmlFor={inputId}
          className='block text-sm font-medium text-text-primary'
        >
          {label}

          {required && (
            <span className='ml-1 text-error' aria-hidden='true'>
              *
            </span>
          )}
        </label>
      )}

      <div className='relative'>
        <input
          {...props}
          id={inputId}
          type={inputType}
          required={required}
          disabled={disabled}
          aria-invalid={error ? true : undefined}
          aria-describedby={
            error
              ? `${inputId}-error`
              : helperText
                ? `${inputId}-helper`
                : undefined
          }
          className={`
            h-11 w-full rounded-control border bg-white px-3.5
            text-sm text-text-primary placeholder:text-slate-400
            outline-none transition-all
            focus:border-brand focus:ring-2 focus:ring-brand/10
            disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-400
            ${
              error
                ? 'border-error focus:border-error focus:ring-error/10'
                : 'border-border'
            }
            ${isPassword ? 'pr-11' : ''}
            ${className}
          `}
        />

        {isPassword && (
          <button
            type='button'
            onClick={() => setShowPassword(prev => !prev)}
            disabled={disabled}
            aria-label={showPassword ? 'Hide password' : 'Show password'}
            className='absolute right-3 top-1/2 -translate-y-1/2
              text-slate-500 transition-colors hover:text-brand
              disabled:cursor-not-allowed'
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        )}
      </div>

      {error ? (
        <p
          id={`${inputId}-error`}
          className='flex items-center gap-1 text-xs text-error'
        >
          <AlertCircle size={14} />
          {error}
        </p>
      ) : helperText ? (
        <p id={`${inputId}-helper`} className='text-xs text-text-secondary'>
          {helperText}
        </p>
      ) : null}
    </div>
  )
}
