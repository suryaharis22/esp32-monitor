"use client";
import { useEffect, useState } from "react";
import { db, ref, onValue } from "@/lib/firebase";

export default function Home() {
  const [dataList, setDataList] = useState([]);

  useEffect(() => {
    const starCountRef = ref(db, "deviceData");
    onValue(starCountRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const arr = Object.values(data);
        setDataList(arr.reverse());
      } else {
        setDataList([]);
      }
    });
  }, []);

  return (
    <main className="min-h-screen bg-gray-100 flex flex-col items-center p-6">
      <h1 className="text-3xl font-bold mb-6">📡 ESP32 + SIM800L Monitor</h1>
      <div className="bg-white shadow-xl rounded-2xl p-6 w-full max-w-3xl">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b text-gray-600">
              <th className="p-2">Waktu</th>
              <th className="p-2">Device</th>
              <th className="p-2">Temp (°C)</th>
              <th className="p-2">Hum (%)</th>
              <th className="p-2">Status</th>
            </tr>
          </thead>
          <tbody>
            {dataList.map((item, index) => (
              <tr
                key={index}
                className="border-b hover:bg-gray-50 transition-all"
              >
                <td className="p-2 text-sm text-gray-500">
                  {new Date(item.time).toLocaleString()}
                </td>
                <td className="p-2">{item.device}</td>
                <td className="p-2">{item.temp}</td>
                <td className="p-2">{item.hum}</td>
                <td
                  className={`p-2 font-semibold ${item.status === "OK" ? "text-green-600" : "text-red-600"
                    }`}
                >
                  {item.status}
                </td>
              </tr>
            ))}
            {dataList.length === 0 && (
              <tr>
                <td colSpan={5} className="text-center p-4 text-gray-400">
                  Tidak ada data
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </main>
  );
}
