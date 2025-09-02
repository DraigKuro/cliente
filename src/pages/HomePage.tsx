import { useState, useEffect } from 'react';
import Layout from '../components/Layout';
import BannerRotativo from '../components/BannerRotativo';
import BodySection from '../components/BodySection';
import { useTableContext } from '../context/TableContext';
import { promotionApi } from '../api/promotionApi';

import '../styles/HomePage.css';

function HomePage() {
    const { nombre: mesaNombre } = useTableContext();
    const [imagenesBanner, setImagenesBanner] = useState<string[]>([]);

    useEffect(() => {
        const fetchPromotions = async () => {
            try {
                const promotions = await promotionApi.getAll();
                const urls = promotions
                    .map(p => p.imagen)
                    .filter(Boolean) as string[];
                setImagenesBanner(urls);
            } catch (err) {
                console.error("Error al cargar promociones:", err);
            }
        };

        fetchPromotions();
    }, []);

    return (
        <Layout>
            <BannerRotativo imagenes={imagenesBanner} />
            <BodySection className="homepage-box" style={{ flexDirection: 'column' }}>
                <div className="homepage-flex">
                    <div className="resumen-box">
                        <h3>Resumen de pedido - Mesa #{mesaNombre || '-'}</h3>
                        <div className="pedido-resumen">
                        </div>
                    </div>
                    <div className="acciones-box">
                        <h3>Servicios en mesa</h3>
                        <div className="servicios-btns">
                            <button className="servicio-btn">Llamar camarero</button>
                            <button className="pedido-btn pagar">Pagar la cuenta</button>
                        </div>
                    </div>
                </div>
            </BodySection>
        </Layout>
    );
}

export default HomePage;
