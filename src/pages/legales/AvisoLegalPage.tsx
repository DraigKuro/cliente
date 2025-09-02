import React from "react";
import Layout from "../../components/Layout";
import { useTableContext } from "../../context/TableContext";

const AvisoLegalPage: React.FC = () => {
  const { restaurant } = useTableContext();

  return (
    <Layout>
      <div className="aviso-legal-page">
        <h1>Aviso Legal</h1>

        <section>
          <h2>Titular de la web:</h2>
          <p>Restaurante <strong>{restaurant?.name}</strong></p>
          <p>CIF/NIF: <strong>{restaurant?.cif}</strong></p>
          <p>Dirección: <strong>{restaurant?.address}</strong></p>
          <p>Correo electrónico: <strong>{restaurant?.email}</strong></p>
          <p>Teléfono: <strong>{restaurant?.phone}</strong></p>
        </section>

        <section>
          <h2>Objeto de la web:</h2>
          <p>
            Esta página web tiene como finalidad proporcionar información sobre nuestro restaurante, mostrar el menú, permitir realizar pedidos para consumo en mesa o para llevar y gestionar la comunicación con los clientes.
          </p>
        </section>

        <section>
          <h2>Propiedad intelectual:</h2>
          <p>
            Todo el contenido de la web (textos, imágenes, logos, diseño) está protegido por derechos de propiedad intelectual. Queda prohibida su reproducción total o parcial sin autorización expresa.
          </p>
        </section>

        <section>
          <h2>Responsabilidad:</h2>
          <p>
            El restaurante no se hace responsable de errores en la información publicada, problemas de funcionamiento de la web o daños derivados del uso de enlaces externos.
          </p>
        </section>

        <section>
          <h2>Jurisdicción aplicable:</h2>
          <p>
            Cualquier disputa relacionada con esta web se regirá por la legislación española y se resolverá en los tribunales de <strong>{restaurant?.city || "Ciudad"}</strong>.
          </p>
        </section>
      </div>
    </Layout>
  );
};

export default AvisoLegalPage;
