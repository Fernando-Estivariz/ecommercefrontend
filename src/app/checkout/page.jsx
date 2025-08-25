// src/app/checkout/page.jsx
"use client";

import { useContext, useState } from "react";
import { CarritoContext } from "../layout";

export default function CheckoutPage() {
    const { carrito } = useContext(CarritoContext);

    const [formulario, setFormulario] = useState({
        nombre: "",
        direccion: "",
        telefono: "",
    });

    const total = carrito.reduce((acc, p) => acc + p.precio * p.cantidad, 0);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormulario({ ...formulario, [name]: value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Pedido enviado:", {
            productos: carrito,
            ...formulario,
        });
        alert("¡Compra finalizada con éxito!");
    };

    return (
        <main style={{ padding: "40px 20px", maxWidth: "800px", margin: "0 auto" }}>
            <h1 style={{ color: "#ff6f00", textAlign: "center" }}>Checkout</h1>

            <h2 style={{ marginTop: "30px" }}>Resumen de tu pedido</h2>
            <ul>
                {carrito.map((item) => (
                    <li key={item.id} style={{ marginBottom: "10px" }}>
                        {item.nombre} x{item.cantidad} - Bs {item.precio * item.cantidad}
                    </li>
                ))}
            </ul>

            <p style={{ fontWeight: "bold", marginTop: "10px" }}>Total: Bs {total}</p>

            <form onSubmit={handleSubmit} style={{ marginTop: "30px" }}>
                <div style={campo}>
                    <label>Nombre completo</label>
                    <input
                        type="text"
                        name="nombre"
                        value={formulario.nombre}
                        onChange={handleChange}
                        required
                        style={input}
                    />
                </div>

                <div style={campo}>
                    <label>Dirección</label>
                    <input
                        type="text"
                        name="direccion"
                        value={formulario.direccion}
                        onChange={handleChange}
                        required
                        style={input}
                    />
                </div>

                <div style={campo}>
                    <label>Teléfono</label>
                    <input
                        type="tel"
                        name="telefono"
                        value={formulario.telefono}
                        onChange={handleChange}
                        required
                        style={input}
                    />
                </div>

                <button type="submit" style={btnFinalizar}>
                    Finalizar compra
                </button>
            </form>
        </main>
    );
}

const campo = {
    marginBottom: "20px",
    display: "flex",
    flexDirection: "column",
};

const input = {
    padding: "10px",
    border: "1px solid #ccc",
    borderRadius: "5px",
    fontSize: "1rem",
    marginTop: "5px",
};

const btnFinalizar = {
    backgroundColor: "#ff6f00",
    color: "white",
    border: "none",
    padding: "12px 20px",
    borderRadius: "6px",
    fontSize: "1rem",
    cursor: "pointer",
    display: "block",
    marginTop: "20px",
};
