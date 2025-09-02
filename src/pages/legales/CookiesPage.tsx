import React from "react";
import Layout from "../../components/Layout";
import { useTableContext } from "../../context/TableContext";

const CookiesPage: React.FC = () => {
  const { restaurant } = useTableContext();

  return (
    <Layout>
      <div className="cookies-page">
        <h1>Política de Cookies</h1>

        <section>
          <h2>¿Qué son las cookies?</h2>
          <p>
            Las cookies son pequeños archivos que se descargan en su dispositivo al acceder a nuestra web para mejorar la experiencia de navegación.
          </p>
        </section>

        <section>
          <h2>Tipos de cookies utilizadas</h2>
          <ul>
            <li><strong>Cookies técnicas:</strong> necesarias para el correcto funcionamiento de la web.</li>
            <li><strong>Cookies de preferencias:</strong> recuerdan sus preferencias y configuraciones.</li>
            <li><strong>Cookies de análisis:</strong> nos permiten conocer el uso de la web y mejorar su rendimiento.</li>
          </ul>
        </section>

        <section>
          <h2>Gestión de cookies</h2>
          <p>
            Puede configurar su navegador para aceptar, rechazar o eliminar cookies. Tenga en cuenta que deshabilitar ciertas cookies puede afectar la funcionalidad de la web.
          </p>
        </section>

        <section>
          <h2>Contacto</h2>
          <p>
            Para cualquier consulta sobre nuestra política de cookies, puede enviarnos un correo a <strong>{restaurant?.email || "email@restaurante.com"}</strong>.
          </p>
        </section>
      </div>
    </Layout>
  );
};

export default CookiesPage;
