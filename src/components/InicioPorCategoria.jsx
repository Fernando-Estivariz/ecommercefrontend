// src/components/InicioPorCategoria.jsx
"use client"

import { useEffect, useState } from "react"
import Link from "next/link"

export default function InicioPorCategoria() {
    const [productos, setProductos] = useState([])
    const [categorias, setCategorias] = useState([])

    useEffect(() => {
        const productosLS = JSON.parse(localStorage.getItem("productosTienda")) || []
        const categoriasLS = JSON.parse(localStorage.getItem("categoriasTienda")) || [
            { id: 1, nombre: "Luces" },
            { id: 2, nombre: "Parachoques" },
            { id: 3, nombre: "Accesorios interiores" },
        ]

        setProductos(productosLS)
        setCategorias(categoriasLS)
    }, [])

    return (
        <section
            style={{
                padding: "60px 24px",
                maxWidth: "1200px",
                margin: "0 auto",
                backgroundColor: "#FFFFFF", // Blanco puro
            }}
        >
            {categorias.map((cat) => {
                const productosFiltrados = productos
                    .filter((p) => p.categoria === cat.nombre)
                    .slice(-5) // Últimos 5 productos
                    .reverse()

                if (productosFiltrados.length === 0) return null

                return (
                    <div key={cat.id} style={{ marginBottom: "64px" }}>
                        <div
                            style={{
                                display: "flex",
                                justifyContent: "space-between",
                                alignItems: "center",
                                paddingBottom: "16px",
                                borderBottom: "2px solid #E5E7EB",
                                marginBottom: "32px",
                            }}
                        >
                            <h2
                                style={{
                                    fontSize: "2.25rem",
                                    color: "#1F2937", // Azul marino
                                    fontWeight: "700",
                                    margin: 0,
                                    letterSpacing: "-0.025em",
                                }}
                            >
                                {cat.nombre}
                            </h2>
                            <Link
                                href={`/productos/categoria/${encodeURIComponent(cat.nombre)}`}
                                style={{
                                    color: "#FF6B00", // Naranja vibrante
                                    textDecoration: "none",
                                    fontWeight: "600",
                                    fontSize: "0.95rem",
                                    padding: "8px 16px",
                                    borderRadius: "6px",
                                    border: "1px solid #FF6B00",
                                    transition: "all 0.2s ease-in-out",
                                    backgroundColor: "transparent",
                                }}
                            >
                                Ver más →
                            </Link>
                        </div>

                        <div
                            style={{
                                display: "grid",
                                gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", // Increased min width
                                gap: "24px", // Increased gap for better spacing
                                marginTop: "0", // Removed top margin
                            }}
                        >
                            {productosFiltrados.map((prod) => (
                                <div
                                    key={prod.id}
                                    style={{
                                        borderRadius: "12px",
                                        overflow: "hidden",
                                        boxShadow: "0 4px 16px rgba(31, 41, 55, 0.08)",
                                        backgroundColor: "#FFFFFF",
                                        border: "1px solid #E5E7EB",
                                        transition: "all 0.3s ease-in-out",
                                        position: "relative",
                                    }}
                                >
                                    <div style={{ position: "relative", overflow: "hidden" }}>
                                        <img
                                            src={prod.imagen || "/placeholder.svg"}
                                            alt={prod.nombre}
                                            style={{
                                                width: "100%",
                                                height: "180px", // Increased height
                                                objectFit: "cover",
                                                transition: "transform 0.3s ease-in-out",
                                            }}
                                        />
                                    </div>
                                    <div style={{ padding: "20px" }}>
                                        {" "}
                                        {/* Increased padding */}
                                        <h3
                                            style={{
                                                margin: "0 0 8px 0",
                                                fontSize: "1.1rem",
                                                fontWeight: "600",
                                                color: "#111827", // Negro suave
                                                lineHeight: "1.4",
                                            }}
                                        >
                                            {prod.nombre}
                                        </h3>
                                        <p
                                            style={{
                                                fontWeight: "700",
                                                color: "#FF6B00", // Naranja vibrante
                                                fontSize: "1.25rem",
                                                margin: "12px 0 16px 0",
                                            }}
                                        >
                                            Bs {prod.precio}
                                        </p>
                                        <Link
                                            href={`/producto/${prod.id}`}
                                            style={{
                                                backgroundColor: "#FF6B00", // Naranja vibrante
                                                color: "#FFFFFF",
                                                padding: "12px 20px",
                                                borderRadius: "8px",
                                                display: "inline-block",
                                                textDecoration: "none",
                                                marginTop: "0",
                                                fontWeight: "600",
                                                fontSize: "0.9rem",
                                                transition: "all 0.2s ease-in-out",
                                                border: "none",
                                                width: "100%",
                                                textAlign: "center",
                                                boxSizing: "border-box",
                                            }}
                                        >
                                            Ver detalles
                                        </Link>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )
            })}
        </section>
    )
}
