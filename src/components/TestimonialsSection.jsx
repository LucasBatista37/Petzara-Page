import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, MapPin, Quote, Star } from 'lucide-react'
import { TESTIMONIALS } from '../siteConfig'
import { ease, useResponsiveInView, getCardViewport } from '../animations/variants'
import { useLinks } from '../lib/links'
import { useI18n, Highlighted } from '../i18n/I18nProvider.jsx'
import { pricingFor, formatPrice } from '../config/pricingByLocale'

/** Só para a prévia de layout (?previewDepoimentos=1 no dev ou na prévia da Vercel). Nunca vão para produção. */
const PREVIEW = [
    { quote: '[Exemplo] Frase real de quem usa, copiada como a pessoa escreveu.', author: '[Nome]', role: '[Função]', petshopName: '[Nome do pet shop]', city: '[Cidade – UF]' },
    { quote: '[Exemplo] Segundo depoimento, só com autorização por escrito.', author: '[Nome]', role: '[Função]', petshopName: '[Nome do pet shop]', city: '[Cidade – UF]' },
    { quote: '[Exemplo] Terceiro depoimento, se houver.', author: '[Nome]', role: '[Função]', petshopName: '[Nome do pet shop]', city: '[Cidade – UF]' },
]

/** Avaliação de loja (Google Play): vale com texto, autor e nota. Depoimento direto: exige o nome do pet shop. */
export function isStoreReview(item) {
    return item?.source === 'googlePlay'
}

export function isTestimonialComplete(item) {
    if (!item || !item.quote?.trim() || !item.author?.trim()) return false
    if (isStoreReview(item)) return Number.isInteger(item.rating) && item.rating >= 1 && item.rating <= 5
    return Boolean(item.petshopName?.trim())
}

/** Depoimentos completos que valem para o idioma da página (padrão: só pt-BR). */
export function testimonialsFor(locale, list = TESTIMONIALS) {
    return (list || []).filter((item) => isTestimonialComplete(item) && (item.locales || ['pt-BR']).includes(locale))
}

/** Texto longo fica em 4 linhas, com botão para ler inteiro; o texto completo continua na página. */
const LONG_QUOTE = 150

function ReviewQuote({ text }) {
    const { t } = useI18n()
    const [open, setOpen] = useState(false)
    const long = text.length > LONG_QUOTE
    return (
        <div className="flex-1">
            <blockquote className={`text-espresso text-base leading-relaxed font-medium ${long && !open ? 'line-clamp-4' : ''}`}>
                “{text}”
            </blockquote>
            {long ? (
                <button
                    type="button"
                    onClick={() => setOpen((v) => !v)}
                    aria-expanded={open}
                    className="mt-2 text-sm font-bold text-terracotta hover:text-terracotta-dark"
                >
                    {open ? t('testimonials.readLess') : t('testimonials.readMore')}
                </button>
            ) : null}
        </div>
    )
}

function initialsOf(name) {
    return name.replace(/[^\p{L}\s]/gu, '').trim().split(/\s+/).slice(0, 2).map((w) => w[0] || '').join('').toUpperCase()
}

/**
 * Prova social com depoimentos reais, logo antes dos preços e com o botão de cadastro embaixo.
 * Sem nenhum depoimento completo, não renderiza nada.
 */
