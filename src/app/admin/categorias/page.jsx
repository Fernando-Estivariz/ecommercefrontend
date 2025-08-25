// src/app/admin/categorias/page.jsx
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function AdminCategoriasPage() {
    const [nombre, setNombre] = useState("");
    const [categorias, setCategorias] = useState([]);
    const [editandoId, setEditandoId] = useState(null);
    const [nuevoNombre, setNuevoNombre] = useState("");

    const categoriasPorDefecto = [
        { id: 1, nombre: "Luces" },
        { id: 2, nombre: "Parachoques" },
        { id: 3, nombre: "Accesorios interiores" },
    ];

    useEffect(() => {
        const almacenadas = JSON.parse(localStorage.getItem("categoriasTienda"));
        if (almacenadas && almacenadas.length > 0) {
            setCategorias(almacenadas);
        } else {
            setCategorias(categoriasPorDefecto);
            localStorage.setItem("categoriasTienda", JSON.stringify(categoriasPorDefecto));
        }
    }, []);

    const guardarCategorias = (actualizadas) => {
        setCategorias(actualizadas);
        localStorage.setItem("categoriasTienda", JSON.stringify(actualizadas));
    };

    const handleAgregar = (e) => {
        e.preventDefault();
        const nombreLimpio = nombre.trim();

        if (!nombreLimpio) return;

        const existe = categorias.some(
            (cat) => cat.nombre.toLowerCase() === nombreLimpio.toLowerCase()
        );
        if (existe) {
            alert("Ya existe una categoría con ese nombre.");
            return;
        }

        const nuevaCategoria = {
            id: Date.now(),
            nombre: nombreLimpio,
        };

        const actualizadas = [...categorias, nuevaCategoria];
        guardarCategorias(actualizadas);
        setNombre("");
    };

    const handleEliminar = (id) => {
        if (confirm("¿Estás seguro de eliminar esta categoría?")) {
            const nuevas = categorias.filter((cat) => cat.id !== id);
            guardarCategorias(nuevas);
        }
    };

    const iniciarEdicion = (cat) => {
        setEditandoId(cat.id);
        setNuevoNombre(cat.nombre);
    };

    const cancelarEdicion = () => {
        setEditandoId(null);
        setNuevoNombre("");
    };

    const guardarEdicion = (id) => {
        const nombreLimpio = nuevoNombre.trim();
        if (!nombreLimpio) return;

        const duplicado = categorias.some(
            (c) => c.nombre.toLowerCase() === nombreLimpio.toLowerCase() && c.id !== id
        );
        if (duplicado) {
            alert("Ya existe una categoría con ese nombre.");
            return;
        }

        const actualizadas = categorias.map((cat) =>
            cat.id === id ? { ...cat, nombre: nombreLimpio } : cat
        );

        guardarCategorias(actualizadas);
        cancelarEdicion();
    };

    return (
        <main style={{ padding: "40px", maxWidth: "600px", margin: "0 auto" }}>
            <h1 style={{ color: "#ff6f00", marginBottom: "30px" }}>
                Gestión de Categorías
            </h1>

            <Link
                href="/admin"
                style={{
                    marginBottom: "30px",
                    display: "inline-block",
                    backgroundColor: "#1976d2",
                    color: "white",
                    padding: "8px 12px",
                    borderRadius: "6px",
                    textDecoration: "none",
                }}
            >
                ← Volver al panel de administración
            </Link>

            <form onSubmit={handleAgregar} style={{ marginTop: "20px", marginBottom: "30px" }}>
                <label>Nombre de nueva categoría:</label>
                <input
                    type="text"
                    value={nombre}
                    onChange={(e) => setNombre(e.target.value)}
                    required
                    style={{
                        display: "block",
                        width: "100%",
                        padding: "10px",
                        margin: "10px 0 20px",
                        borderRadius: "6px",
                        border: "1px solid #ccc",
                    }}
                />
                <button
                    type="submit"
                    style={{
                        backgroundColor: "#ff6f00",
                        color: "white",
                        padding: "10px",
                        border: "none",
                        borderRadius: "6px",
                        width: "100%",
                        cursor: "pointer",
                    }}
                >
                    Crear categoría
                </button>
            </form>

            <h2 style={{ marginBottom: "10px" }}>Categorías existentes:</h2>
            <ul style={{ listStyle: "none", padding: 0 }}>
                {categorias.map((cat) => (
                    <li
                        key={cat.id}
                        style={{
                            backgroundColor: "#f5f5f5",
                            padding: "10px",
                            borderRadius: "6px",
                            marginBottom: "10px",
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                        }}
                    >
                        {editandoId === cat.id ? (
                            <>
                                <input
                                    type="text"
                                    value={nuevoNombre}
                                    onChange={(e) => setNuevoNombre(e.target.value)}
                                    style={{
                                        flex: 1,
                                        marginRight: "10px",
                                        padding: "8px",
                                        borderRadius: "6px",
                                        border: "1px solid #ccc",
                                    }}
                                />
                                <button
                                    onClick={() => guardarEdicion(cat.id)}
                                    style={{ marginRight: "6px" }}
                                >
                                    Guardar
                                </button>
                                <button onClick={cancelarEdicion}>Cancelar</button>
                            </>
                        ) : (
                            <>
                                <span>{cat.nombre}</span>
                                <div>
                                    <button
                                        onClick={() => iniciarEdicion(cat)}
                                        style={{ marginRight: "6px" }}
                                    >
                                        Editar
                                    </button>
                                    <button onClick={() => handleEliminar(cat.id)}>Borrar</button>
                                </div>
                            </>
                        )}
                    </li>
                ))}
            </ul>
        </main>
    );
}
