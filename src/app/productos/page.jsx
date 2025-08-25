"use client"

import { useEffect, useState } from "react"
import Link from "next/link"

export default function ProductosPage() {
    const productosPorDefecto = [
        {
            id: 1,
            nombre: "Faro LED 4x4 Alta Potencia",
            precio: 350,
            imagen: "/productos/faro-led.jpg",
            categoria: "Luces",
        },
        {
            id: 2,
            nombre: "Parachoques Off-Road",
            precio: 700,
            imagen: "/productos/parachoques.jpg",
            categoria: "Parachoques",
        },
        {
            id: 3,
            nombre: "Alfombra Interior Premium",
            precio: 120,
            imagen: "/productos/alfombra.jpg",
            categoria: "Accesorios interiores",
        },
        {
            id: 4,
            nombre: "Volante Deportivo Cuero",
            precio: 250,
            imagen: "/productos/volante.jpg",
            categoria: "Accesorios interiores",
        },
    ]

    const [productos, setProductos] = useState([])
    const [categorias, setCategorias] = useState([])
    const [categoriaSeleccionada, setCategoriaSeleccionada] = useState("")
    const [busqueda, setBusqueda] = useState("")

    useEffect(() => {
        const nuevos = JSON.parse(localStorage.getItem("productosTienda")) || []
        const todos = [...productosPorDefecto, ...nuevos]
        setProductos(todos)

        const cats = JSON.parse(localStorage.getItem("categoriasTienda")) || [
            { id: 1, nombre: "Luces" },
            { id: 2, nombre: "Parachoques" },
            { id: 3, nombre: "Accesorios interiores" },
        ]
        setCategorias(cats)
    }, [])

    const productosFiltrados = productos.filter((prod) => {
        const coincideCategoria = !categoriaSeleccionada || prod.categoria === categoriaSeleccionada
        const coincideBusqueda = prod.nombre.toLowerCase().includes(busqueda.toLowerCase())
        return coincideCategoria && coincideBusqueda
    })

    return (
        <main
            style={{
                padding: "40px 20px",
                maxWidth: "1200px",
                margin: "0 auto",
                backgroundColor: "#FFFFFF",
                minHeight: "100vh",
            }}
        >
            <h1
                style={{
                    color: "#1F2937",
                    textAlign: "center",
                    marginBottom: "30px",
                    fontSize: "2.5rem",
                    fontWeight: "700",
                    letterSpacing: "-0.025em",
                }}
            >
                Catálogo de productos
            </h1>

            {/* Filtros */}
            <div
                style={{
                    display: "flex",
                    flexWrap: "wrap",
                    justifyContent: "center",
                    gap: "15px",
                    marginBottom: "30px",
                    padding: "25px",
                    backgroundColor: "#E5E7EB",
                    borderRadius: "12px",
                    boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
                }}
            >
                <select
                    value={categoriaSeleccionada}
                    onChange={(e) => setCategoriaSeleccionada(e.target.value)}
                    style={{
                        padding: "12px 16px",
                        borderRadius: "8px",
                        border: "2px solid #1F2937",
                        minWidth: "200px",
                        fontSize: "16px",
                        backgroundColor: "#FFFFFF",
                        color: "#1F2937",
                        fontWeight: "500",
                        cursor: "pointer",
                        transition: "all 0.2s ease",
                    }}
                >
                    <option value="">Todas las categorías</option>
                    {categorias.map((cat) => (
                        <option key={cat.id} value={cat.nombre}>
                            {cat.nombre}
                        </option>
                    ))}
                </select>

                <input
                    type="text"
                    placeholder="Buscar producto..."
                    value={busqueda}
                    onChange={(e) => setBusqueda(e.target.value)}
                    style={{
                        padding: "12px 16px",
                        borderRadius: "8px",
                        border: "2px solid #1F2937",
                        minWidth: "200px",
                        fontSize: "16px",
                        backgroundColor: "#FFFFFF",
                        color: "#1F2937",
                        fontWeight: "500",
                        transition: "all 0.2s ease",
                    }}
                />
            </div>

            {/* Resultados */}
            {productosFiltrados.length === 0 ? (
                <p
                    style={{
                        textAlign: "center",
                        marginTop: "30px",
                        fontSize: "18px",
                        color: "#111827",
                        fontWeight: "500",
                    }}
                >
                    No se encontraron productos.
                </p>
            ) : (
                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
                        gap: "25px",
                    }}
                >
                    {productosFiltrados.map((prod) => (
                        <div
                            key={prod.id}
                            style={{
                                border: "2px solid #E5E7EB",
                                borderRadius: "12px",
                                overflow: "hidden",
                                backgroundColor: "#FFFFFF",
                                boxShadow: "0 8px 15px -3px rgba(0, 0, 0, 0.1)",
                                transition: "all 0.3s ease",
                                cursor: "pointer",
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.transform = "translateY(-5px)"
                                e.currentTarget.style.boxShadow = "0 15px 25px -5px rgba(0, 0, 0, 0.15)"
                                e.currentTarget.style.borderColor = "#FF6B00"
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.transform = "translateY(0)"
                                e.currentTarget.style.boxShadow = "0 8px 15px -3px rgba(0, 0, 0, 0.1)"
                                e.currentTarget.style.borderColor = "#E5E7EB"
                            }}
                        >
                            <img
                                src={prod.imagen || "/placeholder.svg"}
                                alt={prod.nombre}
                                style={{
                                    width: "100%",
                                    height: "180px",
                                    objectFit: "cover",
                                    transition: "transform 0.3s ease",
                                }}
                            />
                            <div style={{ padding: "20px" }}>
                                <h3
                                    style={{
                                        margin: "10px 0",
                                        color: "#1F2937",
                                        fontSize: "1.2rem",
                                        fontWeight: "600",
                                        lineHeight: "1.4",
                                    }}
                                >
                                    {prod.nombre}
                                </h3>
                                <p
                                    style={{
                                        fontWeight: "700",
                                        color: "#FF6B00",
                                        fontSize: "1.4rem",
                                        margin: "10px 0 15px 0",
                                    }}
                                >
                                    Bs {prod.precio}
                                </p>
                                <Link
                                    href={`/producto/${prod.id}`}
                                    style={{
                                        display: "inline-block",
                                        width: "100%",
                                        textAlign: "center",
                                        backgroundColor: "#FF6B00",
                                        color: "#FFFFFF",
                                        padding: "12px 15px",
                                        borderRadius: "8px",
                                        textDecoration: "none",
                                        fontSize: "16px",
                                        fontWeight: "600",
                                        transition: "all 0.2s ease",
                                        boxShadow: "0 4px 6px -1px rgba(255, 107, 0, 0.3)",
                                    }}
                                    onMouseEnter={(e) => {
                                        e.currentTarget.style.backgroundColor = "#1F2937"
                                        e.currentTarget.style.transform = "translateY(-2px)"
                                        e.currentTarget.style.boxShadow = "0 6px 10px -2px rgba(31, 41, 55, 0.4)"
                                    }}
                                    onMouseLeave={(e) => {
                                        e.currentTarget.style.backgroundColor = "#FF6B00"
                                        e.currentTarget.style.transform = "translateY(0)"
                                        e.currentTarget.style.boxShadow = "0 4px 6px -1px rgba(255, 107, 0, 0.3)"
                                    }}
                                >
                                    Ver detalles
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </main>
    )
}
