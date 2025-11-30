import { MapPin, Phone, Clock, ExternalLink } from "lucide-react";
import OpenStatus from "./OpenStatus";

export default function Contact({ dict }: { dict: any }) {
    return (
        <section id="contact" style={{ padding: "6rem 0", backgroundColor: "var(--color-sand)" }}>
            <div className="container">
                <h2 style={{
                    textAlign: "center",
                    color: "var(--color-terracotta)",
                    marginBottom: "3rem",
                    fontSize: "2.5rem"
                }}>
                    {dict.common.contact}
                </h2>

                <div style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
                    gap: "4rem",
                    alignItems: "start"
                }}>
                    {/* Info */}
                    <div>
                        <div style={{ marginBottom: "2rem" }}>
                            <h3 style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "1rem", color: "var(--color-dark)" }}>
                                <MapPin className="text-terracotta" /> Adresse
                            </h3>
                            <p style={{ fontSize: "1.1rem", lineHeight: "1.6" }}>
                                06, Rue Sidi Mimoune,<br />
                                Place Yousef Ben Tchfine,<br />
                                Marrakesh 40000
                            </p>
                            <p style={{ marginTop: "0.5rem", fontSize: "0.9rem", color: "#666" }}>
                                Code Plus: J2C5+72 Marrakech
                            </p>
                            <a
                                href="https://maps.google.com/?q=Cafe+Restaurant+Traditionnel+Marrakech"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn btn-outline"
                                style={{ marginTop: "1rem" }}
                            >
                                {dict.hero.cta_map} <ExternalLink size={16} style={{ marginLeft: "0.5rem" }} />
                            </a>
                        </div>

                        <div style={{ marginBottom: "2rem" }}>
                            <h3 style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "1rem", color: "var(--color-dark)" }}>
                                <Phone className="text-terracotta" /> Téléphone
                            </h3>
                            <a href="tel:0670882980" style={{ fontSize: "1.2rem", fontWeight: "bold", color: "var(--color-terracotta)" }}>
                                0670-882980
                            </a>
                        </div>

                        <div>
                            <h3 style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "1rem", color: "var(--color-dark)" }}>
                                <Clock className="text-terracotta" /> Horaires
                            </h3>
                            <p style={{ fontSize: "1.1rem" }}>
                                11:30 - 23:00 <OpenStatus dict={dict} />
                            </p>
                        </div>
                    </div>

                    {/* Map */}
                    <div style={{
                        height: "400px",
                        backgroundColor: "#eee",
                        borderRadius: "var(--radius-md)",
                        overflow: "hidden",
                        boxShadow: "0 4px 10px rgba(0,0,0,0.1)"
                    }}>
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3397.044422405345!2d-7.9922!3d31.6258!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzHCsDM3JzMyLjkiTiA3wrA1OSczMS45Ilc!5e0!3m2!1sen!2sma!4v1620000000000!5m2!1sen!2sma"
                            width="100%"
                            height="100%"
                            style={{ border: 0 }}
                            allowFullScreen
                            loading="lazy"
                        ></iframe>
                    </div>
                </div>
            </div>
        </section>
    );
}
