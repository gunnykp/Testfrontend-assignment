import { act, cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import App from './App'

describe('Fresh Sort', () => {
  beforeEach(() => vi.useFakeTimers())
  afterEach(() => {
    cleanup()
    vi.useRealTimers()
  })

  it('moves an item into its type column and returns it after five seconds', () => {
    render(<App />)

    fireEvent.click(screen.getByRole('button', { name: 'Move to Fruit: Apple' }))
    expect(screen.getByRole('button', { name: 'Return: Apple' })).toBeInTheDocument()

    act(() => vi.advanceTimersByTime(5_000))
    expect(screen.getByRole('button', { name: 'Move to Fruit: Apple' })).toBeInTheDocument()
  })

  it('returns an item immediately when clicked in a type column', () => {
    render(<App />)

    fireEvent.click(screen.getByRole('button', { name: 'Move to Vegetable: Carrot' }))
    fireEvent.click(screen.getByRole('button', { name: 'Return: Carrot' }))

    expect(screen.getByRole('button', { name: 'Move to Vegetable: Carrot' })).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Return: Carrot' })).not.toBeInTheDocument()
  })
})
