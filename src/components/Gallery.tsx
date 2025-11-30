"use client";

export default function Gallery({ dict }: { dict: any }) {
    const images = [
        "https://images.unsplash.com/photo-1541518763669-27fef04b14ea?q=80&w=600&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=600&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1590593162201-f67611a18b87?q=80&w=600&auto=format&fit=crop",
    ];

    return (
        <section id="gallery" style={{ padding: "6rem 0", backgroundColor: "var(--color-cream)" }}>
            <div className="container">
                <h2 style={{
                    textAlign: "center",
                    color: "var(--color-terracotta)",
                    marginBottom: "3rem",
                    fontSize: "2.5rem"
                }}>
                    Galerie
                </h2>
                <div style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
                    gap: "1rem"
                }}>
                    {images.map((src, index) => (
                        <div key={index} style={{
                            height: "250px",
                            overflow: "hidden",
                            borderRadius: "var(--radius-md)",
                            cursor: "pointer"
                        }}>
                            <img
                                src={src}
                                alt={`Gallery image ${index + 1}`}
                                style={{
                                    width: "100%",
                                    height: "100%",
                                    objectFit: "cover",
                                    transition: "transform 0.3s ease"
                                }}
                                onMouseOver={(e) => e.currentTarget.style.transform = "scale(1.05)"}
                                onMouseOut={(e) => e.currentTarget.style.transform = "scale(1)"}
                            />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
