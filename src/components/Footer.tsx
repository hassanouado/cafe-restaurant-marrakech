import Link from "next/link";
import { Facebook, MapPin, Phone, Clock } from "lucide-react";

export default function Footer({ dict }: { dict: any }) {
    return (
        <footer style={{ backgroundColor: "var(--color-dark)", color: "var(--color-cream)", padding: "4rem 0" }}>
            <div className="container">
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "2rem" }}>

                    {/* Brand & Info */}
                    <div>
                        <h3 style={{ color: "var(--color-ochre)", marginBottom: "1rem" }}>Cafe Traditionnel</h3>
                        <p style={{ marginBottom: "1rem", lineHeight: "1.6" }}>
                            06, Rue Sidi Mimoune,<br />
                            Place Yousef Ben Tchfine,<br />
                            Marrakesh 40000
                        </p>
                        <a href="tel:0670882980" style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.5rem" }}>
                            <Phone size={18} /> 0670-882980
                        </a>
                        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                            <Clock size={18} /> 11:30 - 23:00
                        </div>
                    </div>

                    {/* Links */}
                    <div>
                        <h4 style={{ color: "var(--color-ochre)", marginBottom: "1rem" }}>{dict.common.menu}</h4>
                        <ul style={{ listStyle: "none" }}>
                            <li style={{ marginBottom: "0.5rem" }}><Link href="#about">{dict.about.title}</Link></li>
                            <li style={{ marginBottom: "0.5rem" }}><Link href="#menu">{dict.common.menu}</Link></li>
                            <li style={{ marginBottom: "0.5rem" }}><Link href="#reviews">{dict.common.reviews}</Link></li>
                        </ul>
                    </div>

                    {/* Social & Legal */}
                    <div>
                        <h4 style={{ color: "var(--color-ochre)", marginBottom: "1rem" }}>Suivez-nous</h4>
                        <a href="#" style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", marginBottom: "1rem" }}>
                            <Facebook size={24} /> Facebook
                        </a>
                        <p style={{ fontSize: "0.875rem", opacity: 0.7 }}>
                            &copy; {new Date().getFullYear()} Cafe Traditionnel.<br />
                            Tous droits réservés.
                        </p>
                    </div>

                </div>
            </div>
        </footer>
    );
}
