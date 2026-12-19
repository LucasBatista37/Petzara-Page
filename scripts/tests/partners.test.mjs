// Programa de Parceiros (/parceiros): comissão igual à do contrato (Anexo I) e textos sem promessa indevida.
import { test } from 'node:test'
import assert from 'node:assert/strict'

const { siteFee, commissionFor, COMMISSION_RATE } = await import('../../src/lib/partnerCommission.js')
const program = await import('../../src/data/partnersProgram.js')

test('comissão de 20% sobre o valor líquido, como no contrato', () => {
    assert.equal(COMMISSION_RATE, 0.2)
    assert.equal(siteFee(49.9), 2.73)
    assert.equal(commissionFor(49.9), 9.43)
    assert.equal(siteFee(499), 23.79)
    assert.equal(commissionFor(499), 95.04)
})

test('exemplos de ganho do plano mensal e do anual', () => {
    const rows = program.earningsExamples.map((r) => [r.label, r.month, r.year].join(' | ').replace(/\u00a0/g, ' '))
    assert.deepEqual(rows, [
        '1 pet shop | R$ 9,43 | R$ 113,16',
        '5 pet shops | R$ 47,15 | R$ 565,80',
        '10 pet shops | R$ 94,30 | R$ 1.131,60',
        '20 pet shops | R$ 188,60 | R$ 2.263,20',
    ])
    assert.equal(program.annualExample.replace(/\u00a0/g, ' '), 'R$ 95,04')
    assert.equal(program.priceLine.replace(/\u00a0/g, ' '), 'R$ 49,90 por mês ou R$ 499 por ano')
})

test('textos seguem o contrato: público do link, prazos e o que não gera comissão', () => {
    const all = JSON.stringify(program)
    assert.doesNotMatch(all, /agenda pelo link|agendar pelo link/i, 'o link mostra horários livres; não agenda sozinho')
    for (const must of ['30 dias', '60 dias', '120 dias', '7 dias', 'R$ 50', 'dia 15', 'MEI']) {
        assert.ok(all.toLowerCase().includes(must.toLowerCase()), `falta: ${must}`)
    }
    assert.match(program.PARTNER_WHATSAPP_TEXT, /parceiro/)
    assert.equal(program.PARTNER_EMAIL, 'suporte@petzara.app')
})
