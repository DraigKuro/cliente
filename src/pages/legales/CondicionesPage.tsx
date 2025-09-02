import React from "react";
import Layout from "../../components/Layout";

const CondicionesPage: React.FC = () => (
  <Layout>
    <div className="condiciones-page">
      <h1>Términos y Condiciones</h1>

      <section>
        <h2>Objeto y aceptación:</h2>
        <p>
          Al usar la web y realizar pedidos, el usuario acepta estas condiciones.
        </p>
      </section>

      <section>
        <h2>Proceso de pedido:</h2>
        <ul>
          <li>Selección de productos del menú</li>
          <li>Confirmación del pedido</li>
          <li>Pago online o en mesa según corresponda</li>
        </ul>
      </section>

      <section>
        <h2>Confirmación y pago:</h2>
        <p>
          Los pedidos se consideran confirmados una vez recibido el pago o validada la autorización en mesa.
        </p>
      </section>

      <section>
        <h2>Entrega o consumo:</h2>
        <p>
          Los pedidos se entregan según lo indicado en la web: para consumo en mesa dentro del restaurante o para llevar.
        </p>
      </section>

      <section>
        <h2>Cancelaciones y devoluciones:</h2>
        <p>
          Se pueden modificar o cancelar pedidos antes de la confirmación de cocina. Una vez iniciado el proceso de preparación, no se aceptan cancelaciones.
        </p>
      </section>

      <section>
        <h2>Responsabilidad:</h2>
        <p>
          El restaurante no se responsabiliza de incidencias derivadas de información incorrecta proporcionada por el usuario o de problemas técnicos externos a la web.
        </p>
      </section>

      <section>
        <h2>Modificaciones:</h2>
        <p>
          El restaurante se reserva el derecho a modificar estas condiciones, avisando a los usuarios mediante la web.
        </p>
      </section>
    </div>
  </Layout>
);

export default CondicionesPage;