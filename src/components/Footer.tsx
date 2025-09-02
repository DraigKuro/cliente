import React from "react";
import { useNavigate } from "react-router-dom";
import { siInstagram, siFacebook, siTiktok, siX, siVisa, siMastercard, siApplepay, siGooglepay } from "simple-icons/icons";
import { useTableContext } from "../context/TableContext";
import type { Restaurant } from "../types/restaurant";

import "../styles/Footer.css";

interface FooterProps {
    restaurant?: Restaurant | null;
}

const Footer: React.FC<FooterProps> = ({ restaurant }) => {
    const navigate = useNavigate();
    const { uid } = useTableContext();

    if (!restaurant) return null;

    const logoUrl = restaurant.logoUrl || "";

    const socialLinks = {
        instagram: restaurant.socialLinks?.instagram?.enabled ? restaurant.socialLinks.instagram.url : "",
        facebook: restaurant.socialLinks?.facebook?.enabled ? restaurant.socialLinks.facebook.url : "",
        tiktok: restaurant.socialLinks?.tiktok?.enabled ? restaurant.socialLinks.tiktok.url : "",
        x: restaurant.socialLinks?.twitter?.enabled ? restaurant.socialLinks.twitter.url : "",
    };

    const handleNavigate = (path: string) => {
        navigate(`/mesa/${uid}/${path}`);
    };

    const handleExternalLink = (e: React.MouseEvent<HTMLAnchorElement>, url: string) => {
        e.preventDefault();
        e.stopPropagation();
        if (url) {
            window.open(url, "_blank", "noopener,noreferrer");
        }
    };

    return (
        <footer className="footer">
            <div className="footer-content footer-groups">
                <div className="footer-group">
                    <div className="footer-section footer-brand">
                        {logoUrl && <img src={logoUrl} alt={restaurant.name || "Logo"} className="footer-logo-img" />}
                        <span className="footer-logo">{restaurant.name || "Restaurante Local"}</span>
                    </div>
                    <div className="footer-section footer-hours">
                        <div>Horario:</div>
                        <div>{restaurant.openingHours?.open || "12:00"} – {restaurant.openingHours?.close || "23:00"}</div>
                        <div className="footer-hours-note">* Festivos consultar RRSS</div>
                    </div>
                </div>

                <div className="footer-group">
                    <div className="footer-section footer-menu">
                        <button className="footer-link-btn" onClick={() => handleNavigate("menu")}>Ver menú (PDF)</button>
                    </div>
                    <div className="footer-section footer-legal">
                        <button className="footer-link-btn" onClick={() => handleNavigate("legales/aviso-legal")}>Aviso legal</button>
                        <button className="footer-link-btn" onClick={() => handleNavigate("legales/privacidad")}>Privacidad</button>
                        <button className="footer-link-btn" onClick={() => handleNavigate("legales/cookies")}>Cookies</button>
                        <button className="footer-link-btn" onClick={() => handleNavigate("legales/condiciones")}>Condiciones</button>
                    </div>
                    <div className="footer-section footer-accesibilidad">
                        <button className="footer-link-btn" onClick={() => handleNavigate("info/contacto-incidencias")}>Contacto incidencias</button>
                    </div>
                </div>

                <div className="footer-group">
                    <div className="footer-section footer-social">
                        <span>Síguenos:</span>
                        {[
                            { name: "instagram", url: socialLinks.instagram, icon: siInstagram },
                            { name: "facebook", url: socialLinks.facebook, icon: siFacebook },
                            { name: "tiktok", url: socialLinks.tiktok, icon: siTiktok },
                            { name: "x", url: socialLinks.x, icon: siX }
                        ]
                            .filter(s => s.url)
                            .map(s => (
                                <a
                                    key={s.name}
                                    href={s.url}
                                    onClick={(e) => handleExternalLink(e, s.url)}
                                    aria-label={s.name.charAt(0).toUpperCase() + s.name.slice(1)}
                                    className="footer-social-icon"
                                >
                                    <span
                                        className="footer-icon"
                                        dangerouslySetInnerHTML={{ __html: s.icon.svg.replace('<svg', `<svg fill='#${s.icon.hex}'`) }}
                                    />
                                </a>
                            ))}
                    </div>

                    <div className="footer-section footer-pago">
                        <span style={{ marginRight: '0.7rem' }}>Aceptamos:</span>
                        <span className="footer-pago-icons">
                            <span className="footer-icon" dangerouslySetInnerHTML={{ __html: siVisa.svg.replace('<svg', `<svg fill='#${siVisa.hex}'`) }} />
                            <span className="footer-icon" dangerouslySetInnerHTML={{ __html: siMastercard.svg.replace('<svg', `<svg fill='#${siMastercard.hex}'`) }} />
                            <span className="footer-icon" dangerouslySetInnerHTML={{ __html: siApplepay.svg.replace('<svg', `<svg fill='#${siApplepay.hex}'`) }} />
                            <span className="footer-icon" dangerouslySetInnerHTML={{ __html: siGooglepay.svg.replace('<svg', `<svg fill='#${siGooglepay.hex}'`) }} />
                        </span>
                    </div>
                </div>
            </div>

            <div className="footer-bottom">
                <span className="footer-copyright">
                    © 2025 {restaurant.name || "Restaurante XYZ"}.
                </span>
            </div>
        </footer>
    );
};

export default Footer;