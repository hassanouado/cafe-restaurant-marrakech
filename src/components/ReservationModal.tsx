"use client";

import { useState } from "react";
import { X } from "lucide-react";

export default function ReservationModal({ isOpen, onClose, dict }: { isOpen: boolean; onClose: () => void; dict: any }) {
    if (!isOpen) return null;

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        alert("Réservation simulée envoyée ! (Simulation)");
        onClose();
    };

    return (
        <div style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: "rgba(0,0,0,0.5)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 1000
        }}>
            <div style={{
                backgroundColor: "white",
                padding: "2rem",
                borderRadius: "var(--radius-md)",
                width: "90%",
                maxWidth: "500px",
                position: "relative"
            }}>
                <button
                    onClick={onClose}
                    style={{
                        position: "absolute",
                        top: "1rem",
                        right: "1rem",
                        background: "none",
                        border: "none"
                    }}
                >
                    <X size={24} />
                </button>

                <h2 style={{ marginBottom: "1.5rem", color: "var(--color-terracotta)" }}>{dict.common.book}</h2>

                <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                    <input type="text" placeholder="Nom" required style={{ padding: "0.75rem", border: "1px solid #ddd", borderRadius: "4px" }} />
                    <input type="tel" placeholder="Téléphone" required style={{ padding: "0.75rem", border: "1px solid #ddd", borderRadius: "4px" }} />
                    <div style={{ display: "flex", gap: "1rem" }}>
                        <input type="date" required style={{ padding: "0.75rem", border: "1px solid #ddd", borderRadius: "4px", flex: 1 }} />
                        <input type="time" required style={{ padding: "0.75rem", border: "1px solid #ddd", borderRadius: "4px", flex: 1 }} />
                    </div>
                    <input type="number" placeholder="Personnes" min="1" required style={{ padding: "0.75rem", border: "1px solid #ddd", borderRadius: "4px" }} />
                    <textarea placeholder="Message (optionnel)" rows={3} style={{ padding: "0.75rem", border: "1px solid #ddd", borderRadius: "4px" }}></textarea>

                    <button type="submit" className="btn btn-primary">Confirmer</button>
                </form>
            </div>
        </div>
    );
}
