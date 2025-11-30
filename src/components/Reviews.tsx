import { Star } from "lucide-react";

export default function Reviews({ dict }: { dict: any }) {
    const reviews = [
        { id: 1, name: "Sarah M.", rating: 5, text: "Une expérience inoubliable ! Le tajine au citron était délicieux.", date: "Il y a 2 semaines" },
        { id: 2, name: "John D.", rating: 5, text: "Best couscous I've ever had. The atmosphere is very authentic.", date: "Il y a 1 mois" },
        { id: 3, name: "Ahmed K.", rating: 4, text: "Service excellent et plats copieux. Je recommande vivement.", date: "Il y a 3 semaines" },
    ];

    return (
        <section id="reviews" style={{ padding: "6rem 0", backgroundColor: "white" }}>
            <div className="container">
                <h2 style={{
                    textAlign: "center",
                    color: "var(--color-terracotta)",
                    marginBottom: "3rem",
                    fontSize: "2.5rem"
                }}>
                    {dict.common.reviews}
                </h2>

                <div style={{ textAlign: "center", marginBottom: "3rem" }}>
                    <div style={{ fontSize: "3rem", fontWeight: "bold", color: "var(--color-dark)" }}>4.7</div>
                    <div style={{ display: "flex", justifyContent: "center", gap: "0.25rem", color: "var(--color-ochre)", margin: "0.5rem 0" }}>
                        {[1, 2, 3, 4, 5].map((star) => (
                            <Star key={star} fill={star <= 4 ? "currentColor" : "none"} size={24} />
                        ))}
                    </div>
                    <p style={{ color: "#666" }}>Basé sur 305 avis</p>
                </div>

                <div style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
                    gap: "2rem"
                }}>
                    {reviews.map((review) => (
                        <div key={review.id} style={{
                            backgroundColor: "var(--color-cream)",
                            padding: "2rem",
                            borderRadius: "var(--radius-md)",
                            boxShadow: "0 2px 4px rgba(0,0,0,0.05)"
                        }}>
                            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "1rem" }}>
                                <span style={{ fontWeight: "bold" }}>{review.name}</span>
                                <span style={{ fontSize: "0.8rem", color: "#999" }}>{review.date}</span>
                            </div>
                            <div style={{ display: "flex", gap: "0.25rem", color: "var(--color-ochre)", marginBottom: "1rem" }}>
                                {[...Array(review.rating)].map((_, i) => (
                                    <Star key={i} size={16} fill="currentColor" />
                                ))}
                            </div>
                            <p style={{ lineHeight: "1.6", color: "#444" }}>"{review.text}"</p>
                        </div>
                    ))}
                </div>

                <div style={{ textAlign: "center", marginTop: "3rem" }}>
                    <a href="#" className="btn btn-outline">Voir tous les avis sur Google</a>
                </div>
            </div>
        </section>
    );
}
