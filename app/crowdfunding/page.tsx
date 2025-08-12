
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import {loadFunding} from "../../lib/queries";
import { sanityClient } from "../../lib/sanity.client";

export const revalidate = 60;

export default async function Crowdfunding(){
  const data = await sanityClient.fetch(loadFunding);
  return (
    <>
      <Navbar/>
      <main className="py-14">
        <div className="container">
          <span className="badge">CROWDFUNDING • DEMO</span>
          <h1 className="text-3xl mt-2 mb-3">Inversiones Inmobiliarias — Pilotos</h1>
          <p className="text-muted mb-6">Exploramos un modelo para invertir en vivienda urbana en Bogotá: desde fracciones hasta unidad completa.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {data?.map((p:any)=>(
              <article key={p._id} className="card overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.imageUrl} alt={p.title}/>
                <div className="p-4">
                  <h3 className="font-semibold">{p.title}</h3>
                  <div className="grid grid-cols-3 gap-2 mt-2 text-center text-sm">
                    <div className="bg-panel border border-border rounded-xl p-2"><strong>${"{"+`p.meta`} MM</strong><br/>Meta</div>
                    <div className="bg-panel border border-border rounded-xl p-2"><strong>{p.plazo} meses</strong><br/>Plazo</div>
                    <div className="bg-panel border border-border rounded-xl p-2"><strong>{p.retorno}%</strong><br/>Retorno</div>
                  </div>
                  <p className="text-muted mt-3">{p.zona}</p>
                </div>
              </article>
            ))}
          </div>
          <p className="text-muted mt-4">*Datos referenciales para demo. No constituyen oferta pública.</p>
        </div>
      </main>
      <Footer/>
    </>
  )
}
