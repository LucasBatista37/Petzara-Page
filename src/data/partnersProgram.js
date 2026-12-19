/**
 * Programa de Parceiros (página /parceiros) — só pt-BR: o programa vale só no Brasil (comissão em reais,
 * contrato pela lei brasileira). Os textos seguem o contrato "Parceiro Indicador", versão 1 de 18/12/2026.
 * Mudou a regra no contrato? Mude aqui também.
 *
 * Exemplos de ganho: calculados do preço do site (config/pricingByLocale.js), como no Anexo I do contrato:
 * preço − taxa do Stripe (3,99% + R$ 0,39 por cartão nacional + 0,7% do Stripe Billing) = valor líquido;
 * comissão = 20% do valor líquido. Com R$ 49,90: taxa R$ 2,73, líquido R$ 47,17, comissão R$ 9,43.
 * Com R$ 499,00: taxa R$ 23,79, líquido R$ 475,21, comissão R$ 95,04.
 */
import { PRICING_BY_LOCALE, formatMoney, formatPrice } from '../config/pricingByLocale.js'
import { commissionFor, round2 } from '../lib/partnerCommission.js'

const brl = (x) => formatMoney(x, 'BRL', 'pt-BR')

const PRICES = PRICING_BY_LOCALE['pt-BR']
const MONTHLY_COMMISSION = commissionFor(PRICES.monthly)
const ANNUAL_COMMISSION = commissionFor(PRICES.annual)

/** "R$ 49,90 por mês ou R$ 499 por ano" — o mesmo preço dos cards da home. */
export const priceLine = `${formatPrice(PRICES.monthly, 'BRL', 'pt-BR')} por mês ou ${formatPrice(PRICES.annual, 'BRL', 'pt-BR')} por ano`

/** Mensagem pronta do botão "Quero ser parceiro" (WhatsApp do Petzara). */
export const PARTNER_WHATSAPP_TEXT = 'Olá! Quero ser parceiro indicador do Petzara.'

export const PARTNER_EMAIL = 'suporte@petzara.app'

export const partnerStats = [
    { value: '20%', label: 'do valor líquido de cada pagamento: o que o pet shop pagou, menos a taxa de quem cobrou' },
    { value: '12 meses', label: 'de comissão por pet shop, contados do primeiro pagamento confirmado' },
    { value: 'Dia 15', label: 'pagamento por Pix ou transferência, com extrato todo mês' },
    { value: 'Sem custo', label: 'para participar: sem taxa, sem meta e sem exclusividade' },
]

export const partnerAudience = [
    'Representantes e vendedores que visitam pet shops',
    'Consultores e prestadores de serviço do setor pet',
    'Profissionais de banho e tosa',
    'Quem produz conteúdo para donos de pet shop',
]

export const productFeatures = [
    'Agendamentos ilimitados',
    'Clientes e pets',
    'Equipe e permissões',
    'Dashboard financeiro',
    'Página pública de horários',
]

export const partnerSteps = [
    { title: 'Inscreva-se', text: 'Fale com a gente pelo WhatsApp. Depois da aprovação, você recebe o contrato e o treinamento inicial, sem custo.' },
    { title: 'Receba seu link', text: 'Você ganha um link exclusivo, um QR Code e o seu código de parceiro (ex.: PZ-0001).' },
    { title: 'Indique', text: 'O pet shop cria a conta pelo seu link. Se criar pelo app, informa o seu código em até 7 dias.' },
    { title: 'Receba todo mês', text: 'Fechamento no fim do mês e pagamento até o dia 15 do mês seguinte.' },
]

/** Plano mensal pago no site: comissão por mês e em 12 meses, por número de pet shops indicados pagando. */
export const earningsExamples = [1, 5, 10, 20].map((n) => ({
    label: `${n} ${n === 1 ? 'pet shop' : 'pet shops'}`,
    month: brl(round2(MONTHLY_COMMISSION * n)),
    year: brl(round2(MONTHLY_COMMISSION * n * 12)),
}))

/** Plano anual: a comissão é sobre o primeiro pagamento anual (uma vez por pet shop). */
export const annualExample = brl(ANNUAL_COMMISSION)

export const commissionRules = [
    'Teste grátis, cortesia e cadastro sem pagamento não geram comissão.',
    'Cada pagamento é confirmado depois de 30 dias sem reembolso ou estorno.',
    'O pet shop cria a conta em até 60 dias e faz o primeiro pagamento em até 120 dias depois da indicação.',
    'Se dois parceiros indicarem o mesmo pet shop, vale o primeiro registro.',
    'No plano anual, a comissão é sobre o primeiro pagamento anual.',
    'Saldo abaixo de R$ 50 fica para o mês seguinte; a cada 3 meses, é pago de qualquer valor.',
]

export const partnerAgreements = [
    'Sem meta, sem horário e sem exclusividade: você trabalha do seu jeito.',
    'Use os materiais oficiais e avise que é parceiro e recebe comissão.',
    'Não prometa descontos ou condições e não receba pagamentos: isso é com o Petzara.',
    'Não envie listas de contatos: o próprio pet shop passa os dados dele.',
    'Se você representa outras empresas, confira se o seu contrato permite participar.',
]

export const partnerFaq = [
    {
        question: 'Preciso pagar alguma coisa para participar?',
        answer: 'Não. Não há taxa de adesão, mensalidade, compra mínima ou estoque.',
    },
    {
        question: 'Preciso vender ou negociar com o pet shop?',
        answer: 'Não. Você apresenta o Petzara e passa o seu link. A demonstração, a venda, a cobrança, a implantação e o suporte ficam com o Petzara.',
    },
    {
        question: 'Quem pode ser parceiro?',
        answer: 'Pessoa física maior de 18 anos ou empresa, inclusive MEI, depois da aprovação do Petzara.',
    },
    {
        question: 'Como e quando eu recebo?',
        answer: 'Por Pix ou transferência para uma conta no seu nome, até o dia 15 do mês seguinte ao fechamento, com extrato de cada pet shop. Empresas emitem nota fiscal; pessoa física recebe com recibo.',
    },
    {
        question: 'E se o pet shop cancelar ou pedir reembolso?',
        answer: 'Sem pagamento, não há comissão. Por isso cada pagamento só conta depois de 30 dias sem reembolso ou estorno.',
    },
    {
        question: 'Tenho exclusividade em uma cidade ou região?',
        answer: 'Não. Não há zona nem carteira reservada: vale quem fez o primeiro registro de cada pet shop.',
    },
    {
        question: 'Posso indicar o meu próprio pet shop?',
        answer: 'Não. Estabelecimentos do próprio parceiro ou de sócios dele não geram comissão.',
    },
]
