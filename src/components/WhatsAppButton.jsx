import './WhatsAppButton.css';

function WhatsAppButton() {
  const demoNumber = "919999999999";

  const message = "Hello! I would like to know more about ORO & OLIVE.";

  const whatsappLink = `https://wa.me/${demoNumber}?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={whatsappLink}
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-button"
      aria-label="Contact us on WhatsApp"
    >
      WhatsApp
    </a>
  );
}

export default WhatsAppButton;