// src/app/admin/productos/nuevo/page.jsx
"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function NuevoProductoPage() {
    const router = useRouter();

    const [formulario, setFormulario] = useState({
        nombre: "",
        descripcion: "",
        precio: "",
        imagen: "",
        categoria: "",
    });

    const [preview, setPreview] = useState(null);
    const [categorias, setCategorias] = useState([]);

    useEffect(() => {
        const categoriasGuardadas = JSON.parse(localStorage.getItem("categoriasTienda")) || [
            { id: 1, nombre: "Luces" },
            { id: 2, nombre: "Parachoques" },
            { id: 3, nombre: "Accesorios interiores" },
        ];
        setCategorias(categoriasGuardadas);
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormulario({ ...formulario, [name]: value });
    };

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onloadend = () => {
            setPreview(reader.result); // Imagen base64 para previsualizar
            setFormulario({ ...formulario, imagen: reader.result });
        };
        reader.readAsDataURL(file);
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const nuevoProducto = {
            id: Date.now(),
            ...formulario,
        };

        const productosPrevios = JSON.parse(localStorage.getItem("productosTienda")) || [];
        localStorage.setItem("productosTienda", JSON.stringify([...productosPrevios, nuevoProducto]));

        router.push("/admin");
    };

    return (
        <main style={{ padding: "40px", maxWidth: "600px", margin: "0 auto" }}>
            <h1 style={{ color: "#ff6f00", marginBottom: "30px" }}>Agregar nuevo producto</h1>

            <form onSubmit={handleSubmit}>
                <label>Nombre:</label>
                <input type="text" name="nombre" value={formulario.nombre} onChange={handleChange} required style={input} />

                <label>Descripción:</label>
                <textarea name="descripcion" value={formulario.descripcion} onChange={handleChange} required style={{ ...input, height: "100px" }} />

                <label>Precio (Bs):</label>
                <input type="number" name="precio" value={formulario.precio} onChange={handleChange} required style={input} />

                <label>Imagen (sube desde tu PC):</label>
                <input type="file" accept="image/*" onChange={handleImageChange} required style={input} />

                {preview && (
                    <img src={preview} alt="Previsualización" style={{ width: "100%", marginBottom: "20px", borderRadius: "10px" }} />
                )}

                <label>Categoría:</label>
                <select name="categoria" value={formulario.categoria} onChange={handleChange} required style={input}>
                    <option value="">Seleccionar</option>
                    {categorias.map((cat) => (
                        <option key={cat.id} value={cat.nombre}>
                            {cat.nombre}
                        </option>
                    ))}
                </select>

                <button type="submit" style={btnGuardar}>Guardar producto</button>
            </form>
        </main>
    );
}

const input = {
    display: "block",
    width: "100%",
    padding: "10px",
    margin: "10px 0 20px",
    borderRadius: "6px",
    border: "1px solid #ccc",
};

const btnGuardar = {
    backgroundColor: "#ff6f00",
    color: "white",
    border: "none",
    padding: "12px",
    width: "100%",
    borderRadius: "6px",
    fontSize: "1rem",
    cursor: "pointer",
};
