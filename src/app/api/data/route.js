import { NextResponse } from "next/server";

// Simpan data sementara di memory
let lastData = null;

// 🔹 Menerima data dari ESP32 via POST
export async function POST(req) {
    try {
        const body = await req.json();
        console.log("Data diterima dari ESP32:", body);

        lastData = { ...body, timestamp: new Date().toISOString() };

        return NextResponse.json({ success: true, received: lastData });
    } catch (error) {
        console.error(error);
        return NextResponse.json({ success: false, error: error.message }, { status: 400 });
    }
}

// 🔹 Endpoint untuk melihat data terakhir
export async function GET() {
    if (!lastData) {
        return NextResponse.json({ message: "Belum ada data dari ESP32." });
    }
    return NextResponse.json(lastData);
}
