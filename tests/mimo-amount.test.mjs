import test from 'node:test'
import assert from 'node:assert/strict'
import { mimoAmountError, parseMimoAmount, mimoCheckoutError } from '../utils/mimo-amount.mjs'

test('mimo accepts R$ 30 through R$ 5.000 only', () => {
  for (const value of [NaN, 0, 1, 29.99, 29.999]) assert.match(mimoAmountError(value), /30,00/)
  for (const value of [30, 30.01, 5000]) assert.equal(mimoAmountError(value), '')
  assert.match(mimoAmountError(5000.01), /5.000,00/)
})

test('mimo parses currency without changing the intended amount', () => {
  for (const value of ['30', '30,00', '30.00']) assert.equal(parseMimoAmount(value), 30)
  assert.equal(parseMimoAmount('R$ 1.234,56'), 1234.56)
})

test('mimo rejects ambiguous, malformed and negative amounts', () => {
  for (const value of ['3e2', '30.123', '30,000', '30.2,55', 'abc', '-30', '-30,00']) {
    assert.equal(parseMimoAmount(value), 0, value)
  }
})

test('mimo checkout gives safe Portuguese feedback for rate limits, outages and network errors', () => {
  const message = 'PRIVATE_DETAIL https://checkout.invalid/path'
  for (const [error, expected] of [
    [{ statusCode: 429, message }, /tentativas|aguarde|segundos|minutos/i],
    [{ response: { status: 503 }, message }, /indisponível|instabilidade/i],
    [{ status: 504, message }, /demorou|tempo/i],
    [new TypeError(message), /conexão|internet|rede/i]
  ]) {
    const feedback = mimoCheckoutError(error)
    assert.match(feedback, expected)
    assert.doesNotMatch(feedback, /PRIVATE_DETAIL|https?:|checkout\.invalid/i)
  }
})
