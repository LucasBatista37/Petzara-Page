import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import ConsentBanner from './ConsentBanner'
import FloatingWhatsApp from './FloatingWhatsApp'
import StickyMobileCta from './StickyMobileCta'
import { pageFromPath } from '../i18n/config.js'
import {
    analyticsConfigured,
    CONSENT_EVENT,
    getConsent,
    initAnalytics,
    trackPageView,
} from '../lib/analytics'
import { useHydrated } from '../lib/useHydrated'

/**
 * Elementos fixos do site: faixa de cookies (L1) e botão flutuante do WhatsApp (L5). Não aparecem nas páginas abertas
 * pelo app (?origem=app), que não devem levar ao site.
 */
export default function SiteOverlays() {
    const location = useLocation()
    // Só no navegador, depois da hidratação: o HTML pré-renderizado não tem faixa nem botão
    // (consentimento e ?origem=app só existem no navegador).
    const hydrated = useHydrated()
    const fromApp = new URLSearchParams(location.search).get('origem') === 'app'
    const [consent, setConsentState] = useState(() => getConsent())
    const [bannerHeight, setBannerHeight] = useState(0)
    const [stickyVisible, setStickyVisible] = useState(false)
    const firstPath = useRef(location.pathname)

    useEffect(() => {
        if (fromApp) return
        initAnalytics()
        const onChange = (e) => setConsentState(e.detail ?? null)
        window.addEventListener(CONSENT_EVENT, onChange)
        return () => window.removeEventListener(CONSENT_EVENT, onChange)
    }, [fromApp])

    // PageView do Pixel nas navegações internas (o GA4 mede sozinho pelo histórico).
    useEffect(() => {
        if (location.pathname === firstPath.current) return
        firstPath.current = null
        trackPageView()
    }, [location.pathname])

    if (!hydrated || fromApp) return null

    const showBanner = analyticsConfigured && consent === null
    const page = pageFromPath(location.pathname).page
    const isHome = page === 'home'
    // /parceiros tem o próprio botão de WhatsApp ("Quero ser parceiro"); o flutuante é o de dúvidas de pet shop
    // e conta como conversão do Google Ads, então não aparece lá.
    const showWhatsApp = page !== 'partners'

    return (
        <>
            {/* Barra de cadastro no celular: só na página inicial e depois de a pessoa responder aos cookies. */}
            {isHome && !showBanner && <StickyMobileCta onVisible={setStickyVisible} />}
            {showWhatsApp && <FloatingWhatsApp bannerHeight={showBanner ? bannerHeight : 0} onStickyBar={isHome && !showBanner && stickyVisible} />}
            {showBanner && <ConsentBanner onHeight={setBannerHeight} />}
        </>
    )
}
