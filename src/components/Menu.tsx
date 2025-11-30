export default function Menu({ dict }: { dict: any }) {
    const items = [
        { key: "harira", cat: "soups" },
        { key: "salad", cat: "starters" },
        { key: "chicken_tajine", cat: "tajines" },
        { key: "kefta_tajine", cat: "tajines" },
        { key: "couscous", cat: "dishes" },
        { key: "tea", cat: "desserts" },
    ];

    return (
        <section id="menu" style={{ padding: "6rem 0", backgroundColor: "var(--color-cream)" }}>
            <div className="container">
                <h2 style={{
                    textAlign: "center",
                    color: "var(--color-terracotta)",
                    marginBottom: "3rem",
                    fontSize: "2.5rem"
                }}>
                    {dict.menu.title}
                </h2>

                <div style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
                    gap: "2rem"
                }}>
                    {items.map((item) => (
                        <div key={item.key} style={{
                            backgroundColor: "white",
                            padding: "2rem",
                            borderRadius: "var(--radius-md)",
                            boxShadow: "0 4px 6px rgba(0,0,0,0.05)",
                            border: "1px solid var(--color-border)"
                        }}>
                            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: "0.5rem" }}>
                                <h3 style={{ fontSize: "1.25rem", color: "var(--color-dark)" }}>
                                    {dict.menu.items[item.key].name}
                                </h3>
                                <span style={{ color: "var(--color-ochre)", fontWeight: "bold" }}>
                                    {dict.menu.items[item.key].price}
                                </span>
                            </div>
                            <p style={{ color: "#666", fontSize: "0.95rem", marginBottom: "1rem" }}>
                                {dict.menu.items[item.key].desc}
                            </p>
                            <span style={{
                                fontSize: "0.8rem",
                                textTransform: "uppercase",
                                letterSpacing: "1px",
                                color: "#999"
                            }}>
                                {dict.menu.categories[item.cat]}
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
