import React, { useEffect, useRef } from 'react'
import { ArrowRight, BookOpen, Fingerprint, Globe2, Info, LogOut, Scale, Shield, User } from 'lucide-react'
import BrandSignature from '@components/Common/BrandSignature'
import './DisclaimerModal.css'

const terms = [
  {
    title: 'Uso educativo y defensivo',
    icon: BookOpen,
    text: 'Las herramientas proporcionadas están destinadas exclusivamente para fines educativos, investigación académica y ciberseguridad defensiva.'
  },
  {
    title: 'Responsabilidad del usuario',
    icon: User,
    text: 'Usted es el único responsable del uso que haga de estas herramientas. El mal uso, actividades ilegales o no éticas son responsabilidad exclusiva del usuario.'
  },
  {
    title: 'Cumplimiento legal',
    icon: Scale,
    text: 'Debe cumplir con todas las leyes locales, nacionales e internacionales aplicables. No utilice estas herramientas para actividades ilegales.'
  },
  {
    title: 'Límite de responsabilidad',
    icon: Shield,
    text: 'Los desarrolladores de OSINTArgy no se hacen responsables de ningún daño, pérdida o consecuencia derivada del uso de estas herramientas.'
  },
  {
    title: 'Privacidad y ética',
    icon: Fingerprint,
    text: 'Respete la privacidad de las personas y utilice las herramientas de manera ética y responsable.'
  },
  {
    title: 'Disponibilidad de herramientas',
    icon: Globe2,
    text: 'No garantizamos la disponibilidad, funcionamiento o precisión de herramientas externas de terceros. Los servicios externos pueden cambiar, fallar o discontinuarse sin previo aviso.'
  }
]

export default function DisclaimerModal({ onAccept, onDecline }) {
  const dialogRef = useRef(null)
  const titleRef = useRef(null)

  useEffect(() => {
    const dialog = dialogRef.current
    const previousOverflow = document.body.style.overflow
    dialog.showModal()
    titleRef.current?.focus({ preventScroll: true })
    document.body.style.overflow = 'hidden'
    return () => {
      dialog.close()
      document.body.style.overflow = previousOverflow
    }
  }, [])

  const handleDecline = () => {
    onDecline()
    window.close()
    if (!window.closed) window.location.href = 'about:blank'
  }

  return (
    <dialog
      ref={dialogRef}
      className="disclaimer-modal"
      aria-labelledby="disclaimer-title"
      aria-describedby="disclaimer-description"
      onCancel={(event) => event.preventDefault()}
    >
      <div className="disclaimer-layout">
        <aside className="disclaimer-welcome" aria-label="Bienvenida a OSINTArgy">
          <BrandSignature className="disclaimer-brand" />
          <div className="disclaimer-welcome-copy">
            <span className="disclaimer-eyebrow">Inteligencia de fuentes abiertas</span>
            <h2>Conectá fuentes. <br />Investigá con <br /><span>responsabilidad.</span></h2>
            <p>Un espacio para aprender, explorar información pública y desarrollar investigaciones responsables.</p>
          </div>
          <div className="disclaimer-orbit" aria-hidden="true">
            <div className="disclaimer-orbit-ring disclaimer-orbit-ring--outer" />
            <div className="disclaimer-orbit-ring disclaimer-orbit-ring--inner" />
            <span className="disclaimer-orbit-core"><Shield size={29} strokeWidth={1.4} /></span>
          </div>
          <p className="disclaimer-welcome-caption">Explorar. Conectar. Comprender.</p>
        </aside>

        <div className="disclaimer-reading">
          <header className="disclaimer-header">
            <span className="disclaimer-eyebrow">Antes de empezar</span>
            <h1 id="disclaimer-title" ref={titleRef} tabIndex={-1}>Términos de uso <br />y responsabilidad</h1>
            <p id="disclaimer-description">Desplazate para leer las condiciones antes de ingresar.</p>
          </header>

          <div className="disclaimer-content" role="region" aria-label="Condiciones de uso completas" tabIndex={0}>
            <ol className="disclaimer-terms">
              {terms.map(({ title, icon: Icon, text }) => (
                <li key={title}>
                  <span className="disclaimer-term-icon"><Icon size={19} strokeWidth={1.6} aria-hidden="true" /></span>
                  <div><h2>{title}</h2><p>{text}</p></div>
                </li>
              ))}
            </ol>
            <section className="disclaimer-notice" aria-labelledby="disclaimer-notice-title">
              <Info size={17} aria-hidden="true" />
              <div>
                <h2 id="disclaimer-notice-title">Aviso legal</h2>
                <p>Esta plataforma se proporciona "tal como está" sin garantías de ningún tipo. El uso indebido de herramientas OSINT puede violar leyes de privacidad, ciberseguridad y otras regulaciones aplicables.</p>
              </div>
            </section>
          </div>
        </div>

        <footer className="disclaimer-footer">
          <p>Al seleccionar <strong>“Aceptar y continuar”</strong>, confirmás que leíste, entendiste y aceptás cumplir con este descargo de responsabilidad.</p>
          <div className="disclaimer-actions">
            <button type="button" className="disclaimer-button disclaimer-button--secondary" onClick={handleDecline} aria-label="Rechazar términos y salir"><LogOut size={17} aria-hidden="true" />Salir</button>
            <button type="button" className="disclaimer-button disclaimer-button--primary" onClick={onAccept}>Aceptar y continuar<ArrowRight size={18} aria-hidden="true" /></button>
          </div>
        </footer>
      </div>
    </dialog>
  )
}
