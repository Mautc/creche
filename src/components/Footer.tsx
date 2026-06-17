import Instagram from "../assets/instagram.svg";
import Facebook from "../assets/facebook.svg";
import Whatsapp from "../assets/whatsapp.svg";
import Youtube from "../assets/youtube.svg";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-content">
        <div className="footer-logo">
          <div className="brand">
            <img src="/logo.svg" alt="Patas Felizes" width={42} height={42} />
            <span className="brand-name">
              Patas <span>Felizes</span>
            </span>
          </div>

          <p>
            Onde seu pet é tratado como família.
            <br />
            Cuidado, carinho e diversão todos os dias.
          </p>

          <div className="social-icons">
            <img src={Instagram} alt="Instagram" />
            <img src={Facebook} alt="Facebook" />
            <img src={Whatsapp} alt="WhatsApp" />
            <img src={Youtube} alt="YouTube" />
          </div>
        </div>

        <div>
          <h3>Empresa</h3>

          <ul>
            <li>Sobre nós</li>
            <li>Nossa equipe</li>
            <li>Trabalhe conosco</li>
          </ul>
        </div>

        <div>
          <h3>Serviços</h3>

          <ul>
            <li>Creche & Recreação</li>
            <li>Banho & Tosa</li>
            <li>Hospedagem</li>
            <li>Pet Shop</li>
          </ul>
        </div>

        <div>
          <h3>Suporte</h3>

          <ul>
            <li>Central de Ajuda</li>
            <li>Agendamento</li>
            <li>Política de Saúde</li>
            <li>Fale Conosco</li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 Patas Felizes. Todos os direitos reservados.</p>
      </div>
    </footer>
  );
}
