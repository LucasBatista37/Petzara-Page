/**
 * Comissão do Programa de Parceiros (contrato "Parceiro Indicador", Anexo I): 20% do valor líquido
 * de cada pagamento. Valor líquido = preço − descontos − taxa de quem cobrou (aqui, o Stripe do site:
 * 3,99% + R$ 0,39 por cartão nacional, mais 0,7% do Stripe Billing). Impostos não são descontados.
 * Arredondamento ao centavo. Com R$ 49,90 → taxa R$ 2,73, líquido R$ 47,17, comissão R$ 9,43;
 * com R$ 499,00 → taxa R$ 23,79, líquido R$ 475,21, comissão R$ 95,04.
 */
export const COMMISSION_RATE = 0.2
export const STRIPE_FEE = { percent: 0.0399, fixed: 0.39, billing: 0.007 }

export const round2 = (x) => Math.round((x + Number.EPSILON) * 100) / 100

/** Taxa do Stripe de um pagamento com cartão nacional pelo site. */
export function siteFee(price) {
    return round2(price * STRIPE_FEE.percent + STRIPE_FEE.fixed + price * STRIPE_FEE.billing)
}

/** Comissão de um pagamento feito pelo site. */
export function commissionFor(price) {
    return round2((price - siteFee(price)) * COMMISSION_RATE)
}
