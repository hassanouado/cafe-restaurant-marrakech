import Link from "next/link";

export default function Hero({ dict }: { dict: any }) {
    return (
        <section style={{
            position: "relative",
            height: "80vh",
            minHeight: "500px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
            color: "white",
            backgroundImage: "linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url('https://images.unsplash.com/photo-1541518763669-27fef04b14ea?q=80&w=1920&auto=format&fit=crop')", // Placeholder image
            backgroundSize: "cover",
            backgroundPosition: "center"
        }}>
            <div className="container">
                <h1 style={{
                    fontSize: "clamp(2.5rem, 5vw, 4rem)",
                    marginBottom: "1rem",
                    textShadow: "0 2px 4px rgba(0,0,0,0.3)"
                }}>
                    {dict.hero.title}
                </h1>
                <p style={{
                    fontSize: "clamp(1.1rem, 2vw, 1.5rem)",
                    marginBottom: "2rem",
                    maxWidth: "600px",
                    marginLeft: "auto",
                    marginRight: "auto"
                }}>
                    {dict.hero.subtitle}
                </p>
                <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
                    <Link href="#book" className="btn btn-primary">
                        {dict.hero.cta_book}
                    </Link>
                    <Link href="#contact" className="btn" style={{ backgroundColor: "white", color: "var(--color-dark)" }}>
                        {dict.hero.cta_map}
                    </Link>
                </div>
            </div>
        </section>
    );
}
