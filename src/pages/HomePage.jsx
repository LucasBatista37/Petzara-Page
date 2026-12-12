import { lazy, Suspense, useState, useEffect } from 'react'
import Navbar from '../components/Navbar'
import HeroSection from '../components/HeroSection'
import { SHOW_CASE, TESTIMONIALS } from '../siteConfig'
import { useHydrated } from '../lib/useHydrated'
import { useI18n } from '../i18n/I18nProvider.jsx'
import { usePageHead } from '../i18n/usePageHead'

// Below-fold sections — loaded on demand as the user scrolls
const VideoSection        = lazy(() => import('../components/VideoSection'))
const ProblemSection      = lazy(() => import('../components/ProblemSection'))
const SolutionSection     = lazy(() => import('../components/SolutionSection'))
const HowItWorksSection   = lazy(() => import('../components/HowItWorksSection'))
const MultiDeviceSection  = lazy(() => import('../components/MultiDeviceSection'))
const DemoSection         = lazy(() => import('../components/DemoSection'))
const ColorPaletteSection = lazy(() => import('../components/ColorPaletteSection'))
const CaseSection         = lazy(() => import('../components/CaseSection'))
const TestimonialsSection = lazy(() => import('../components/TestimonialsSection'))
const PricingSection      = lazy(() => import('../components/PricingSection'))
const FAQSection          = lazy(() => import('../components/FAQSection'))
const CTASection          = lazy(() => import('../components/CTASection'))
const Footer              = lazy(() => import('../components/Footer'))

// Aurora global — blobs grandes espalhados pela altura da página.
// Usam CSS variables (var(--color-terracotta) / var(--color-sage)) para que
// a troca de paleta na ColorPaletteSection propague automaticamente via
// applyPaletteGlobally(). Animações de deriva em CSS puro (compositor thread).
// Desligados no celular (< 640px): blur de 180px em elementos de 600px+ custa
// GPU/bateria e quase não aparece em tela pequena (L8).
function AuroraBackground() {
    // false no pré-render e na hidratação (HTML igual para todos); liga logo depois no desktop.
    const [isDesktop, setIsDesktop] = useState(false)

    useEffect(() => {
        const mq = window.matchMedia('(min-width: 640px)')
        setIsDesktop(mq.matches)
        const handler = (e) => setIsDesktop(e.matches)
        mq.addEventListener('change', handler)
        return () => mq.removeEventListener('change', handler)
    }, [])

    if (!isDesktop) return null

    const blob = (color, top, side, size, anim, delay = 0) => ({
        position: 'absolute',
        [side.key]: side.value,
        top,
        width: size,
        height: size,
        borderRadius: '50%',
        backgroundColor: `var(--color-${color})`,
        filter: 'blur(180px)',
        opacity: 0.06,
        transform: 'translateZ(0)',
        transition: 'background-color 0.8s ease',
        animation: `${anim} ease-in-out infinite${delay ? ` ${delay}s` : ''}`,
    })

    return (
        <div
            aria-hidden="true"
            style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none', zIndex: 0 }}
        >
            {/* Blob 1 — terracotta, hero */}
            <div style={blob('terracotta', '2%',  { key: 'left',  value: '-120px' }, 650, 'aurora-drift-1 22s')} />

            {/* Blob 2 — sage, problem */}
            <div style={blob('sage', '20%', { key: 'right', value: '-100px' }, 500, 'aurora-drift-2 28s')} />

            {/* Blob 3 — terracotta, solution/benefits */}
            <div style={blob('terracotta', '42%', { key: 'left',  value: '5%'     }, 700, 'aurora-drift-3 18s')} />

            {/* Blob 4 — sage, demo/palette */}
            <div style={blob('sage', '63%', { key: 'right', value: '5%' }, 550, 'aurora-drift-1 25s', 4)} />

            {/* Blob 5 — terracotta, pricing/CTA */}
            <div style={blob('terracotta', '82%', { key: 'left',  value: '-80px'  }, 600, 'aurora-drift-2 20s', 8)} />
        </div>
    )
}

