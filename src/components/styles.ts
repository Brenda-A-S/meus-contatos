import styled from 'styled-components'

type ButtonVariant = 'add' | 'edit' | 'danger'

export const Container = styled.div`
  max-width: 600px;
  margin: 40px auto;
  font-family: Arial, sans-serif;
`

export const Input = styled.input`
  padding: 8px;
  margin-bottom: 8px;
  width: 100%;
  border: 1px solid #333;
  border-radius: 5px;
  `

export const Button = styled.button<{ variant?: ButtonVariant }>`
  padding: 8px 12px;
  margin-right: 8px;
  border: none;
  border-radius: 4px;
  color: #fff;
  cursor: pointer;
  font-weight: 600;

  ${({ variant }) =>
    variant === 'add' &&
    `
      background-color: #2ecc71;
    `}

  ${({ variant }) =>
    variant === 'edit' &&
    `
      background-color: #3498db;
    `}

  ${({ variant }) =>
    variant === 'danger' &&
    `
      background-color: #e74c3c;
    `}

  &:hover {
    opacity: 0.9;
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`