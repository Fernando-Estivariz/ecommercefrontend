// src/components/Footer.jsx

import { FaFacebookF, FaInstagram, FaWhatsapp } from "react-icons/fa"

export default function Footer() {
    return (
        <footer
            style={{
                backgroundColor: "#111827", // Negro suave de la paleta
                color: "#FFFFFF", // Blanco puro
                padding: "48px 24px 24px", // Adjusted padding
                marginTop: "80px", // Increased top margin
                borderTop: "1px solid rgba(229, 231, 235, 0.1)", // Subtle border
            }}
        >
            <div
                style={{
                    maxWidth: "1200px",
                    margin: "0 auto",
                    display: "flex",
                    flexWrap: "wrap",
                    justifyContent: "space-between",
                    gap: "40px", // Increased gap
                }}
            >
                {/* Logo + Descripción */}
                <div style={{ flex: "1 1 280px" }}>
                    {" "}
                    {/* Increased min width */}
                    <img
                        src="/logo.png"
                        alt="Logo"
                        style={{ height: "52px", marginBottom: "20px" }} // Increased size and margin
                    />
                    <p
                        style={{
                            lineHeight: "1.7",
                            fontSize: "1rem",
                            color: "#E5E7EB", // Gris claro metálico
                            maxWidth: "280px",
                        }}
                    >
                        En <strong style={{ color: "#FF6B00" }}>Accesorios Auto</strong> encuentras lo mejor para personalizar y
                        proteger tu vehículo. ¡Calidad y estilo garantizado!
                    </p>
                </div>

                {/* Enlaces rápidos */}
                <div style={{ flex: "1 1 180px" }}>
                    {" "}
                    {/* Increased min width */}
                    <h4 style={titulo}>Enlaces</h4>
                    <ul style={lista}>
                        <li>
                            <a href="/" style={enlace}>
                                Inicio
                            </a>
                        </li>
                        <li>
                            <a href="/productos" style={enlace}>
                                Productos
                            </a>
                        </li>
                        <li>
                            <a href="/carrito" style={enlace}>
                                Carrito
                            </a>
                        </li>
                        <li>
                            <a href="/login" style={enlace}>
                                Login
                            </a>
                        </li>
                    </ul>
                </div>

                {/* Redes sociales */}
                <div style={{ flex: "1 1 180px" }}>
                    {" "}
                    {/* Increased min width */}
                    <h4 style={titulo}>Síguenos</h4>
                    <div style={{ display: "flex", gap: "16px", marginTop: "16px" }}>
                        {" "}
                        {/* Increased gaps */}
                        <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" style={icono}>
                            <FaFacebookF />
                        </a>
                        <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" style={icono}>
                            <FaInstagram />
                        </a>
                        <a href="https://wa.me/59177777777" target="_blank" rel="noopener noreferrer" style={icono}>
                            <FaWhatsapp />
                        </a>
                    </div>
                </div>
            </div>

            <div
                style={{
                    textAlign: "center",
                    marginTop: "40px",
                    paddingTop: "24px",
                    fontSize: "0.9rem",
                    color: "#E5E7EB", // Gris claro metálico
                    borderTop: "1px solid rgba(229, 231, 235, 0.1)",
                }}
            >
                © {new Date().getFullYear()} Accesorios Auto | Todos los derechos reservados
            </div>
        </footer>
    )
}

const titulo = {
    fontSize: "1.2rem",
    fontWeight: "700",
    marginBottom: "16px",
    color: "#FFFFFF", // Blanco puro
    letterSpacing: "-0.025em",
}

const lista = {
    listStyle: "none",
    padding: 0,
    margin: 0,
    lineHeight: "2.2", // Increased line height
}

const enlace = {
    color: "#E5E7EB", // Gris claro metálico
    textDecoration: "none",
    fontSize: "1rem",
    transition: "color 0.2s ease-in-out", // Added transition
    fontWeight: "400",
}

const icono = {
    backgroundColor: "#FF6B00", // Naranja vibrante de la paleta
    color: "#FFFFFF", // Blanco puro
    fontSize: "1.3rem", // Slightly larger
    padding: "12px", // Increased padding
    borderRadius: "50%",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    transition: "all 0.2s ease-in-out", // Added transition
    boxShadow: "0 2px 8px rgba(255, 107, 0, 0.2)", // Added subtle shadow
}
