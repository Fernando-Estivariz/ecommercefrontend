"use client"

import { useState, useEffect } from "react"
import Link from "next/link"

export default function AdminPage() {
    const [productos, setProductos] = useState([])

    useEffect(() => {
        const productosGuardados = JSON.parse(localStorage.getItem("productosTienda")) || []
        setProductos(productosGuardados)
    }, [])

    const eliminarProducto = (id) => {
        const confirmar = confirm("¿Estás seguro de eliminar este producto?")
        if (confirmar) {
            const nuevos = productos.filter((p) => p.id !== id)
            setProductos(nuevos)
            localStorage.setItem("productosTienda", JSON.stringify(nuevos))
        }
    }

    return (
        <main
            style={{
                padding: "40px",
                maxWidth: "1200px",
                margin: "0 auto",
                backgroundColor: "#FFFFFF",
                minHeight: "100vh",
            }}
        >
            <h1
                style={{
                    color: "#1F2937",
                    marginBottom: "30px",
                    fontSize: "2.5rem",
                    fontWeight: "700",
                }}
            >
                Panel de Administración
            </h1>

            <div style={{ display: "flex", gap: "20px", marginBottom: "30px" }}>
                <Link href="/admin/productos/nuevo" style={botonSecundario}>
                    + Agregar nuevo producto
                </Link>
                <Link href="/admin/categorias" style={botonPrincipal}>
                    Gestión de Categorías
                </Link>
            </div>

            <h2
                style={{
                    marginBottom: "20px",
                    color: "#1F2937",
                    fontSize: "1.5rem",
                    fontWeight: "600",
                }}
            >
                Lista de productos
            </h2>

            {productos.length === 0 ? (
                <p style={{ color: "#111827", fontSize: "1.1rem" }}>No hay productos aún.</p>
            ) : (
                <table
                    style={{
                        width: "100%",
                        borderCollapse: "collapse",
                        backgroundColor: "#fff",
                        boxShadow: "0 4px 12px rgba(31, 41, 55, 0.1)",
                        borderRadius: "12px",
                        overflow: "hidden",
                        border: "1px solid #E5E7EB",
                    }}
                >
                    <thead style={{ backgroundColor: "#1F2937" }}>
                        <tr>
                            <th style={th}>Imagen</th>
                            <th style={th}>Nombre</th>
                            <th style={th}>Precio</th>
                            <th style={th}>Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        {productos.map((prod) => (
                            <tr key={prod.id}>
                                <td style={td}>
                                    <img
                                        src={prod.imagen || "/placeholder.svg"}
                                        alt={prod.nombre}
                                        style={{
                                            width: "80px",
                                            borderRadius: "8px",
                                            boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
                                        }}
                                    />
                                </td>
                                <td style={td}>{prod.nombre}</td>
                                <td style={{ ...td, color: "#FF6B00", fontWeight: "600" }}>Bs {prod.precio}</td>
                                <td style={td}>
                                    <Link href={`/admin/productos/editar/${prod.id}`} style={btnEditar}>
                                        Editar
                                    </Link>
                                    <button onClick={() => eliminarProducto(prod.id)} style={btnEliminar}>
                                        Eliminar
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </main>
    )
}

const th = {
    padding: "16px 12px",
    textAlign: "left",
    color: "#FFFFFF",
    fontWeight: "600",
    fontSize: "0.875rem",
    textTransform: "uppercase",
    letterSpacing: "0.05em",
}

const td = {
    padding: "16px 12px",
    borderBottom: "1px solid #E5E7EB",
    color: "#111827",
}

const botonPrincipal = {
    backgroundColor: "#FF6B00",
    color: "white",
    padding: "12px 20px",
    borderRadius: "8px",
    textDecoration: "none",
    fontWeight: "600",
    transition: "all 0.2s ease",
    boxShadow: "0 2px 4px rgba(255, 107, 0, 0.2)",
}

const botonSecundario = {
    backgroundColor: "#1F2937",
    color: "white",
    padding: "12px 20px",
    borderRadius: "8px",
    textDecoration: "none",
    fontWeight: "600",
    transition: "all 0.2s ease",
    boxShadow: "0 2px 4px rgba(31, 41, 55, 0.2)",
}

const btnEditar = {
    backgroundColor: "#1F2937",
    color: "white",
    padding: "8px 12px",
    border: "none",
    borderRadius: "6px",
    marginRight: "8px",
    cursor: "pointer",
    textDecoration: "none",
    fontSize: "0.875rem",
    fontWeight: "500",
    transition: "all 0.2s ease",
}

const btnEliminar = {
    backgroundColor: "#111827",
    color: "white",
    padding: "8px 12px",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "0.875rem",
    fontWeight: "500",
    transition: "all 0.2s ease",
}
