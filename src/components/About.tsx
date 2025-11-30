export default function About({ dict }: { dict: any }) {
    return (
        <section id="about" style={{ padding: "6rem 0", backgroundColor: "var(--color-sand)" }}>
            <div className="container">
                <div style={{ maxWidth: "800px", margin: "0 auto", textAlign: "center" }}>
                    <h2 style={{
                        color: "var(--color-terracotta)",
                        marginBottom: "2rem",
                        fontSize: "2.5rem"
                    }}>
                        {dict.about.title}
                    </h2>
                    <p style={{
                        fontSize: "1.2rem",
                        lineHeight: "1.8",
                        color: "var(--color-dark)"
                    }}>
                        {dict.about.description}
                    </p>
                    <div style={{ marginTop: "3rem", display: "flex", justifyContent: "center", gap: "2rem" }}>
                        {/* Simple icons or badges could go here */}
                        <div style={{ textAlign: "center" }}>
                            <span style={{ display: "block", fontSize: "2rem", color: "var(--color-ochre)" }}>★ 4.7</span>
                            <span style={{ fontSize: "0.9rem" }}>305 Avis</span>
                        </div>
                        <div style={{ textAlign: "center" }}>
                            <span style={{ display: "block", fontSize: "2rem", color: "var(--color-ochre)" }}>100%</span>
                            <span style={{ fontSize: "0.9rem" }}>Authentique</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
