import { NextResponse } from "next/server";

export async function POST(req) {
    const { email, password } = await req.json();

    // Simulación de credenciales válidas
    const adminEmail = "admin@tienda.com";
    const adminPassword = "123456";

    if (email === adminEmail && password === adminPassword) {
        const response = NextResponse.json({ success: true });

        // Establece cookie segura
        response.cookies.set("admin-auth", "true", {
            path: "/",
            httpOnly: true,
            sameSite: "lax",
            maxAge: 60 * 60 * 2, // 2 horas
        });

        return response;
    }

    return NextResponse.json({ success: false, message: "Credenciales inválidas" }, { status: 401 });
}
