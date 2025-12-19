import { render, screen, fireEvent } from '@testing-library/react'
import App from './App'

describe('Inserção de comentários', () => {
  test('Deve inserir dois comentários na lista', () => {
    render(<App />)

    const input = screen.getByTestId('input-comentario')
    const botao = screen.getByTestId('botao-comentar')

    fireEvent.change(input, {
      target: { value: 'Primeiro comentário' }
    })
    fireEvent.click(botao)

    fireEvent.change(input, {
      target: { value: 'Segundo comentário' }
    })
    fireEvent.click(botao)

    expect(screen.getByText('Primeiro comentário')).toBeInTheDocument()
    expect(screen.getByText('Segundo comentário')).toBeInTheDocument()
  })
})
