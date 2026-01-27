"use client";

import { useEffect, useRef, useState } from "react";

export default function CameraPage() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const captureCanvasRef = useRef<HTMLCanvasElement>(null);
  const overlayCanvasRef = useRef<HTMLCanvasElement>(null);

  const [boxes, setBoxes] = useState<number[][]>([]);
  const [loading, setLoading] = useState(false);

  // 1️⃣ NYALAKAN KAMERA
  useEffect(() => {
    navigator.mediaDevices.getUserMedia({ video: true }).then((stream) => {
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    });
  }, []);

  // 2️⃣ AMBIL FRAME + KIRIM KE BACKEND
  const predict = async () => {
    if (!videoRef.current || !captureCanvasRef.current) return;

    setLoading(true);

    const video = videoRef.current;
    const canvas = captureCanvasRef.current;
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    const ctx = canvas.getContext("2d")!;
    ctx.drawImage(video, 0, 0);

    const blob = await new Promise<Blob>((resolve) =>
      canvas.toBlob((b) => resolve(b!), "image/jpeg"),
    );

    const formData = new FormData();
    formData.append("file", blob, "frame.jpg");

    const res = await fetch("http://localhost:8000/predict", {
      method: "POST",
      body: formData,
    });

    const data = await res.json();
    setBoxes(data.boxes || []);
    setLoading(false);

    drawBoxes(data.boxes || []);
  };

  // 3️⃣ GAMBAR KOTAK DI WAJAH
  const drawBoxes = (boxes: number[][]) => {
    const canvas = overlayCanvasRef.current;
    const video = videoRef.current;
    if (!canvas || !video) return;

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    const ctx = canvas.getContext("2d")!;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.strokeStyle = "lime";
    ctx.lineWidth = 2;
    ctx.font = "16px Arial";
    ctx.fillStyle = "lime";

    boxes.forEach(([x1, y1, x2, y2, conf]) => {
      ctx.strokeRect(x1, y1, x2 - x1, y2 - y1);
      ctx.fillText(`Face ${(conf * 100).toFixed(1)}%`, x1, y1 - 5);
    });
  };

  return (
    <div className="p-6">
      <div className="relative inline-block">
        <video ref={videoRef} autoPlay playsInline className="rounded" />
        <canvas ref={overlayCanvasRef} className="absolute top-0 left-0" />
      </div>

      <canvas ref={captureCanvasRef} className="hidden" />

      <button
        onClick={predict}
        className="mt-4 px-4 py-2 bg-black text-white rounded"
      >
        {loading ? "Detecting..." : "Detect Face"}
      </button>
    </div>
  );
}
