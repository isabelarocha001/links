export const MIMO_MINIMUM = 30
export const MIMO_MINIMUM_LABEL = 'R$ ' + MIMO_MINIMUM.toFixed(2).replace('.', ',')

export function parseMimoAmount(raw) {
  const text = String(raw ?? '').trim().replace(/^R\$\s*/i, '')
  if (/^\d{1,3}(?:\.\d{3})+,\d{1,2}$/.test(text)) return Number(text.replaceAll('.', '').replace(',', '.'))
  return /^\d+(?:[.,]\d{1,2})?$/.test(text) ? Number(text.replace(',', '.')) : 0
}

export function mimoCheckoutError(error) {
  const status = error?.response?.status ?? error?.statusCode ?? error?.status
  if (status === 429) return 'Muitas tentativas. Aguarde um pouco e tente novamente.'
  if (status === 408 || status === 504 || [error?.name, error?.cause?.name].some(n => n === 'TimeoutError' || n === 'AbortError'))
    return 'O Pix demorou para responder. Confira se já recebeu o código antes de tentar de novo.'
  if (status >= 500) return 'Pix indisponível no momento. Tente mais tarde.'
  if (!status && (error instanceof TypeError || error?.cause instanceof TypeError))
    return 'Falha na conexão. Confira sua internet e tente novamente.'
  return 'Não foi possível gerar o Pix. Tente novamente.'
}

export function mimoAmountError(amount) {
  if (!Number.isFinite(amount) || amount < MIMO_MINIMUM) return 'Valor mínimo de ' + MIMO_MINIMUM_LABEL
  if (amount > 5000) return 'Valor máximo R$ 5.000,00'
  return ''
}
