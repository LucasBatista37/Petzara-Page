import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Check, ChevronDown, Mail, MessageCircle } from 'lucide-react'
import { fadeUp } from '../animations/variants'
import { WHATSAPP_NUMBER } from '../lib/links'
import { usePageHead } from '../i18n/usePageHead'
import {
    PARTNER_WHATSAPP_TEXT, PARTNER_EMAIL, priceLine, partnerStats, partnerAudience, productFeatures,
    partnerSteps, earningsExamples, annualExample, commissionRules, partnerAgreements, partnerFaq,
} from '../data/partnersProgram'

// Página só em pt-BR (como o blog): o Programa de Parceiros vale só no Brasil.
// O botão "Quero ser parceiro" abre o WhatsApp do Petzara com uma mensagem pronta. data-event="click_partner":
// o clique vai para o GA4 com nome próprio e NÃO vira conversão do Google Ads nem "Contact" no Pixel
// (essas conversões medem dono de pet shop, não parceiro). Ver lib/analytics.js → installClickTracking.
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(PARTNER_WHATSAPP_TEXT)}`

function Logo() {
    return (
        <Link to="/" className="flex items-center gap-2 shrink-0 group" aria-label="Petzara — página inicial">
            <svg width="32" height="32" viewBox="0 0 512 512" fill="none" xmlns="http://www.w3.org/2000/svg" className="group-hover:scale-105 transition-transform" aria-hidden="true">
                <path d="M256 260C200 260 140 290 140 360C140 430 190 460 256 460C322 460 372 430 372 360C372 290 312 260 256 260Z" fill="#E07A5F" />
                <circle cx="160" cy="220" r="45" fill="#81B29A" />
                <circle cx="256" cy="170" r="50" fill="#E07A5F" />
                <circle cx="352" cy="220" r="45" fill="#81B29A" />
            </svg>
            <span className="font-accent font-bold text-lg text-espresso">
                Pet<span className="text-terracotta">zara</span>
            </span>
        </Link>
    )
}

function PartnerButton({ where, className = '' }) {
    return (
        <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            data-event="click_partner"
            data-track={where}
            className={`inline-flex items-center justify-center gap-2 bg-terracotta hover:bg-terracotta-dark text-white font-bold px-7 py-3.5 rounded-xl transition-all shadow-md shadow-terracotta/20 ${className}`}
        >
            <MessageCircle size={18} aria-hidden="true" />
            Quero ser parceiro
        </a>
    )
}

function SectionTitle({ eyebrow, title, children }) {
    return (
        <div className="max-w-2xl mb-8">
            {eyebrow && <p className="text-terracotta font-bold text-sm uppercase tracking-wider mb-2">{eyebrow}</p>}
            <h2 className="font-accent text-3xl sm:text-4xl font-bold text-espresso leading-tight">{title}</h2>
            {children && <p className="text-taupe text-base sm:text-lg leading-relaxed mt-3">{children}</p>}
        </div>
    )
}

function DotList({ items, tone = 'terracotta' }) {
    const dot = tone === 'sage' ? 'bg-sage/15 text-sage-dark' : 'bg-terracotta/10 text-terracotta'
    return (
        <ul className="space-y-3">
            {items.map((item) => (
                <li key={item} className="flex items-start gap-3 text-espresso/90 leading-relaxed">
                    <span className={`mt-0.5 shrink-0 w-6 h-6 rounded-full flex items-center justify-center ${dot}`}>
                        <Check size={14} strokeWidth={3} aria-hidden="true" />
                    </span>
                    <span>{item}</span>
                </li>
            ))}
        </ul>
    )
}

export default function PartnersPage() {
    usePageHead('partners')

    useEffect(() => {
        window.scrollTo(0, 0)
    }, [])

    return (
        <div className="min-h-screen bg-cream text-espresso">

            {/* Header (igual ao do blog) */}
            <header className="sticky top-0 z-50 glass border-b border-sand/50 shadow-sm">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between gap-4">
                    <Link
                        to="/"
                        className="inline-flex items-center gap-2 text-sm font-semibold text-taupe hover:text-terracotta transition-colors"
                    >
                        <ArrowLeft size={18} aria-hidden="true" />
                        Voltar ao início
                    </Link>
                    <Logo />
                </div>
            </header>

            <main>
                {/* Hero */}
                <section className="bg-cream-warm border-b border-sand/50">
                    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 sm:pt-20 pb-24 sm:pb-28 text-center">
                        <motion.div {...fadeUp(0)}>
                            <span className="inline-block bg-terracotta/10 text-terracotta px-4 py-1.5 rounded-full text-sm font-bold mb-5">
                                Programa de Parceiros Petzara
                            </span>
                            <h1 className="font-accent text-4xl sm:text-5xl lg:text-6xl font-extrabold text-espresso mb-5 leading-[1.08]">
                                Indique o Petzara para pet shops e receba{' '}
                                <span className="text-terracotta whitespace-nowrap">20% por 12 meses</span>
                            </h1>
                            <p className="text-taupe text-lg max-w-2xl mx-auto leading-relaxed mb-8">
                                Você apresenta o sistema e passa o seu link. O Petzara faz a demonstração, a venda, a implantação
                                e o suporte. A cada pagamento do pet shop que você indicar, você recebe 20% do valor líquido,
                                durante 12 meses.
                            </p>
                            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                                <PartnerButton where="parceiros_topo" className="w-full sm:w-auto" />
                                <a
                                    href="#como-funciona"
                                    className="inline-flex items-center gap-1.5 text-espresso font-semibold px-5 py-3 rounded-xl hover:text-terracotta transition-colors"
                                >
                                    Ver como funciona
                                    <ArrowRight size={16} aria-hidden="true" />
                                </a>
                            </div>
                            <p className="mt-3 text-taupe text-sm">Sem taxa, sem meta e sem exclusividade.</p>
                        </motion.div>
                    </div>
                </section>

                {/* Números do programa */}
                <section aria-label="Resumo do programa" className="px-4 sm:px-6 lg:px-8 -mt-14 sm:-mt-16 relative z-10">
                    <div className="max-w-5xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
                        {partnerStats.map((s) => (
                            <div key={s.value} className="bg-white rounded-2xl border border-sand/60 border-t-4 border-t-terracotta p-4 sm:p-5 shadow-sm">
                                <p className="font-accent text-2xl sm:text-3xl font-bold text-terracotta-dark leading-none mb-2">{s.value}</p>
                                <p className="text-taupe text-xs sm:text-sm leading-snug">{s.label}</p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Para quem é + o que você apresenta */}
                <section className="py-16 sm:py-20">
                    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-10 lg:gap-12">
                        <div>
                            <SectionTitle eyebrow="Para quem é" title="Para quem já conversa com pet shops">
                                Se você visita ou atende pet shops e banho e tosa, pode indicar um sistema que organiza a rotina deles.
                            </SectionTitle>
                            <DotList items={partnerAudience} />
                        </div>
                        <div className="bg-white rounded-3xl border border-sand/60 p-6 sm:p-8 shadow-sm">
                            <p className="text-terracotta font-bold text-sm uppercase tracking-wider mb-2">O que você apresenta</p>
                            <h3 className="font-accent text-2xl font-bold text-espresso mb-3">O Petzara</h3>
                            <p className="text-taupe leading-relaxed mb-4">
                                Agenda, clientes, pets, equipe e financeiro do pet shop e do banho e tosa em um só lugar,
                                no celular e no computador (Android, iPhone e navegador).
                            </p>
                            <div className="flex flex-wrap gap-2 mb-4">
                                {productFeatures.map((f) => (
                                    <span key={f} className="bg-sage/15 text-sage-dark text-xs font-bold px-3 py-1.5 rounded-full">{f}</span>
                                ))}
                            </div>
                            <p className="text-taupe text-sm leading-relaxed mb-5">
                                No link de agendamento, o cliente do pet shop vê os horários livres e chama o pet shop no WhatsApp.
                            </p>
                            <div className="bg-cream-warm rounded-2xl px-5 py-4">
                                <p className="font-accent font-bold text-espresso">{priceLine}</p>
                                <p className="text-taupe text-sm">30 dias grátis, sem cartão</p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Como funciona */}
                <section id="como-funciona" className="py-16 sm:py-20 bg-white border-y border-sand/50 scroll-mt-20">
                    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                        <SectionTitle eyebrow="Como funciona" title="Da indicação ao pagamento, em 4 passos" />
                        <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                            {partnerSteps.map((step, i) => (
                                <li key={step.title} className="bg-cream-warm rounded-2xl p-5">
                                    <span className="w-9 h-9 rounded-full bg-terracotta text-white font-accent font-bold flex items-center justify-center mb-3" aria-hidden="true">
                                        {i + 1}
                                    </span>
                                    <h3 className="font-accent font-bold text-lg text-espresso mb-1.5">{step.title}</h3>
                                    <p className="text-taupe text-sm leading-relaxed">{step.text}</p>
                                </li>
                            ))}
                        </ol>
                    </div>
                </section>

                {/* Quanto você pode receber */}
                <section className="py-16 sm:py-20">
                    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-5 gap-10 items-start">
                        <div className="lg:col-span-2">
                            <SectionTitle eyebrow="Ganhos" title="Quanto você pode receber">
                                Exemplos com o plano mensal pago no site, ao preço de hoje. Você recebe pelo que os pet shops pagarem.
                            </SectionTitle>
                        </div>
                        <div className="lg:col-span-3">
                            <div className="bg-white rounded-3xl border border-sand/60 overflow-hidden shadow-sm">
                                <table className="w-full text-sm sm:text-base">
                                    <thead>
                                        <tr className="bg-terracotta-dark text-white text-left">
                                            <th scope="col" className="font-accent font-semibold px-3 sm:px-5 py-3">Pet shops indicados</th>
                                            <th scope="col" className="font-accent font-semibold px-3 sm:px-5 py-3 text-right">Por mês</th>
                                            <th scope="col" className="font-accent font-semibold px-3 sm:px-5 py-3 text-right">Em 12 meses</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {earningsExamples.map((row, i) => (
                                            <tr key={row.label} className={i % 2 ? 'bg-cream-warm/60' : ''}>
                                                <td className="px-3 sm:px-5 py-3 text-espresso whitespace-nowrap">{row.label}</td>
                                                <td className="px-3 sm:px-5 py-3 text-right text-taupe whitespace-nowrap tabular-nums">{row.month}</td>
                                                <td className="px-3 sm:px-5 py-3 text-right font-bold text-espresso whitespace-nowrap tabular-nums">{row.year}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                                <p className="border-t border-sand/60 px-3 sm:px-5 py-3 text-sm text-espresso">
                                    No plano anual: <strong className="whitespace-nowrap">{annualExample}</strong> por pet shop, sobre o primeiro pagamento anual.
                                </p>
                            </div>
                            <p className="text-taupe text-xs sm:text-sm leading-relaxed mt-3">
                                Valor líquido = o que o pet shop pagou, menos descontos e a taxa de quem cobrou. Nas lojas de aplicativos
                                (Google Play e App Store) a taxa é maior e a comissão fica um pouco menor. Exemplos, não promessa de ganho.
                            </p>
                        </div>
                    </div>
                </section>

                {/* Regras + combinados */}
                <section className="py-16 sm:py-20 bg-cream-warm border-y border-sand/50">
                    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-10 lg:gap-12">
                        <div>
                            <SectionTitle eyebrow="Regras" title="Como a comissão funciona" />
                            <DotList items={commissionRules} />
                        </div>
                        <div>
                            <SectionTitle eyebrow="Combinados" title="O que combinamos" />
                            <DotList items={partnerAgreements} tone="sage" />
                        </div>
                    </div>
                </section>

                {/* Perguntas */}
                <section className="py-16 sm:py-20">
                    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
                        <SectionTitle eyebrow="Dúvidas" title="Perguntas frequentes" />
                        <div className="space-y-3">
                            {partnerFaq.map((f) => (
                                <details key={f.question} className="group bg-white rounded-2xl border border-sand/60 open:border-terracotta/30 open:shadow-sm">
                                    <summary className="flex items-center justify-between gap-4 px-6 py-5 cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                                        <span className="font-accent font-bold text-espresso leading-snug">{f.question}</span>
                                        <span className="shrink-0 w-7 h-7 rounded-full flex items-center justify-center bg-sand/50 text-taupe group-open:bg-terracotta group-open:text-white transition-colors">
                                            <ChevronDown size={16} strokeWidth={2.5} className="group-open:rotate-180 transition-transform" aria-hidden="true" />
                                        </span>
                                    </summary>
                                    <p className="px-6 pb-5 -mt-1 text-taupe text-sm leading-relaxed">{f.answer}</p>
                                </details>
                            ))}
                        </div>
                        <p className="text-taupe text-sm mt-6">
                            As regras completas estão no contrato de parceria, que você recebe antes de assinar.
                        </p>
                    </div>
                </section>

                {/* CTA final */}
                <section className="px-4 sm:px-6 lg:px-8 pb-16 sm:pb-20">
                    <div className="max-w-5xl mx-auto rounded-3xl bg-espresso text-white px-6 sm:px-12 py-10 sm:py-12 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
                        <div>
                            <h2 className="font-accent text-2xl sm:text-3xl font-bold mb-2">Quer indicar o Petzara?</h2>
                            <p className="text-white/70">
                                Chame a gente no WhatsApp ou escreva para{' '}
                                <a href={`mailto:${PARTNER_EMAIL}?subject=${encodeURIComponent('Quero ser parceiro do Petzara')}`} className="inline-flex items-center gap-1 font-semibold text-white underline underline-offset-2 hover:text-terracotta">
                                    <Mail size={14} aria-hidden="true" />
                                    {PARTNER_EMAIL}
                                </a>
                                .
                            </p>
                        </div>
                        <PartnerButton where="parceiros_final" className="shrink-0 w-full md:w-auto" />
                    </div>
                </section>
            </main>

            {/* Footer (igual ao do blog) */}
            <footer className="border-t border-sand bg-cream-warm/80 py-8">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-taupe">
                    <p className="text-xs sm:text-sm">© {new Date().getFullYear()} Petzara. Todos os direitos reservados.</p>
                    <div className="flex flex-wrap justify-center gap-x-6 gap-y-2">
                        <Link to="/" className="hover:text-terracotta transition-colors">Início</Link>
                        <Link to="/termos-de-uso" className="hover:text-terracotta transition-colors">Termos de Uso</Link>
                        <Link to="/politica-de-privacidade" className="hover:text-terracotta transition-colors">Política de Privacidade</Link>
                    </div>
                </div>
            </footer>
        </div>
    )
}
