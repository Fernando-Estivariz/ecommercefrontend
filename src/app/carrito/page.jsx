// src/app/carrito/page.jsx
"use client"

import { useEffect, useState } from "react"
import Link from "next/link"

export default function CarritoPage() {
    const [carrito, setCarrito] = useState([])

    useEffect(() => {
        const datos = JSON.parse(localStorage.getItem("carritoTienda")) || []
        setCarrito(datos)
    }, [])

    const actualizarCantidad = (id, cantidad) => {
        const actualizado = carrito.map((p) => (p.id === id ? { ...p, cantidad: Math.max(1, cantidad) } : p))
        setCarrito(actualizado)
        localStorage.setItem("carritoTienda", JSON.stringify(actualizado))
    }

    const eliminarProducto = (id) => {
        const nuevoCarrito = carrito.filter((p) => p.id !== id)
        setCarrito(nuevoCarrito)
        localStorage.setItem("carritoTienda", JSON.stringify(nuevoCarrito))
    }

    const obtenerPrecio = (precio) => {
        return Number.parseFloat(precio.replace("Bs", "").trim())
    }

    const total = carrito.reduce((acc, p) => acc + obtenerPrecio(p.precio) * p.cantidad, 0)

    return (
        <main style={{ padding: "40px", maxWidth: "1000px", margin: "0 auto", backgroundColor: "#FFFFFF" }}>
            <h1 style={{ color: "#1F2937", marginBottom: "30px", fontSize: "2.5rem", fontWeight: "bold" }}>Tu carrito</h1>

            {carrito.length === 0 ? (
                <div style={{ textAlign: "center", padding: "60px 20px" }}>
                    <div
                        style={{
                            backgroundColor: "#E5E7EB",
                            borderRadius: "12px",
                            padding: "40px",
                            boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
                        }}
                    >
                        <p
                            style={{
                                fontSize: "1.2rem",
                                color: "#1F2937",
                                marginBottom: "20px",
                            }}
                        >
                            El carrito está vacío.
                        </p>
                        <Link
                            href="/productos"
                            style={{
                                color: "#FFFFFF",
                                backgroundColor: "#FF6B00",
                                padding: "12px 24px",
                                borderRadius: "8px",
                                textDecoration: "none",
                                fontWeight: "600",
                                display: "inline-block",
                                transition: "all 0.3s ease",
                            }}
                        >
                            Ir al catálogo
                        </Link>
                    </div>
                </div>
            ) : (
                <>
                    <div
                        style={{
                            backgroundColor: "#FFFFFF",
                            borderRadius: "12px",
                            boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
                            overflow: "hidden",
                            marginBottom: "30px",
                        }}
                    >
                        <table style={{ width: "100%", borderCollapse: "collapse" }}>
                            <thead>
                                <tr style={{ backgroundColor: "#1F2937" }}>
                                    <th
                                        style={{
                                            padding: "16px",
                                            textAlign: "left",
                                            fontSize: "0.9rem",
                                            letterSpacing: "0.05em",
                                            color: "#FFFFFF",
                                            fontWeight: "600",
                                        }}
                                    >
                                        Imagen
                                    </th>
                                    <th
                                        style={{
                                            padding: "16px",
                                            textAlign: "left",
                                            fontSize: "0.9rem",
                                            letterSpacing: "0.05em",
                                            color: "#FFFFFF",
                                            fontWeight: "600",
                                        }}
                                    >
                                        Nombre
                                    </th>
                                    <th
                                        style={{
                                            padding: "16px",
                                            textAlign: "left",
                                            fontSize: "0.9rem",
                                            letterSpacing: "0.05em",
                                            color: "#FFFFFF",
                                            fontWeight: "600",
                                        }}
                                    >
                                        Precio
                                    </th>
                                    <th
                                        style={{
                                            padding: "16px",
                                            textAlign: "left",
                                            fontSize: "0.9rem",
                                            letterSpacing: "0.05em",
                                            color: "#FFFFFF",
                                            fontWeight: "600",
                                        }}
                                    >
                                        Cantidad
                                    </th>
                                    <th
                                        style={{
                                            padding: "16px",
                                            textAlign: "left",
                                            fontSize: "0.9rem",
                                            letterSpacing: "0.05em",
                                            color: "#FFFFFF",
                                            fontWeight: "600",
                                        }}
                                    >
                                        Total
                                    </th>
                                    <th
                                        style={{
                                            padding: "16px",
                                            textAlign: "left",
                                            fontSize: "0.9rem",
                                            letterSpacing: "0.05em",
                                            color: "#FFFFFF",
                                            fontWeight: "600",
                                        }}
                                    >
                                        Acción
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {carrito.map((p) => (
                                    <tr
                                        key={p.id}
                                        style={{
                                            borderBottom: "1px solid #E5E7EB",
                                            transition: "background-color 0.2s ease",
                                        }}
                                    >
                                        <td style={{ padding: "16px", fontSize: "0.95rem", color: "#1F2937" }}>
                                            <img
                                                src={p.imagen || "/placeholder.svg"}
                                                alt={p.nombre}
                                                style={{
                                                    width: "80px",
                                                    height: "80px",
                                                    objectFit: "cover",
                                                    borderRadius: "8px",
                                                    border: "2px solid #E5E7EB",
                                                }}
                                            />
                                        </td>
                                        <td style={{ padding: "16px", fontSize: "0.95rem", color: "#1F2937", fontWeight: "500" }}>
                                            {p.nombre}
                                        </td>
                                        <td style={{ padding: "16px", fontSize: "0.95rem", color: "#1F2937", fontWeight: "600" }}>
                                            {p.precio}
                                        </td>
                                        <td style={{ padding: "16px", fontSize: "0.95rem" }}>
                                            <input
                                                type="number"
                                                value={p.cantidad}
                                                onChange={(e) => actualizarCantidad(p.id, Number.parseInt(e.target.value))}
                                                style={{
                                                    width: "60px",
                                                    padding: "8px",
                                                    textAlign: "center",
                                                    borderRadius: "6px",
                                                    border: "2px solid #E5E7EB",
                                                    backgroundColor: "#FFFFFF",
                                                    color: "#1F2937",
                                                    fontWeight: "500",
                                                    transition: "border-color 0.2s ease",
                                                }}
                                                min="1"
                                            />
                                        </td>
                                        <td style={{ padding: "16px", fontSize: "0.95rem", color: "#FF6B00", fontWeight: "700" }}>
                                            Bs {obtenerPrecio(p.precio) * p.cantidad}
                                        </td>
                                        <td style={{ padding: "16px", fontSize: "0.95rem" }}>
                                            <button
                                                onClick={() => eliminarProducto(p.id)}
                                                style={{
                                                    backgroundColor: "#111827",
                                                    color: "#FFFFFF",
                                                    border: "none",
                                                    padding: "8px 16px",
                                                    borderRadius: "6px",
                                                    cursor: "pointer",
                                                    fontWeight: "500",
                                                    transition: "all 0.3s ease",
                                                    boxShadow: "0 2px 4px rgba(0, 0, 0, 0.1)",
                                                }}
                                                onMouseOver={(e) => (e.target.style.backgroundColor = "#374151")}
                                                onMouseOut={(e) => (e.target.style.backgroundColor = "#111827")}
                                            >
                                                Eliminar
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    <div
                        style={{
                            backgroundColor: "#E5E7EB",
                            padding: "30px",
                            borderRadius: "12px",
                            boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
                        }}
                    >
                        <h3
                            style={{
                                textAlign: "right",
                                margin: "0 0 20px 0",
                                fontSize: "1.5rem",
                                color: "#1F2937",
                            }}
                        >
                            Total a pagar: <span style={{ color: "#FF6B00", fontWeight: "bold" }}>Bs {total}</span>
                        </h3>

                        <div style={{ textAlign: "right" }}>
                            <button
                                style={{
                                    backgroundColor: "#FF6B00",
                                    color: "#FFFFFF",
                                    padding: "15px 30px",
                                    borderRadius: "8px",
                                    fontSize: "1.1rem",
                                    border: "none",
                                    cursor: "pointer",
                                    fontWeight: "600",
                                    boxShadow: "0 4px 6px rgba(255, 107, 0, 0.3)",
                                    transition: "all 0.3s ease",
                                }}
                                onMouseOver={(e) => {
                                    e.target.style.backgroundColor = "#E55A00"
                                    e.target.style.transform = "translateY(-2px)"
                                    e.target.style.boxShadow = "0 6px 12px rgba(255, 107, 0, 0.4)"
                                }}
                                onMouseOut={(e) => {
                                    e.target.style.backgroundColor = "#FF6B00"
                                    e.target.style.transform = "translateY(0)"
                                    e.target.style.boxShadow = "0 4px 6px rgba(255, 107, 0, 0.3)"
                                }}
                                onClick={() => alert("Compra realizada con éxito 🎉")}
                            >
                                Finalizar compra
                            </button>
                        </div>
                    </div>
                </>
            )}
        </main>
    )
}
