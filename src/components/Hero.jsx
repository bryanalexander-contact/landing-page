export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <h2>Tu producto, más brillante que nunca ✨</h2>
        <p>
          Lanza tu proyecto al siguiente nivel con una landing moderna, rápida y adaptable a cualquier dispositivo.
        </p>

        <div className="hero-buttons">
          <button className="btn-primary">Comenzar ahora</button>

          {/* botón de descarga */}
          <a href="/brochure.pdf" download className="btn-secondary">
            📥 Descargar brochure
          </a>
        </div>
      </div>
    </section>
  );
}
