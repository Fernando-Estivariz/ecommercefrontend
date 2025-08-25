"use client"

import { useEffect, useState } from "react"

const slides = [
    {
        imagen: "/banner-accesorios.jpg",
        titulo: "¡Accesorios para tu auto con hasta 50% de descuento!",
        descripcion: "Explora luces LED, parachoques, interiores y más.",
    },
    {
        imagen: "/banner-luces.jpg",
        titulo: "Ilumina tu camino",
        descripcion: "Faros LED y más, ideales para rutas exigentes.",
    },
    {
        imagen: "/banner-interior.jpg",
        titulo: "Renueva el interior",
        descripcion: "Asientos, alfombras, volantes y todo para el confort.",
    },
]

export default function Banner() {
    const [actual, setActual] = useState(0)

    useEffect(() => {
        const intervalo = setInterval(() => {
            setActual((prev) => (prev + 1) % slides.length)
        }, 5000)
        return () => clearInterval(intervalo)
    }, [])

    const anterior = () => {
        setActual((prev) => (prev - 1 + slides.length) % slides.length)
    }

    const siguiente = () => {
        setActual((prev) => (prev + 1) % slides.length)
    }

    return (
        <section style={{ position: "relative", height: "400px", overflow: "hidden" }}>
            {slides.map((slide, index) => (
                <div
                    key={index}
                    style={{
                        position: "absolute",
                        top: 0,
                        left: 0,
                        width: "100%",
                        height: "100%",
                        opacity: index === actual ? 1 : 0,
                        transition: "opacity 0.8s ease-in-out",
                        zIndex: index === actual ? 1 : 0,
                    }}
                >
                    <img
                        src={slide.imagen || "/placeholder.svg"}
                        alt={slide.titulo}
                        style={{
                            width: "100%",
                            height: "100%",
                            objectFit: "cover",
                            position: "absolute",
                            top: 0,
                            left: 0,
                            zIndex: -1,
                        }}
                        onError={(e) => {
                            e.target.src = `/placeholder.svg?height=400&width=1200&query=${encodeURIComponent(slide.titulo)}`
                        }}
                    />

                    <div
                        style={{
                            position: "absolute",
                            top: 0,
                            left: 0,
                            width: "100%",
                            height: "100%",
                            backgroundColor: "rgba(31, 41, 55, 0.7)", // Azul marino con transparencia
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                        }}
                    >
                        <div
                            style={{
                                color: "white",
                                textAlign: "center",
                                maxWidth: "600px",
                                padding: "20px",
                            }}
                        >
                            <h2 style={{ fontSize: "2rem", marginBottom: "15px", textShadow: "2px 2px 4px rgba(0,0,0,0.5)" }}>
                                {slide.titulo}
                            </h2>
                            <p style={{ fontSize: "1.1rem", marginBottom: "25px", textShadow: "1px 1px 2px rgba(0,0,0,0.5)" }}>
                                {slide.descripcion}
                            </p>
                            <a
                                href="/productos"
                                style={{
                                    backgroundColor: "#FF6B00", // Naranja vibrante de la paleta
                                    color: "white",
                                    padding: "12px 24px",
                                    borderRadius: "8px",
                                    fontSize: "1rem",
                                    fontWeight: "bold",
                                    textDecoration: "none",
                                    boxShadow: "0 4px 15px rgba(255, 107, 0, 0.3)",
                                    transition: "all 0.3s ease",
                                }}
                                onMouseEnter={(e) => {
                                    e.target.style.backgroundColor = "#FF8533"
                                    e.target.style.transform = "translateY(-2px)"
                                    e.target.style.boxShadow = "0 6px 20px rgba(255, 107, 0, 0.4)"
                                }}
                                onMouseLeave={(e) => {
                                    e.target.style.backgroundColor = "#FF6B00"
                                    e.target.style.transform = "translateY(0)"
                                    e.target.style.boxShadow = "0 4px 15px rgba(255, 107, 0, 0.3)"
                                }}
                            >
                                Ver catálogo
                            </a>
                        </div>
                    </div>
                </div>
            ))}

            <button onClick={anterior} style={btnCarrusel("left")}>
                ‹
            </button>
            <button onClick={siguiente} style={btnCarrusel("right")}>
                ›
            </button>
        </section>
    )
}

const btnCarrusel = (posicion) => ({
    position: "absolute",
    top: "50%",
    [posicion]: "20px",
    transform: "translateY(-50%)",
    backgroundColor: "rgba(31, 41, 55, 0.8)", // Azul marino con transparencia
    border: "2px solid rgba(255, 255, 255, 0.3)",
    color: "white",
    fontSize: "1.5rem", // Reducido de 2rem
    padding: "8px 12px", // Reducido el padding
    borderRadius: "50%",
    cursor: "pointer",
    zIndex: 10,
    transition: "all 0.3s ease",
    boxShadow: "0 2px 10px rgba(0,0,0,0.3)",
})
