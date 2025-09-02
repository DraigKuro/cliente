import React from "react";
import Layout from "../../components/Layout";
import { useTableContext } from "../../context/TableContext";

const PrivacidadPage: React.FC = () => {
  const { restaurant } = useTableContext();

  return (
    <Layout>
      <div className="privacidad-page">
        <h1>Política de Privacidad</h1>

        <section>
          <h2>Datos recogidos:</h2>
          <ul>
            <li>Información sobre pedidos</li>
            <li>Cookies y datos de navegación</li>
          </ul>
          <p>No se solicitarán ni almacenarán datos personales de usuario ni se gestionarán cuentas de usuario.</p>
        </section>

        <section>
          <h2>Finalidad del tratamiento:</h2>
          <ul>
            <li>Gestionar los pedidos y reservas</li>
            <li>Contactar con clientes para confirmaciones o incidencias</li>
            <li>Mejorar el servicio y la experiencia de usuario</li>
          </ul>
        </section>

        <section>
          <h2>Legitimación:</h2>
          <p>
            Los datos se recogen mediante el consentimiento del usuario o en el marco de la relación contractual de pedidos o reservas.
          </p>
        </section>

        <section>
          <h2>Destinatarios:</h2>
          <p>
            Los datos pueden ser compartidos con proveedores de servicios necesarios para cumplir el pedido (plataformas de pago, delivery, etc.).
          </p>
        </section>

        <section>
          <h2>Derechos del usuario:</h2>
          <p>
            El usuario puede ejercer los derechos de acceso, rectificación, supresión, portabilidad y oposición enviando un correo a <strong>{restaurant?.email || "email@restaurante.com"}</strong>.
          </p>
        </section>

        <section>
          <h2>Seguridad:</h2>
          <p>
            Se adoptan medidas técnicas y organizativas para proteger los datos personales frente a accesos no autorizados o pérdidas.
          </p>
        </section>

        <section>
          <h2>Cookies:</h2>
          <p>
            La web utiliza cookies para mejorar la experiencia del usuario. Se puede gestionar o desactivar su uso en la configuración del navegador.
          </p>
        </section>
      </div>
    </Layout>
  );
};

export default PrivacidadPage;
