import { describe, it, expect } from 'vitest'

// Funciones a probar
const sumar = (a, b) => a + b
const restar = (a, b) => a - b
const multiplicar = (a, b) => a * b
const dividir = (a, b) => {
  if (b === 0) return 'Error: ÷0'
  return a / b
}

describe('Pruebas Unitarias - Calculadora Gitflow', () => {
  it('suma 2 + 3 = 5', () => {
    expect(sumar(2, 3)).toBe(5)
  })

  it('resta 10 - 4 = 6', () => {
    expect(restar(10, 4)).toBe(6)
  })

  it('multiplica 3 × 4 = 12', () => {
    expect(multiplicar(3, 4)).toBe(12)
  })

  it('divide 10 ÷ 2 = 5', () => {
    expect(dividir(10, 2)).toBe(5)
  })

  it('división por cero retorna error', () => {
    expect(dividir(5, 0)).toBe('Error: ÷0')
  })
})