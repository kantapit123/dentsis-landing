import { useEffect, useState } from 'react'
import { copy, type Language } from './content/copy'
import Header from './sections/Header'
import Hero, { Facts } from './sections/Hero'
import Day, { type Tone } from './sections/Day'
import Screens from './sections/Screens'
import Fees from './sections/Fees'
import AskAi from './sections/AskAi'
import More from './sections/More'
import Pricing from './sections/Pricing'
import Faq from './sections/Faq'
import Contact from './sections/Contact'
import Footer from './sections/Footer'

export default function App() {
  const [language, setLanguage] = useState<Language>('th')
  const [sky, setSky] = useState<Tone>(null)
  const t = copy[language]

  useEffect(() => {
    document.documentElement.lang = language
  }, [language])

  return (
    <>
      <Header language={language} setLanguage={setLanguage} t={t.nav} sky={sky} />
      <main>
        <Hero t={t.hero} />
        <Facts t={t.facts} />
        <Day t={t.day} sample={t.sample} onTone={setSky} />
        <Screens t={t.screens} />
        <Fees t={t.df} sample={t.sample} />
        <AskAi t={t.ai} />
        <More t={t.more} />
        <Pricing t={t.pricing} />
        <Faq t={t.faq} />
        <Contact t={t.contact} />
      </main>
      <Footer t={t.footer} />
    </>
  )
}
