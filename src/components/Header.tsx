"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { i18n, Locale } from "@/i18n-config";
import { Menu } from "lucide-react";
import { useState } from "react";
import ReservationModal from "./ReservationModal";

export default function Header({ dict, lang }: { dict: any; lang: Locale }) {
    const pathname = usePathname();
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const redirectedPathName = (locale: string) => {
        if (!pathname) return "/";
        const segments = pathname.split("/");
        segments[1] = locale;
        return segments.join("/");
    };

    return (
        <>
            <header style={{
                backgroundColor: "var(--color-cream)",
                boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
                position: "sticky",
                top: 0,
                zIndex: 100
            }}>
                <div className="container" style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    height: "80px"
                }}>
                    {/* Logo */}
                    <Link href={`/${lang}`} style={{ fontSize: "1.5rem", fontWeight: "bold", fontFamily: "var(--font-heading)", color: "var(--color-terracotta)" }}>
                        Cafe Traditionnel
                    </Link>

                    {/* Desktop Nav */}
                    <nav style={{ display: "flex", gap: "2rem", alignItems: "center" }} className="desktop-nav">
                        <Link href={`/${lang}#menu`}>{dict.common.menu}</Link>
                        <Link href={`/${lang}#about`}>{dict.about.title}</Link>
                        <Link href={`/${lang}#reviews`}>{dict.common.reviews}</Link>
                        <Link href={`/${lang}#contact`}>{dict.common.contact}</Link>

                        <div style={{ display: "flex", gap: "0.5rem" }}>
                            {i18n.locales.map((locale) => (
                                <Link
                                    key={locale}
                                    href={redirectedPathName(locale)}
                                    style={{
                                        fontWeight: lang === locale ? "bold" : "normal",
                                        color: lang === locale ? "var(--color-terracotta)" : "var(--color-text)",
                                        textTransform: "uppercase"
                                    }}
                                >
                                    {locale}
                                </Link>
                            ))}
                        </div>

                        <button onClick={() => setIsModalOpen(true)} className="btn btn-primary">
                            {dict.common.book}
                        </button>
                    </nav>

                    {/* Mobile Menu Toggle */}
                    <button
                        className="mobile-toggle"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        style={{ display: "none", background: "none", border: "none" }}
                    >
                        <Menu size={24} />
                    </button>
                </div>

                {/* Mobile Nav (Simple implementation) */}
                {isMenuOpen && (
                    <div style={{
                        position: "absolute",
                        top: "80px",
                        left: 0,
                        right: 0,
                        backgroundColor: "var(--color-cream)",
                        padding: "1rem",
                        borderBottom: "1px solid var(--color-border)"
                    }}>
                        <nav style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                            <Link href={`/${lang}#menu`} onClick={() => setIsMenuOpen(false)}>{dict.common.menu}</Link>
                            <Link href={`/${lang}#about`} onClick={() => setIsMenuOpen(false)}>{dict.about.title}</Link>
                            <Link href={`/${lang}#contact`} onClick={() => setIsMenuOpen(false)}>{dict.common.contact}</Link>
                            <button onClick={() => { setIsModalOpen(true); setIsMenuOpen(false); }} className="btn btn-primary" style={{ width: "100%" }}>
                                {dict.common.book}
                            </button>
                            <div style={{ display: "flex", gap: "1rem" }}>
                                {i18n.locales.map((locale) => (
                                    <Link key={locale} href={redirectedPathName(locale)}>{locale.toUpperCase()}</Link>
                                ))}
                            </div>
                        </nav>
                    </div>
                )}

                <style jsx>{`
          @media (max-width: 768px) {
            .desktop-nav { display: none !important; }
            .mobile-toggle { display: block !important; }
          }
        `}</style>
            </header>
            <ReservationModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} dict={dict} />
        </>
    );
}
