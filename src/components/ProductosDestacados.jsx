// src/components/ProductosDestacados.jsx

export default function ProductosDestacados() {
    // Lista simulada de productos destacados (reemplazable por base de datos en el futuro)
    const productos = [
        {
            id: 1,
            nombre: "Faro LED 4x4 Alta Potencia",
            precio: "Bs 350",
            imagen: "/productos/faro-led.jpg",
        },
        {
            id: 2,
            nombre: "Parachoques Off-Road",
            precio: "Bs 700",
            imagen: "/productos/parachoques.jpg",
        },
        {
            id: 3,
            nombre: "Alfombra Interior Premium",
            precio: "Bs 120",
            imagen: "/productos/alfombra.jpg",
        },
        {
            id: 4,
            nombre: "Volante Deportivo Cuero",
            precio: "Bs 250",
            imagen: "/productos/volante.jpg",
        },
    ];

    return (
        <section style={{ padding: "40px 20px", textAlign: "center" }}>
            <h2 style={{ fontSize: "2rem", marginBottom: "30px", color: "#ff6f00" }}>
                Productos destacados
            </h2>
            <div
                style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
                    gap: "20px",
                    maxWidth: "1000px",
                    margin: "0 auto",
                }}
            >
                {productos.map((prod) => (
                    <div
                        key={prod.id}
                        style={{
                            borderRadius: "10px",
                            overflow: "hidden",
                            boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
                            backgroundColor: "#fff",
                        }}
                    >
                        <img
                            src={prod.imagen}
                            alt={prod.nombre}
                            style={{ width: "100%", height: "150px", objectFit: "cover" }}
                        />
                        <div style={{ padding: "10px" }}>
                            <h3 style={{ margin: "10px 0" }}>{prod.nombre}</h3>
                            <p style={{ fontWeight: "bold", color: "#ff6f00" }}>{prod.precio}</p>
                            <button
                                style={{
                                    backgroundColor: "#ff6f00",
                                    color: "white",
                                    border: "none",
                                    padding: "10px 15px",
                                    borderRadius: "5px",
                                    cursor: "pointer",
                                    marginTop: "10px",
                                }}
                            >
                                Agregar al carrito
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
