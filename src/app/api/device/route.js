import { NextResponse } from "next/server";
import { db, ref, push, set } from "@/lib/firebase";

export async function POST(req) {
    try {
        const data = await req.json();

        if (!data.device) {
            return NextResponse.json(
                { error: "Invalid data format" },
                { status: 400 }
            );
        }

        const newRef = push(ref(db, "deviceData"));
        await set(newRef, {
            ...data,
            time: new Date().toISOString(),
        });

        console.log("📥 Data diterima dari ESP32:", data);

        return NextResponse.json({ ok: true, message: "Data stored successfully" });
    } catch (error) {
        console.error("❌ Error:", error);
        return NextResponse.json({ ok: false, error: error.message }, { status: 500 });
    }
}

export async function GET() {
    return NextResponse.json({
        message: "Gunakan POST untuk kirim data ke Firebase.",
    });
}