export default function TestimonialsSection({ preview = false }) {
    const { ref, isInView } = useResponsiveInView()
    const { t, tm, locale, meta } = useI18n()
    const links = useLinks()
    const items = preview ? PREVIEW : testimonialsFor(locale)
    if (items.length === 0) return null

    const pricing = pricingFor(locale)
    const priceLine = pricing.currency && pricing.monthly != null
        ? t('testimonials.priceLine', { monthly: formatPrice(pricing.monthly, pricing.currency, meta.intl) })
        : t('testimonials.priceLineNoPrice')
    const allReviews = items.every(isStoreReview)
    const cols = items.length === 1 ? 'max-w-2xl' : items.length === 2 ? 'max-w-4xl md:grid-cols-2' : 'max-w-6xl md:grid-cols-3'

    return (
        <section id="depoimentos" className="py-20 sm:py-28 relative overflow-hidden">
            <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, ease }}
                    className="text-center max-w-2xl mx-auto mb-12"
                >
                    <span className="inline-block bg-sage/10 text-sage-dark px-4 py-1.5 rounded-full text-sm font-bold mb-4">
                        {t('testimonials.badge')}
                    </span>
                    <h2 className="font-accent text-3xl sm:text-4xl font-extrabold">
                        <Highlighted parts={tm(allReviews ? 'testimonials.titleReviews' : 'testimonials.title')} />
                    </h2>
                </motion.div>

                <div className={`grid gap-6 mx-auto ${cols}`}>
                    {items.map((item, i) => (
                        <motion.figure
                            key={`${item.author}-${i}`}
                            initial={{ opacity: 0, y: 24 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={getCardViewport()}
                            transition={{ duration: 0.5, delay: i * 0.08, ease }}
                            className="bg-white rounded-3xl border border-sand/60 shadow-lg shadow-espresso/5 p-6 sm:p-7 flex flex-col h-full"
                        >
                            <Quote size={24} className="text-terracotta/40 mb-3" aria-hidden="true" />
                            <ReviewQuote text={item.quote} />
                            <figcaption className="mt-5 pt-4 border-t border-sand/60 flex items-center gap-3">
                                {item.photo ? (
                                    <img src={item.photo} alt={item.photoAlt || item.author} width="48" height="48" loading="lazy" className="w-12 h-12 rounded-full object-cover shrink-0" />
                                ) : (
                                    <span aria-hidden="true" className="w-12 h-12 rounded-full bg-terracotta/15 text-terracotta font-accent font-extrabold flex items-center justify-center shrink-0">
                                        {initialsOf(item.petshopName || item.author)}
                                    </span>
                                )}
                                <span className="min-w-0">
                                    <span className="block font-bold text-espresso">
                                        {item.author}
                                        {item.role ? <span className="font-medium text-taupe"> · {item.role}</span> : null}
                                    </span>
                                    {isStoreReview(item) ? (
                                        <span className="text-taupe text-sm flex items-center gap-1.5 mt-0.5 flex-wrap">
                                            <span className="flex items-center gap-0.5" role="img" aria-label={t('testimonials.ratingLabel', { rating: item.rating })}>
                                                {Array.from({ length: 5 }, (_, s) => (
                                                    <Star key={s} size={14} aria-hidden="true" className={s < item.rating ? 'text-amber-500 fill-amber-500' : 'text-sand'} />
                                                ))}
                                            </span>
                                            <span>· {t('testimonials.sourceGooglePlay')}</span>
                                        </span>
                                    ) : (
                                        <span className="text-taupe text-sm flex items-center gap-1.5 mt-0.5">
                                            <MapPin size={13} aria-hidden="true" className="shrink-0" />
                                            <span className="truncate">{item.petshopName}{item.city ? ` — ${item.city}` : ''}</span>
                                        </span>
                                    )}
                                </span>
                            </figcaption>
                        </motion.figure>
                    ))}
                </div>

                <div className="mt-12 text-center">
                    <a
                        href={links.register}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-track="depoimentos_cadastro"
                        className="inline-flex items-center justify-center gap-2 bg-terracotta hover:bg-terracotta-dark text-white font-bold text-base px-8 py-4 rounded-2xl transition-all shadow-lg shadow-terracotta/20 hover:-translate-y-0.5"
                    >
                        {t('testimonials.cta')}
                        <ArrowRight size={18} aria-hidden="true" />
                    </a>
                    <p className="mt-3 text-sm text-taupe">{priceLine}</p>
                </div>
            </div>
        </section>
    )
}
