import React from 'react'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'
import PhoneAuth from './PhoneAuth'

const mockNavigate = jest.fn()
const mockSetIsAuthenticated = jest.fn()

jest.mock('react-router-dom', () => ({ 
  ...jest.requireActual('react-router-dom'), 
  useNavigate: () => mockNavigate, 
}))

describe('PhoneAuth Login Verification', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  test('renders phone number input and login button', () => {
    render(
      <BrowserRouter>
        <PhoneAuth setIsAuthenticated={mockSetIsAuthenticated} />
      </BrowserRouter>
    )

    expect(screen.getByLabelText(/phone number/i)).toBeInTheDocument() 
    expect(screen.getByPlaceholderText(/enter your phone number/i)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /log in/i })).toBeInTheDocument()
  })

  test('accepts valid phone number +254712345678 and authenticates user', async () => {
    render(
      <BrowserRouter>
        <PhoneAuth setIsAuthenticated={mockSetIsAuthenticated} />
      </BrowserRouter>
    )

    const phoneInput = screen.getByPlaceholderText(/enter your phone number/i)
    const loginButton = screen.getByRole('button', { name: /log in/i })

    fireEvent.change(phoneInput, { target: { value: '+254712345678' } })
    
    fireEvent.click(loginButton)

    await waitFor(() => {
      expect(mockSetIsAuthenticated).toHaveBeenCalledWith(true)
      expect(mockNavigate).toHaveBeenCalledWith('/home')
      expect(screen.queryByText(/invalid phone number/i)).not.toBeInTheDocument()
    })
  })

  test('rejects invalid phone number and shows error message', async () => {
    render(
      <BrowserRouter>
        <PhoneAuth setIsAuthenticated={mockSetIsAuthenticated} />
      </BrowserRouter>
    )

    const phoneInput = screen.getByPlaceholderText(/enter your phone number/i)
    const loginButton = screen.getByRole('button', { name: /log in/i })

    fireEvent.change(phoneInput, { target: { value: '+1234567890' } })
    
    fireEvent.click(loginButton)

    await waitFor(() => {
      expect(screen.getByText(/invalid phone number/i)).toBeInTheDocument()
      expect(mockSetIsAuthenticated).not.toHaveBeenCalled()
      expect(mockNavigate).not.toHaveBeenCalled()
    })
  })

  test('rejects empty phone number', async () => {
    render(
      <BrowserRouter>
        <PhoneAuth setIsAuthenticated={mockSetIsAuthenticated} />
      </BrowserRouter>
    )

    const loginButton = screen.getByRole('button', { name: /log in/i })

    fireEvent.click(loginButton)

    expect(mockSetIsAuthenticated).not.toHaveBeenCalled()
    expect(mockNavigate).not.toHaveBeenCalled()
  })

  test('clears error message when valid phone number is entered after invalid attempt', async () => {
    render(
      <BrowserRouter>
        <PhoneAuth setIsAuthenticated={mockSetIsAuthenticated} />
      </BrowserRouter>
    )

    const phoneInput = screen.getByPlaceholderText(/enter your phone number/i)
    const loginButton = screen.getByRole('button', { name: /log in/i })

    fireEvent.change(phoneInput, { target: { value: '+1234567890' } })
    fireEvent.click(loginButton)

    await waitFor(() => {
      expect(screen.getByText(/invalid phone number/i)).toBeInTheDocument()
    })

    fireEvent.change(phoneInput, { target: { value: '+254712345678' } })
    fireEvent.click(loginButton)

    await waitFor(() => {
      expect(screen.queryByText(/invalid phone number/i)).not.toBeInTheDocument()
      expect(mockSetIsAuthenticated).toHaveBeenCalledWith(true)
      expect(mockNavigate).toHaveBeenCalledWith('/home')
    })
  })
})
