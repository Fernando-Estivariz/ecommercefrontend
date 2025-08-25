"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";

export default function DetalleProductoPage() {
    const { id } = useParams();
    const router = useRouter();
    const [producto, setProducto] = useState(null);

    useEffect(() => {
        const productosPorDefecto = [
            {
                id: 1,
                nombre: "Faro LED 4x4 Alta Potencia",
                descripcion: "Faro de alta intensidad ideal para off-road.",
                precio: "Bs 350",
                imagen: "/productos/faro-led.jpg",
            },
            {
                id: 2,
                nombre: "Parachoques Off-Road",
                descripcion: "Parachoques reforzado para terrenos extremos.",
                precio: "Bs 700",
                imagen: "/productos/parachoques.jpg",
            },
            {
                id: 3,
                nombre: "Alfombra Interior Premium",
                descripcion: "Alfombra antideslizante y fácil de limpiar.",
                precio: "Bs 120",
                imagen: "/productos/alfombra.jpg",
            },
            {
                id: 4,
                nombre: "Volante Deportivo Cuero",
                descripcion: "Volante ergonómico con acabado en cuero.",
                precio: "Bs 250",
                imagen: "/productos/volante.jpg",
            },
        ];

        const nuevos = JSON.parse(localStorage.getItem("productosTienda")) || [];

        const todos = [...productosPorDefecto, ...nuevos];

        const encontrado = todos.find((p) => String(p.id) === id);
        if (encontrado) setProducto(encontrado);
    }, [id]);

    const agregarAlCarrito = () => {
        let carrito = JSON.parse(localStorage.getItem("carritoTienda")) || [];

        const index = carrito.findIndex((p) => String(p.id) === String(producto.id));

        if (index >= 0) {
            carrito[index].cantidad += 1;
        } else {
            carrito.push({ ...producto, cantidad: 1 });
        }

        localStorage.setItem("carritoTienda", JSON.stringify(carrito));
        router.push("/carrito");
    };

    if (!producto) {
        return (
            <main style={{ padding: "40px", textAlign: "center" }}>
                <p>Cargando producto...</p>
            </main>
        );
    }

    return (
        <main style={{ padding: "40px", maxWidth: "800px", margin: "0 auto" }}>
            <img
                src={producto.imagen}
                alt={producto.nombre}
                style={{ width: "100%", height: "300px", objectFit: "cover", borderRadius: "10px", marginBottom: "20px" }}
            />
            <h1 style={{ fontSize: "2rem", color: "#ff6f00" }}>{producto.nombre}</h1>
            <p style={{ fontSize: "1.2rem", margin: "10px 0" }}>{producto.descripcion || "Sin descripción"}</p>
            <p style={{ fontWeight: "bold", fontSize: "1.4rem", color: "#ff6f00" }}>{producto.precio}</p>

            <button
                onClick={agregarAlCarrito}
                style={{
                    backgroundColor: "#ff6f00",
                    color: "white",
                    border: "none",
                    padding: "12px 20px",
                    borderRadius: "6px",
                    fontSize: "1rem",
                    marginTop: "20px",
                    cursor: "pointer",
                }}
            >
                Agregar al carrito
            </button>

            <div style={{ marginTop: "30px" }}>
                <Link href="/productos" style={{ color: "#1976d2", textDecoration: "underline" }}>
                    ← Volver al catálogo
                </Link>
            </div>
        </main>
    );
}
