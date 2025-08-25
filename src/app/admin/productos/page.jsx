//src/app/productos/page.jsx
"use client";

import { useEffect, useState } from "react";

export default function PaginaProductos() {
    const [productos, setProductos] = useState([]);

    useEffect(() => {
        const productosGuardados = JSON.parse(localStorage.getItem("productosTienda")) || [];
        setProductos(productosGuardados);
    }, []);

    return (
        <main style={{ padding: "40px", maxWidth: "1200px", margin: "0 auto" }}>
            <h1 style={{ color: "#ff6f00", marginBottom: "30px" }}>Nuestros Productos</h1>

            {productos.length === 0 ? (
                <p style={{ textAlign: "center" }}>No hay productos aún.</p>
            ) : (
                <div style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
                    gap: "20px",
                }}>
                    {productos.map((p) => (
                        <div key={p.id} style={{
                            border: "1px solid #eee",
                            borderRadius: "10px",
                            padding: "15px",
                            boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
                            backgroundColor: "#fff",
                        }}>
                            <img
                                src={p.imagen}
                                alt={p.nombre}
                                style={{
                                    width: "100%",
                                    height: "160px",
                                    objectFit: "cover",
                                    borderRadius: "6px",
                                }}
                            />
                            <h3 style={{ margin: "10px 0" }}>{p.nombre}</h3>
                            <p style={{ fontWeight: "bold", color: "#333" }}>Bs {p.precio}</p>
                        </div>
                    ))}
                </div>
            )}
        </main>
    );
}
