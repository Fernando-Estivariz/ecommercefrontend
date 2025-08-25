"use client";

import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import Link from "next/link";

export default function ProductosPorCategoriaPage() {
    const { nombre } = useParams();
    const [productos, setProductos] = useState([]);
    const [filtrados, setFiltrados] = useState([]);

    useEffect(() => {
        const base = [
            {
                id: 1,
                nombre: "Faro LED 4x4 Alta Potencia",
                precio: 350,
                imagen: "/productos/faro-led.jpg",
                categoria: "Luces",
            },
            {
                id: 2,
                nombre: "Parachoques Reforzado",
                precio: 800,
                imagen: "/productos/parachoques.jpg",
                categoria: "Parachoques",
            },
            {
                id: 3,
                nombre: "Volante Deportivo Cuero",
                precio: 250,
                imagen: "/productos/volante.jpg",
                categoria: "Accesorios interiores",
            },
        ];

        const nuevos = JSON.parse(localStorage.getItem("productosTienda")) || [];
        const todos = [...base, ...nuevos];
        setProductos(todos);

        const filtrados = todos.filter(
            (prod) => prod.categoria.toLowerCase() === decodeURIComponent(nombre).toLowerCase()
        );
        setFiltrados(filtrados);
    }, [nombre]);

    return (
        <main style={{ padding: "40px 20px", maxWidth: "1200px", margin: "0 auto" }}>
            <h1 style={{ color: "#ff6f00", marginBottom: "30px" }}>
                Productos en categoría: {decodeURIComponent(nombre)}
            </h1>

            {filtrados.length === 0 ? (
                <p>No hay productos en esta categoría.</p>
            ) : (
                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
                        gap: "20px",
                    }}
                >
                    {filtrados.map((prod) => (
                        <div
                            key={prod.id}
                            style={{
                                border: "1px solid #ddd",
                                borderRadius: "10px",
                                overflow: "hidden",
                                backgroundColor: "white",
                                boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
                            }}
                        >
                            <img
                                src={prod.imagen}
                                alt={prod.nombre}
                                style={{ width: "100%", height: "180px", objectFit: "cover" }}
                            />
                            <div style={{ padding: "15px" }}>
                                <h3 style={{ margin: "10px 0" }}>{prod.nombre}</h3>
                                <p style={{ fontWeight: "bold", color: "#ff6f00" }}>
                                    Bs {prod.precio}
                                </p>
                                <Link
                                    href={`/producto/${prod.id}`}
                                    style={{
                                        display: "inline-block",
                                        marginTop: "10px",
                                        backgroundColor: "#ff6f00",
                                        color: "white",
                                        padding: "10px 15px",
                                        borderRadius: "5px",
                                        textDecoration: "none",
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
    );
}
