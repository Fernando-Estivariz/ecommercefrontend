//src/app/admin/productos/editar/[id]/page.jsx
"use client";

import { useRouter, useParams } from "next/navigation";
import { useState, useEffect } from "react";

export default function EditarProductoPage() {
    const router = useRouter();
    const { id } = useParams();

    const [formulario, setFormulario] = useState({
        nombre: "",
        descripcion: "",
        precio: "",
        imagen: "",
        categoria: "",
    });

    const [categorias, setCategorias] = useState([]);
    const [preview, setPreview] = useState(null);
    const [error, setError] = useState("");

    useEffect(() => {
        // Cargar categorías desde localStorage (o usar por defecto si no hay)
        const guardadas = JSON.parse(localStorage.getItem("categoriasTienda")) || [
            { id: 1, nombre: "Luces" },
            { id: 2, nombre: "Parachoques" },
            { id: 3, nombre: "Accesorios interiores" },
        ];
        setCategorias(guardadas);

        // Cargar producto desde localStorage
        const productos = JSON.parse(localStorage.getItem("productosTienda")) || [];
        const productoId = parseInt(id);
        const producto = productos.find((p) => p.id === productoId);

        if (!producto) {
            setError("Producto no encontrado");
        } else {
            setFormulario({ ...producto });
            setPreview(producto.imagen); // mostrar imagen actual
        }
    }, [id]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormulario({ ...formulario, [name]: value });
    };

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onloadend = () => {
            setPreview(reader.result);
            setFormulario({ ...formulario, imagen: reader.result });
        };
        reader.readAsDataURL(file);
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const productos = JSON.parse(localStorage.getItem("productosTienda")) || [];
        const actualizado = productos.map((p) =>
            p.id === parseInt(id) ? { ...p, ...formulario } : p
        );
        localStorage.setItem("productosTienda", JSON.stringify(actualizado));

        router.push("/admin");
    };

    if (error) {
        return (
            <main style={{ padding: "40px", textAlign: "center" }}>
                <h2 style={{ color: "#d32f2f" }}>{error}</h2>
            </main>
        );
    }

    return (
        <main style={{ padding: "40px", maxWidth: "600px", margin: "0 auto" }}>
            <h1 style={{ color: "#ff6f00", marginBottom: "30px" }}>Editar producto</h1>

            <form onSubmit={handleSubmit}>
                <label>Nombre:</label>
                <input
                    type="text"
                    name="nombre"
                    value={formulario.nombre}
                    onChange={handleChange}
                    required
                    style={input}
                />

                <label>Descripción:</label>
                <textarea
                    name="descripcion"
                    value={formulario.descripcion}
                    onChange={handleChange}
                    required
                    style={{ ...input, height: "100px" }}
                />

                <label>Precio (Bs):</label>
                <input
                    type="number"
                    name="precio"
                    value={formulario.precio}
                    onChange={handleChange}
                    required
                    style={input}
                />

                <label>Imagen actual:</label>
                {preview && (
                    <img
                        src={preview}
                        alt="Imagen actual"
                        style={{
                            width: "100%",
                            marginBottom: "15px",
                            borderRadius: "10px",
                        }}
                    />
                )}

                <label>Reemplazar imagen:</label>
                <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    style={input}
                />

                <label>Categoría:</label>
                <select
                    name="categoria"
                    value={formulario.categoria}
                    onChange={handleChange}
                    required
                    style={input}
                >
                    <option value="">Seleccionar</option>
                    {categorias.map((cat) => (
                        <option key={cat.id} value={cat.nombre}>
                            {cat.nombre}
                        </option>
                    ))}
                </select>

                <button type="submit" style={btnGuardar}>Guardar cambios</button>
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
