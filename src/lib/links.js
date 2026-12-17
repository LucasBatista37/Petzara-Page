/**
 * Links de conversão por idioma (cadastro, login, Play, App Store, WhatsApp), com a UTM da visita.
 *
 * - pt-BR: sem ?lang e sem &hl; a Play leva &listing=site (página personalizada da Play para o site).
 * - es/en: cadastro e login com ?lang=es|en (o sistema web pode usar para abrir no idioma;
 *   se ainda não ler, o parâmetro é inofensivo) e Play com &hl=es|en.
 *
 * Use o hook useLinks() nos componentes: na hidratação ele devolve os links sem UTM (iguais ao
 * HTML pré-renderizado) e, logo depois, com a UTM guardada.
 */
import { useMemo } from 'react'
import { APP_ORIGIN, PLAY_STORE_BASE_URL, APP_STORE_BASE_URL } from '../siteConfig'
import { resolveUtm, resolveClick, withParams, playUrlWithReferrer } from './attribution'
import { LOCALE_META, DEFAULT_LOCALE } from '../i18n/config.js'
import { createTranslator } from '../i18n/catalogs.js'
import { useI18n } from '../i18n/I18nProvider.jsx'
import { useHydrated } from './useHydrated'

export const WHATSAPP_NUMBER = '5513996830085'

let cachedUtm = null
let cachedClick = null
function visitUtm() {
    if (typeof window === 'undefined') return {}
    if (!cachedUtm) cachedUtm = resolveUtm()
    return cachedUtm
}
function visitClick() {
    if (typeof window === 'undefined') return {}
    if (!cachedClick) cachedClick = resolveClick()
    return cachedClick
}

export function buildLinks(locale = DEFAULT_LOCALE, utm = {}, click = {}) {
    const meta = LOCALE_META[locale] || LOCALE_META[DEFAULT_LOCALE]
    const { t } = createTranslator(locale)
    const lang = meta.appLang ? { lang: meta.appLang } : {}
    // Clique do Google Ads só no cadastro (CONTRATO-ADS); a Play e o WhatsApp não recebem.
    const register = withParams(`${APP_ORIGIN}/register`, { ...utm, ...lang, ...click })
    let play = playUrlWithReferrer(PLAY_STORE_BASE_URL, utm)
    if (meta.playListing) play = withParams(play, { listing: meta.playListing })
    if (meta.playHl) play = withParams(play, { hl: meta.playHl })
    // App Store: pt-BR abre direto a loja do Brasil; es/en deixam a Apple escolher a loja do visitante.
    const appStore = meta.appStoreCountry
        ? APP_STORE_BASE_URL.replace('apps.apple.com/', `apps.apple.com/${meta.appStoreCountry}/`)
        : APP_STORE_BASE_URL
    const wa = (text) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`
    return {
        register,
        registerMonthly: withParams(register, { plan: 'monthly' }),
        registerAnnual: withParams(register, { plan: 'annual' }),
        login: meta.appLang ? withParams(`${APP_ORIGIN}/login`, lang) : `${APP_ORIGIN}/login`,
        play,
        playBadge: meta.playBadge,
        appStore,
        appStoreBadge: meta.appStoreBadge,
        whatsappSupport: `https://wa.me/${WHATSAPP_NUMBER}`,
        whatsappDemo: wa(t('whatsapp.demoMessage')),
        whatsappFloating: wa(t('whatsapp.floatingMessage')),
    }
}

export function useLinks() {
    const { locale } = useI18n()
    const hydrated = useHydrated()
    return useMemo(() => buildLinks(locale, hydrated ? visitUtm() : {}, hydrated ? visitClick() : {}), [locale, hydrated])
}
