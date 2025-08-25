// src/app/layout.jsx
"use client";

import { createContext, useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import "../styles/global.css";

export const CarritoContext = createContext();

export default function RootLayout({ children }) {
    const [carrito, setCarrito] = useState([]);

    const agregarAlCarrito = (producto) => {
        setCarrito((prev) => {
            const existe = prev.find((p) => p.id === producto.id);
            if (existe) {
                return prev.map((p) =>
                    p.id === producto.id
                        ? { ...p, cantidad: p.cantidad + producto.cantidad }
                        : p
                );
            } else {
                return [...prev, { ...producto }];
            }
        });
    };

    const eliminarDelCarrito = (id) => {
        setCarrito((prev) => prev.filter((p) => p.id !== id));
    };

    return (
        <html lang="es">
            <body style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
                <CarritoContext.Provider value={{ carrito, agregarAlCarrito, eliminarDelCarrito }}>
                    <Header />
                    <main style={{ flex: 1 }}>{children}</main>
                    <Footer />
                </CarritoContext.Provider>
            </body>
        </html>
    );
}
