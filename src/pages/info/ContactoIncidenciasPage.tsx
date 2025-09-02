import React, { useState } from "react";
import Layout from "../../components/Layout";
import { useTableContext } from "../../context/TableContext";
import { incidenciaApi } from "../../api/incidenciaApi";

import "../../styles/ContactoIncidenciasPage.css";

const ContactoIncidenciasPage: React.FC = () => {
  const { restaurant } = useTableContext();

  const [form, setForm] = useState({
    nombre: "",
    email: "",
    telefono: "",
    asunto: "",
    mensaje: "",
  });
  const [enviado, setEnviado] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    try {
      await incidenciaApi.create(form);
      setEnviado(true);
      setForm({
        nombre: "",
        email: "",
        telefono: "",
        asunto: "",
        mensaje: "",
      });
    } catch (err) {
      console.error(err);
      setError("Hubo un problema al enviar tu mensaje. Inténtalo de nuevo.");
    }
  }

  return (
    <Layout>
      <div className="contacto-page">
        <h1>Contacto e Incidencias</h1>
        <p>
          En <strong>{restaurant?.name || "Restaurante"}</strong>, queremos
          asegurarnos de que tu experiencia sea satisfactoria. Si necesitas
          contactar con nosotros o reportar cualquier incidencia relacionada con
          tu pedido, reserva o servicio, puedes hacerlo a través de los
          siguientes canales:
        </p>

        <section>
          <h2>Formulario de Contacto</h2>
          <p>
            Completa el formulario con tus datos y mensaje, y nuestro equipo te
            responderá a la mayor brevedad posible.
          </p>
          {enviado ? (
            <p className="mensaje-enviado">
              ¡Mensaje enviado! Nos pondremos en contacto contigo pronto.
            </p>
          ) : (
            <form onSubmit={handleSubmit} className="contact-form">
              <div className="form-group">
                <label htmlFor="nombre">Nombre</label>
                <input
                  type="text"
                  id="nombre"
                  name="nombre"
                  value={form.nombre}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="email">Correo electrónico</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="telefono">Teléfono (opcional)</label>
                <input
                  type="tel"
                  id="telefono"
                  name="telefono"
                  value={form.telefono}
                  onChange={handleChange}
                />
              </div>
              <div className="form-group">
                <label htmlFor="asunto">Asunto</label>
                <input
                  type="text"
                  id="asunto"
                  name="asunto"
                  value={form.asunto}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="mensaje">Mensaje</label>
                <textarea
                  id="mensaje"
                  name="mensaje"
                  value={form.mensaje}
                  onChange={handleChange}
                  rows={4}
                  required
                />
              </div>
              {error && <p className="error">{error}</p>}
              <button type="submit" className="btn-enviar">
                Enviar
              </button>
            </form>
          )}
        </section>

        <section>
          <h2>Teléfono y Correo Electrónico</h2>
          <p>
            Teléfono de contacto:{" "}
            <strong>{restaurant?.phone || "No disponible"}</strong>
          </p>
          <p>
            Correo electrónico:{" "}
            <strong>{restaurant?.email || "No disponible"}</strong>
          </p>
          <p>
            Nuestro horario de atención telefónica y por correo electrónico es
            de{" "}
            <strong>
              {restaurant?.openingHours?.open || "12:00"} –{" "}
              {restaurant?.openingHours?.close || "23:00"}
            </strong>
            , de lunes a domingo.
          </p>
        </section>

        <section>
          <h2>Incidencias en Pedidos</h2>
          <p>
            Si has experimentado algún problema con tu pedido, incluyendo
            errores en productos, cantidades, facturación o retrasos, por favor
            contáctanos de inmediato. Te ayudaremos a resolverlo según las
            políticas del restaurante.
          </p>
        </section>

        <section>
          <h2>Reclamaciones y Devoluciones</h2>
          <p>
            Las solicitudes de reclamación o devolución se gestionarán de
            acuerdo con la normativa vigente y la política interna de cada
            restaurante. Nuestro equipo revisará cada caso y te indicará los
            pasos a seguir.
          </p>
        </section>

        <section>
          <h2>Privacidad</h2>
          <p>
            Todos los datos que nos proporciones se usarán exclusivamente para
            responder a tus consultas o incidencias y se tratarán de acuerdo con
            la política de privacidad vigente.
          </p>
        </section>
      </div>
    </Layout>
  );
};

export default ContactoIncidenciasPage;
