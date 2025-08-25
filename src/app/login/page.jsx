"use client"
import { useState } from "react"
import { useRouter } from "next/navigation"

export default function LoginPage() {
    const router = useRouter()
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [error, setError] = useState("")

    const handleLogin = async (e) => {
        e.preventDefault()

        try {
            const res = await fetch("/api/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email, password }),
            })

            if (res.ok) {
                router.push("/admin")
            } else {
                const data = await res.json()
                setError(data.message || "Credenciales incorrectas")
            }
        } catch (err) {
            console.error("Error en login:", err)
            setError("Ocurrió un error al iniciar sesión.")
        }
    }

    return (
        <main
            style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                height: "100vh",
                backgroundColor: "#E5E7EB",
                fontFamily: "Arial, sans-serif",
            }}
        >
            <form
                onSubmit={handleLogin}
                style={{
                    backgroundColor: "#FFFFFF",
                    padding: "50px 40px",
                    borderRadius: "12px",
                    boxShadow: "0 8px 32px rgba(31, 41, 55, 0.1)",
                    width: "100%",
                    maxWidth: "420px",
                    border: "1px solid #E5E7EB",
                }}
            >
                <h2
                    style={{
                        textAlign: "center",
                        color: "#1F2937",
                        marginBottom: "30px",
                        fontSize: "1.75rem",
                        fontWeight: "600",
                        letterSpacing: "-0.025em",
                    }}
                >
                    Iniciar Sesión Administrador
                </h2>

                <label
                    style={{
                        display: "block",
                        color: "#1F2937",
                        fontWeight: "500",
                        marginBottom: "8px",
                        fontSize: "0.95rem",
                    }}
                >
                    Email:
                </label>
                <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    style={{
                        width: "100%",
                        padding: "12px 16px",
                        margin: "0 0 20px 0",
                        borderRadius: "8px",
                        border: "2px solid #E5E7EB",
                        fontSize: "1rem",
                        transition: "border-color 0.2s ease",
                        outline: "none",
                        backgroundColor: "#FFFFFF",
                    }}
                    onFocus={(e) => (e.target.style.borderColor = "#FF6B00")}
                    onBlur={(e) => (e.target.style.borderColor = "#E5E7EB")}
                />

                <label
                    style={{
                        display: "block",
                        color: "#1F2937",
                        fontWeight: "500",
                        marginBottom: "8px",
                        fontSize: "0.95rem",
                    }}
                >
                    Contraseña:
                </label>
                <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    style={{
                        width: "100%",
                        padding: "12px 16px",
                        margin: "0 0 20px 0",
                        borderRadius: "8px",
                        border: "2px solid #E5E7EB",
                        fontSize: "1rem",
                        transition: "border-color 0.2s ease",
                        outline: "none",
                        backgroundColor: "#FFFFFF",
                    }}
                    onFocus={(e) => (e.target.style.borderColor = "#FF6B00")}
                    onBlur={(e) => (e.target.style.borderColor = "#E5E7EB")}
                />

                {error && (
                    <p
                        style={{
                            color: "#DC2626",
                            textAlign: "center",
                            backgroundColor: "#FEF2F2",
                            padding: "12px",
                            borderRadius: "6px",
                            border: "1px solid #FECACA",
                            marginBottom: "20px",
                            fontSize: "0.9rem",
                        }}
                    >
                        {error}
                    </p>
                )}

                <button
                    type="submit"
                    style={{
                        backgroundColor: "#FF6B00",
                        color: "#FFFFFF",
                        border: "none",
                        padding: "14px 20px",
                        width: "100%",
                        borderRadius: "8px",
                        fontSize: "1.1rem",
                        fontWeight: "600",
                        marginTop: "10px",
                        cursor: "pointer",
                        transition: "all 0.2s ease",
                        boxShadow: "0 2px 8px rgba(255, 107, 0, 0.2)",
                    }}
                    onMouseEnter={(e) => {
                        e.target.style.backgroundColor = "#E55A00"
                        e.target.style.transform = "translateY(-1px)"
                        e.target.style.boxShadow = "0 4px 12px rgba(255, 107, 0, 0.3)"
                    }}
                    onMouseLeave={(e) => {
                        e.target.style.backgroundColor = "#FF6B00"
                        e.target.style.transform = "translateY(0)"
                        e.target.style.boxShadow = "0 2px 8px rgba(255, 107, 0, 0.2)"
                    }}
                >
                    Ingresar
                </button>
            </form>
        </main>
    )
}
