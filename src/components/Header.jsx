//src/components/Header.jsx
"use client"

import Link from "next/link"
import { ShoppingCart, Home, LogIn, Boxes } from "lucide-react"

export default function Header() {
    return (
        <header
            style={{
                backgroundColor: "#1F2937", // Azul marino de la paleta
                padding: "16px 32px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                boxShadow: "0 4px 20px rgba(31, 41, 55, 0.15)",
                borderBottom: "1px solid rgba(255, 107, 0, 0.1)",
            }}
        >
            <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
                <img src="/logo.png" alt="Logo" style={{ height: "44px", width: "auto" }} />
                <h1
                    style={{
                        color: "#FF6B00", // Naranja vibrante de la paleta
                        fontSize: "1.75rem",
                        margin: 0,
                        fontWeight: "700",
                        letterSpacing: "-0.025em",
                    }}
                >
                    Accesorios Auto
                </h1>
            </div>

            <nav>
                <ul
                    style={{
                        display: "flex",
                        gap: "8px", // Reduced gap for better spacing
                        listStyle: "none",
                        margin: 0,
                        padding: 0,
                        alignItems: "center",
                    }}
                >
                    <li>
                        <Link href="/" style={linkStyle}>
                            <Home size={18} style={{ marginRight: 8 }} />
                            Inicio
                        </Link>
                    </li>
                    <li>
                        <Link href="/productos" style={linkStyle}>
                            <Boxes size={18} style={{ marginRight: 8 }} />
                            Productos
                        </Link>
                    </li>
                    <li>
                        <Link href="/carrito" style={linkStyle}>
                            <ShoppingCart size={18} style={{ marginRight: 8 }} />
                            Carrito
                        </Link>
                    </li>
                    <li>
                        <Link href="/login" style={linkStyle}>
                            <LogIn size={18} style={{ marginRight: 8 }} />
                            Login
                        </Link>
                    </li>
                </ul>
            </nav>
        </header>
    )
}

const linkStyle = {
    display: "flex",
    alignItems: "center",
    color: "#FFFFFF", // Blanco puro
    textDecoration: "none",
    fontSize: "0.95rem",
    fontWeight: "500",
    transition: "all 0.2s ease-in-out",
    padding: "10px 16px",
    borderRadius: "8px",
    position: "relative",
    overflow: "hidden",
    background: "transparent",
    border: "1px solid transparent",
    ":hover": {
        backgroundColor: "rgba(255, 107, 0, 0.1)",
        borderColor: "#FF6B00",
        transform: "translateY(-1px)",
    },
}
