
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ImageCard from "../components/ImageCard";

export default function Home(){
  return (
    <>
      <Navbar/>
      <main id="inicio">
        <section className="hero-bleed">
          <div className="hero-media">
            <img src="/images/hero.jpg" alt="Imagen destacada"/>
          </div>
        </section>

        <section id="proyectos" className="py-14">
          <div className="container">
            <h2 className="text-2xl mb-2">Proyectos</h2>
            <p className="text-muted mb-6">Arquitectura en escala de grises — al pasar el cursor, las imágenes recuperan color.</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              <ImageCard src="/images/p1.jpg" title="Vista entre árboles" desc="Imagen en escala de grises. Fotografía cortesía del cliente."/>
              <ImageCard src="/images/p2.jpg" title="Fachada principal" desc="Materialidad atemporal y proporciones sobrias."/>
              <ImageCard src="/images/p3.jpg" title="Contexto urbano" desc="Implantación y lectura de bordes."/>
            </div>
          </div>
        </section>

        <section id="contacto" className="py-14 border-t border-border">
          <div className="container">
            <h2 className="text-2xl mb-2">Contacto</h2>
            <p className="text-muted">Escríbenos por WhatsApp y conversemos tu proyecto.</p>
            <p><a className="link" href="https://wa.me/573043425343" target="_blank" rel="noopener">+57 304 342 5343</a></p>
          </div>
        </section>
      </main>
      <Footer/>
    </>
  )
}
