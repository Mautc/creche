import { useState, useEffect } from "react";

import "../styles/header.css";
import "../styles/utility.css";
import "../styles/hero.css";
import "../styles/solution.css";
import "../styles/testimonials.css";
import "../styles/pricing.css";
import "../styles/contact.css";
import "../styles/footer.css";

import Close from "../assets/close.svg";
import Menu from "../assets/menu.svg";
import Paw from "../assets/paw.svg";
import Bath from "../assets/bath.svg";
import Shop from "../assets/shop.svg";
import PetHero from "../assets/paw-soft.svg";

import Star from "../assets/star.svg";
import VoidStar from "../assets/void-star.svg";
import Check from "../assets/check.svg";
import Tutor1 from "../assets/images/tutor1.jpg";
import Tutor2 from "../assets/images/tutor2.jpg";
import Tutor3 from "../assets/images/tutor3.jpg";
import Tutor4 from "../assets/images/tutor4.jpg";

import Button from "../components/Button";
import Card from "../components/Card";
import TestimonialCard from "../components/TestimonialCard";
import Footer from "../components/Footer";

export default function Home() {
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");

  useEffect(() => {
    const html = document.querySelector("html");
    if (html) {
      html.style.overflow = showMobileMenu ? "hidden" : "auto";
    }
  }, [showMobileMenu]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");

    try {
      const response = await fetch("/api/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, message }),
      });

      if (!response.ok) {
        const body = await response.json().catch(() => ({}));
        throw new Error(body.error ?? "Erro ao enviar mensagem.");
      }

      setStatus("success");
      setEmail("");
      setMessage("");
    } catch {
      setStatus("error");
    }
  }

  return (
    <>
      <header className="container py-sm">
        <nav className="flex items-center justify-between">
          <div className="brand">
            <img src="/logo.svg" alt="Patas Felizes" width={42} height={42} />
            <span className="brand-name">
              Patas <span>Felizes</span>
            </span>
          </div>

          <div className="desktop-only">
            <ul className="flex gap-1">
              <li>
                <a href="#">Home</a>
              </li>
              <li>
                <a href="#solution">Serviços</a>
              </li>
              <li>
                <a href="#testimonials">Avaliações</a>
              </li>
              <li>
                <a href="#pricing">Planos</a>
              </li>
              <li>
                <a href="#contact">Contato</a>
              </li>
            </ul>
          </div>

          <div className="desktop-only">
            <div className="flex items-center">
              <a className="reverse-color ml-lg" href="#contact">
                Login
              </a>
              <Button text="Agendar" />
            </div>
          </div>

          <div className="mobile-menu">
            {showMobileMenu ? (
              <div className="mobile-menu-content">
                <div className="container flex">
                  <ul>
                    <li>
                      <a onClick={() => setShowMobileMenu(false)} href="#">
                        Home
                      </a>
                    </li>
                    <li>
                      <a
                        onClick={() => setShowMobileMenu(false)}
                        href="#solution"
                      >
                        Serviços
                      </a>
                    </li>
                    <li>
                      <a
                        onClick={() => setShowMobileMenu(false)}
                        href="#testimonials"
                      >
                        Avaliações
                      </a>
                    </li>
                    <li>
                      <a
                        onClick={() => setShowMobileMenu(false)}
                        href="#pricing"
                      >
                        Planos
                      </a>
                    </li>
                    <li>
                      <a
                        onClick={() => setShowMobileMenu(false)}
                        href="#contact"
                      >
                        Contato
                      </a>
                    </li>
                  </ul>
                  <span
                    onClick={() => setShowMobileMenu(!showMobileMenu)}
                    className="btn-wrapper"
                  >
                    <img src={Close} alt="Fechar menu" width={24} height={24} />
                  </span>
                </div>
              </div>
            ) : (
              <span
                onClick={() => setShowMobileMenu(!showMobileMenu)}
                className="btn-wrapper"
              >
                <img src={Menu} alt="Abrir menu" width={24} height={24} />
              </span>
            )}
          </div>
        </nav>
      </header>

      <section id="hero">
        <div className="container content">
          <p className="eyebrow desktop-only">Cuidado, carinho e diversão</p>

          <h1>
            A segunda casa do seu melhor amigo, com{" "}
            <span>muito amor e diversão.</span>
          </h1>

          <p>
            Creche, hospedagem, banho &amp; tosa e pet shop completo. Seu pet
            brinca, socializa e é cuidado o dia todo por uma equipe que ama
            animais tanto quanto você.
          </p>

          <div className="flex gap-1">
            <span>
              <Button text="Agendar avaliação" />
            </span>
            <span className="desktop-only">
              <a href="#pricing">
                <Button text="Conhecer planos" secondary />
              </a>
            </span>
          </div>
        </div>

        <img className="pet-hero" src={PetHero} alt="" aria-hidden="true" />
      </section>

      <section className="container" id="solution">
        <header>
          <span className="eyebrow">Por que escolher a Patas Felizes?</span>
          <h2>Tudo que seu pet precisa em um só lugar</h2>
          <p>
            Da recreação ao banho, da hospedagem ao pet shop — a{" "}
            <strong>Patas Felizes</strong> cuida do seu melhor amigo com amor,
            segurança e profissionais especializados.
          </p>
        </header>

        <div className="even-columns">
          <Card
            icon={Paw}
            title="Creche & Recreação"
            description="Espaço amplo e seguro para seu pet brincar, socializar e gastar energia o dia todo, sempre com supervisão profissional."
          />
          <Card
            icon={Bath}
            title="Banho & Tosa"
            description="Banho relaxante, tosa higiênica e estética com produtos hipoalergênicos e profissionais que tratam seu pet com carinho."
          />
          <Card
            icon={Shop}
            title="Pet Shop Completo"
            description="Ração, petiscos, brinquedos e acessórios das melhores marcas, com entrega rápida e direto na porta da sua casa."
          />
        </div>
      </section>

      <section id="testimonials">
        <header>
          <p className="eyebrow desktop-only">O que dizem os tutores</p>
          <h2>Tutores que confiam na gente</h2>
          <p>
            Quem deixa o pet aqui, volta sempre. Veja o que os tutores falam
            sobre a experiência Patas Felizes.
          </p>
        </header>

        <section className="carousel">
          <div className="carousel-content">
            <TestimonialCard
              image={Tutor1}
              testimony="Minha Mel ama a creche! Volta cansada e feliz todo dia. A equipe ainda manda fotos e isso me deixa super tranquila."
              name="Marina Souza"
              role="Tutora da Mel"
              stars={5}
              starIcon={Star}
              voidStarIcon={VoidStar}
            />
            <TestimonialCard
              image={Tutor2}
              testimony="O banho & tosa é impecável. O Thor sai cheiroso, lindo e calminho. Atendimento atencioso do começo ao fim."
              name="Carla Mendes"
              role="Tutora do Thor"
              stars={5}
              starIcon={Star}
              voidStarIcon={VoidStar}
            />
            <TestimonialCard
              image={Tutor3}
              testimony="Viajei tranquilo deixando a Nina na hospedagem. Recebi atualizações todos os dias. Confiança total na equipe!"
              name="Rafael Lima"
              role="Tutor da Nina"
              stars={4}
              starIcon={Star}
              voidStarIcon={VoidStar}
            />
            <TestimonialCard
              image={Tutor4}
              testimony="O Bidu era tímido e hoje socializa com todo mundo na creche. A diferença no comportamento dele foi enorme."
              name="Ana Beatriz"
              role="Tutora do Bidu"
              stars={5}
              starIcon={Star}
              voidStarIcon={VoidStar}
            />
            <TestimonialCard
              image={Tutor1}
              testimony="Minha Mel ama a creche! Volta cansada e feliz todo dia. A equipe ainda manda fotos e isso me deixa super tranquila."
              name="Marina Souza"
              role="Tutora da Mel"
              stars={5}
              starIcon={Star}
              voidStarIcon={VoidStar}
            />
            <TestimonialCard
              image={Tutor2}
              testimony="O banho & tosa é impecável. O Thor sai cheiroso, lindo e calminho. Atendimento atencioso do começo ao fim."
              name="Carla Mendes"
              role="Tutora do Thor"
              stars={5}
              starIcon={Star}
              voidStarIcon={VoidStar}
            />
          </div>
        </section>
      </section>

      <section id="pricing" className="container">
        <header>
          <p className="eyebrow desktop-only">Planos de creche</p>
          <h2>Escolha o plano ideal para o seu pet</h2>
        </header>

        <section className="even-columns">
          <div className="pricing-card">
            <span className="plan">
              <h3>Day Care</h3>
              <p>Para o pet que vai à creche de vez em quando.</p>
            </span>
            <span className="price">
              <h2>R$ 149,90</h2>
              <p>/mês</p>
            </span>
            <Button text="Assinar plano" secondary />
            <span className="hr" />
            <span className="features">
              <img src={Check} alt="check" width={20} height={20} />
              <p>4 diárias de creche por mês</p>
            </span>
            <span className="features">
              <img src={Check} alt="check" width={20} height={20} />
              <p>Recreação supervisionada</p>
            </span>
            <span className="features">
              <img src={Check} alt="check" width={20} height={20} />
              <p>Relatório do dia</p>
            </span>
            <span className="features">
              <img src={Check} alt="check" width={20} height={20} />
              <p>Espaço climatizado</p>
            </span>
          </div>

          <div className="pricing-card premium">
            <span className="bonus">
              <p>MAIS ESCOLHIDO</p>
            </span>
            <span className="plan">
              <h3>Pet Feliz</h3>
              <p>Para quem vai à creche várias vezes na semana.</p>
            </span>
            <span className="price">
              <h2>R$ 399,90</h2>
              <p>/mês</p>
            </span>
            <Button text="Assinar plano" />
            <span className="hr" />
            <span className="features">
              <img src={Check} alt="check" width={20} height={20} />
              <p>16 diárias de creche por mês</p>
            </span>
            <span className="features">
              <img src={Check} alt="check" width={20} height={20} />
              <p>Recreação + socialização</p>
            </span>
            <span className="features">
              <img src={Check} alt="check" width={20} height={20} />
              <p>Banho quinzenal incluso</p>
            </span>
            <span className="features">
              <img src={Check} alt="check" width={20} height={20} />
              <p>Relatório diário com fotos</p>
            </span>
          </div>

          <div className="pricing-card">
            <span className="plan">
              <h3>Premium VIP</h3>
              <p>Cuidado completo e exclusivo, todos os dias.</p>
            </span>
            <span className="price">
              <h2>R$ 799,90</h2>
              <p>/mês</p>
            </span>
            <Button text="Assinar plano" secondary />
            <span className="hr" />
            <span className="features">
              <img src={Check} alt="check" width={20} height={20} />
              <p>Diárias ilimitadas (seg. a sex.)</p>
            </span>
            <span className="features">
              <img src={Check} alt="check" width={20} height={20} />
              <p>Banho semanal incluso</p>
            </span>
            <span className="features">
              <img src={Check} alt="check" width={20} height={20} />
              <p>Leva e traz (transporte pet)</p>
            </span>
            <span className="features">
              <img src={Check} alt="check" width={20} height={20} />
              <p>Acompanhamento veterinário</p>
            </span>
          </div>
        </section>
      </section>

      <section id="contact" className="container">
        <header className="contact-header">
          <p className="eyebrow">Fale com a gente</p>
          <h2>Quer agendar uma visita?</h2>
          <span>
            <p>
              Entre em contato e nossa equipe vai te ajudar a encontrar o melhor
              cuidado para o seu pet — seja uma avaliação, dúvida sobre os planos
              ou agendamento de banho &amp; tosa.
            </p>
          </span>
        </header>

        <form className="contact-form" onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Seu melhor e-mail"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <textarea
            placeholder="Conte pra gente: nome e porte do seu pet, e o que você precisa (creche, banho & tosa, hospedagem...)."
            rows={4}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            required
          />
          <Button
            text={status === "loading" ? "Enviando..." : "Enviar mensagem"}
          />

          {status === "success" && (
            <p className="form-feedback success">
              Mensagem enviada com sucesso! Em breve entraremos em contato. 🐾
            </p>
          )}
          {status === "error" && (
            <p className="form-feedback error">
              Erro ao enviar. Tente novamente.
            </p>
          )}
        </form>
      </section>

      <Footer />
    </>
  );
}
