'use client'

import { useState } from 'react'
import styles from './page.module.css'

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [currentTestimonial, setCurrentTestimonial] = useState(0)
  const [currentGallery, setCurrentGallery] = useState(0)
  const [showModal, setShowModal] = useState(false)

  const testimonials = [
    {
      text: "Gabriella transformou minha relação com a comida. Consegui emagrecer sem me sentir privada e agora consigo manter os resultados!",
      author: "Paciente Satisfeita",
      date: "Abril de 2026",
      emoji: "👩‍💼"
    },
    {
      text: "Adorei o acompanhamento. O suporte via WhatsApp foi fundamental para tirar dúvidas no dia a dia. Recomendo muito!",
      author: "Paciente Fiel",
      date: "Junho de 2026",
      emoji: "👩‍🎓"
    },
    {
      text: "Fiz recomposição corporal com Gabriella e os resultados foram incríveis. Ganhei músculos e consegui definição que queria há anos.",
      author: "Paciente Transformada",
      date: "Fevereiro de 2026",
      emoji: "💪"
    }
  ]

  const galleryImages = [
    { src: "https://via.placeholder.com/600x400?text=Consultório+Premium+1", alt: "Consultório" },
    { src: "https://via.placeholder.com/600x400?text=Consultório+Premium+2", alt: "Área" },
    { src: "https://via.placeholder.com/600x400?text=Avaliação+Física", alt: "Avaliação" },
    { src: "https://via.placeholder.com/600x400?text=Transformação+Antes", alt: "Antes" },
    { src: "https://via.placeholder.com/600x400?text=Transformação+Depois", alt: "Depois" },
    { src: "https://via.placeholder.com/600x400?text=Espaço+Acolhedor", alt: "Espaço" }
  ]

  const plans = [
    {
      title: "Acompanhamento 35 Dias",
      description: "Consulta inicial completa com avaliação física, planejamento alimentar personalizado, suporte WhatsApp contínuo e 4 mini-atendimentos.",
      price: "Sob Consulta",
      icon: "🎯"
    },
    {
      title: "Plano 90 Dias",
      description: "Ideal para resultados consolidados. Inclui 3 consultas de acompanhamento completo, avaliação física a cada 30 dias.",
      price: "Sob Consulta",
      icon: "📈"
    },
    {
      title: "Plano 180 Dias",
      description: "Programa transformacional completo. 6 consultas de acompanhamento, bioimpedância mensal, ajustes contínuos.",
      price: "Sob Consulta",
      icon: "⭐"
    }
  ]

  const steps = [
    { number: 1, title: "Pré-Consulta", desc: "Formulário detalhado" },
    { number: 2, title: "Consulta", desc: "Avaliação física + planejamento" },
    { number: 3, title: "Suporte", desc: "WhatsApp 8h-18h" },
    { number: 4, title: "Acompanhamento", desc: "Mini-atendimento semanal" }
  ]

  const handleWhatsApp = (msg = "Olá Gabriella! Gostaria de agendar uma consulta.") => {
    const phone = "558199338117"
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(msg)}`)
  }

  return (
    <div>
      {/* HEADER */}
      <header className={styles.header}>
        <div className={styles.headerContent}>
          <div className={styles.logo}>GA</div>
          <nav className={styles.nav}>
            <a href="#sobre">Sobre</a>
            <a href="#galeria">Galeria</a>
            <a href="#processo">Processo</a>
            <a href="#planos">Planos</a>
            <a href="#contato">Contato</a>
          </nav>
          <button
            className={styles.hamburger}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? '✕' : '☰'}
          </button>
        </div>
        {menuOpen && (
          <div className={styles.mobileMenu}>
            <a href="#sobre" onClick={() => setMenuOpen(false)}>Sobre</a>
            <a href="#galeria" onClick={() => setMenuOpen(false)}>Galeria</a>
            <a href="#processo" onClick={() => setMenuOpen(false)}>Processo</a>
            <a href="#planos" onClick={() => setMenuOpen(false)}>Planos</a>
            <a href="#contato" onClick={() => setMenuOpen(false)}>Contato</a>
          </div>
        )}
      </header>

      {/* HERO */}
      <section className={styles.hero}>
        <div className="container">
          <p className={styles.subtitle}>Nutrição Clínica & Saúde da Mulher</p>
          <h1 className={styles.heroTitle}>Transforme sua Relação com a Comida</h1>
          <p className={styles.heroParagraph}>
            Acompanhamento nutricional personalizado para mulheres que buscam emagrecer
            de forma sustentável, sem culpa ou restrições.
          </p>
          <button className="btn" onClick={() => handleWhatsApp()}>
            Agendar Consulta Gratuita
          </button>
        </div>
      </section>

      {/* PROVA SOCIAL */}
      <section className={styles.socialProof}>
        <div className={styles.rating}>
          <div className={styles.stars}>⭐⭐⭐⭐⭐</div>
          <p className={styles.ratingTitle}>5.0 de 5.0</p>
          <p className={styles.ratingSubtitle}>Avaliada por 23 pacientes</p>
        </div>
      </section>

      {/* SOBRE */}
      <section id="sobre" className={styles.about}>
        <div className="container">
          <h2>Quem Sou</h2>
          <div className={styles.aboutContent}>
            <p>
              Sou nutricionista especializada em <strong>Nutrição Clínica</strong> e <strong>Saúde da Mulher</strong>.
              Meu propósito é ajudar cada paciente a encontrar um estilo de vida leve e sustentável.
            </p>
            <div className={styles.highlight}>
              "No consultório, trabalho com histórias, entendo realidade e transformo a relação com a comida em algo positivo, sem culpa ou restrições."
            </div>
            <div className={styles.benefits}>
              {['Especialista em Saúde da Mulher', 'Acompanhamento por WhatsApp', 'Avaliação física detalhada', 'Ambiente LGBTQ+ friendly'].map((item, i) => (
                <div key={i} className={styles.benefitItem}>
                  <span className={styles.checkmark}>✓</span>
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* GALERIA */}
      <section id="galeria" className={styles.gallery}>
        <div className="container">
          <h2>Galeria de Fotos</h2>
          <div className={styles.galleryGrid}>
            {galleryImages.map((img, i) => (
              <div
                key={i}
                className={styles.galleryItem}
                onClick={() => {
                  setCurrentGallery(i)
                  setShowModal(true)
                }}
              >
                <img src={img.src} alt={img.alt} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MODAL GALERIA */}
      {showModal && (
        <div className={styles.modal}>
          <div className={styles.modalContent}>
            <button
              className={styles.modalClose}
              onClick={() => setShowModal(false)}
            >
              ✕
            </button>
            <img src={galleryImages[currentGallery].src} alt="Imagem" />
            <div className={styles.modalNav}>
              <button onClick={() => setCurrentGallery((p) => (p - 1 + galleryImages.length) % galleryImages.length)}>
                ← Anterior
              </button>
              <span className={styles.modalCounter}>
                {currentGallery + 1} / {galleryImages.length}
              </span>
              <button onClick={() => setCurrentGallery((p) => (p + 1) % galleryImages.length)}>
                Próxima →
              </button>
            </div>
          </div>
        </div>
      )}

      {/* PROCESSO */}
      <section id="processo" className={styles.process}>
        <div className="container">
          <h2 style={{ color: 'white' }}>Como Funciona o Acompanhamento</h2>
          <div className={styles.stepsGrid}>
            {steps.map((step) => (
              <div key={step.number} className={styles.step}>
                <div className={styles.stepNumber}>{step.number}</div>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DEPOIMENTOS */}
      <section className={styles.testimonials}>
        <div className="container">
          <h2>Depoimentos de Pacientes</h2>
          <div className={styles.testimonialBox}>
            <div className={styles.testimonialEmoji}>
              {testimonials[currentTestimonial].emoji}
            </div>
            <p className={styles.testimonialText}>
              "{testimonials[currentTestimonial].text}"
            </p>
            <div className={styles.testimonialAuthor}>
              {testimonials[currentTestimonial].author}
            </div>
            <div className={styles.testimonialDate}>
              {testimonials[currentTestimonial].date}
            </div>
            <div className={styles.testimonialNav}>
              <button onClick={() => setCurrentTestimonial((p) => (p - 1 + testimonials.length) % testimonials.length)}>
                ← Anterior
              </button>
              <div className={styles.dots}>
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    className={`${styles.dot} ${i === currentTestimonial ? styles.dotActive : ''}`}
                    onClick={() => setCurrentTestimonial(i)}
                  />
                ))}
              </div>
              <button onClick={() => setCurrentTestimonial((p) => (p + 1) % testimonials.length)}>
                Próximo →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* PLANOS */}
      <section id="planos" className={styles.plans}>
        <div className="container">
          <h2>Planos & Investimento</h2>
          <div className={styles.plansGrid}>
            {plans.map((plan, i) => (
              <div key={i} className={styles.planCard}>
                <div className={styles.planIcon}>{plan.icon}</div>
                <h3>{plan.title}</h3>
                <p>{plan.description}</p>
                <div className={styles.planPrice}>{plan.price}</div>
                <button
                  className="btn"
                  onClick={() => handleWhatsApp(`Tenho interesse no plano: ${plan.title}`)}
                >
                  Consultar
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer id="contato" className={styles.footer}>
        <div className={styles.footerGrid}>
          <div>
            <h3>Gabriella Arruda</h3>
            <p>Nutricionista CRN: [Completar]</p>
            <p>Especialista em Nutrição Clínica e Saúde da Mulher</p>
          </div>
          <div>
            <h3>📞 Contato</h3>
            <a href="tel:+558199338117">(81) 99933-8117</a>
            <a href="mailto:gabriellaarrudanutri@gmail.com">gabriellaarrudanutri@gmail.com</a>
            <p>📍 Praça Casa Forte, 412 - Recife, PE</p>
          </div>
          <div>
            <h3>⏰ Horário</h3>
            <p>Terça à Sexta: 9h às 18h</p>
            <p>Sábado: 9h às 14h</p>
            <p>Domingo e Segunda: Fechado</p>
          </div>
        </div>
        <div className={styles.footerBottom}>
          <p>© 2026 Gabriella Arruda. Todos os direitos reservados.</p>
        </div>
      </footer>

      {/* WHATSAPP BOTÃO */}
      <button className={styles.whatsappBtn} onClick={() => handleWhatsApp()}>
        💬
      </button>
    </div>
  )
}