// Fallback invisível com altura mínima para evitar CLS
function SectionFallback() {
    return <div className="min-h-[200px]" />
}

// Prévias de layout da prova social (?previewCase=1, ?previewDepoimentos=1): só no `npm run dev` e nas
// prévias da Vercel (VERCEL_ENV=preview no build); nunca em produção. Só depois da hidratação, para o HTML
// pré-renderizado ficar igual ao de produção.
const PREVIEW_BUILD = import.meta.env.DEV || (typeof __PZ_PREVIEW_BUILD__ !== 'undefined' && __PZ_PREVIEW_BUILD__)
function usePreviewFlag(name) {
    const hydrated = useHydrated()
    return PREVIEW_BUILD && hydrated && new URLSearchParams(window.location.search).has(name)
}

/** Algum depoimento completo para o idioma da página? (sem baixar o componente quando não houver) */
function hasTestimonials(locale) {
    // Mesma regra de isTestimonialComplete em TestimonialsSection: avaliação da Google Play precisa da nota; depoimento direto, do pet shop.
    return TESTIMONIALS.some((item) => item?.quote?.trim() && item?.author?.trim()
        && (item.source === 'googlePlay' ? Number.isInteger(item.rating) : Boolean(item.petshopName?.trim()))
        && (item.locales || ['pt-BR']).includes(locale))
}

export default function HomePage() {
    const { locale } = useI18n()
    usePageHead('home')
    const previewCase = usePreviewFlag('previewCase')
    const previewTestimonials = usePreviewFlag('previewDepoimentos')
    const showTestimonials = previewTestimonials || hasTestimonials(locale)
    // Prova social: dados reais só do Brasil por enquanto (CASE_STUDY em pt) → só na página pt-BR.
    const showCase = (SHOW_CASE || previewCase) && locale === 'pt-BR'
    return (
        <div className="relative min-h-screen bg-cream">
            <AuroraBackground />
            <Navbar />
            <main className="bg-gradient-to-b from-cream via-cream-warm to-cream">
                <HeroSection />
                {/* Vídeos reais logo depois do hero: quem chega pelo anúncio vê o sistema funcionando */}
                <Suspense fallback={<SectionFallback />}><VideoSection /></Suspense>
                <Suspense fallback={<SectionFallback />}><ProblemSection /></Suspense>
                <Suspense fallback={<SectionFallback />}><SolutionSection /></Suspense>
                <Suspense fallback={<SectionFallback />}><HowItWorksSection /></Suspense>
                <Suspense fallback={<SectionFallback />}><MultiDeviceSection /></Suspense>
                <Suspense fallback={<SectionFallback />}><DemoSection /></Suspense>
                {/* Prova social (L9): desligada até o Lucas preencher CASE_STUDY com dados reais */}
                {showCase && (
                    <Suspense fallback={<SectionFallback />}><CaseSection preview={previewCase} /></Suspense>
                )}
                {/* Depoimentos reais (TESTIMONIALS em siteConfig.js), com o botão de cadastro embaixo. Sem nenhum, não aparece. */}
                {showTestimonials && (
                    <Suspense fallback={<SectionFallback />}><TestimonialsSection preview={previewTestimonials} /></Suspense>
                )}
                <Suspense fallback={<SectionFallback />}><PricingSection /></Suspense>
                <Suspense fallback={<SectionFallback />}><FAQSection /></Suspense>
                {/* Paleta de cores: depois do FAQ, fora do caminho até os preços */}
                <Suspense fallback={<SectionFallback />}><ColorPaletteSection /></Suspense>
                <Suspense fallback={<SectionFallback />}><CTASection /></Suspense>
            </main>
            <Suspense fallback={null}><Footer /></Suspense>
        </div>
    )
}
