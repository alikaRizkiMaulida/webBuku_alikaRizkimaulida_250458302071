"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function RegisterPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: ""
  });
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (formData.password !== formData.confirmPassword) {
      setError("Password tidak cocok");
      return;
    }

    if (formData.password.length < 6) {
      setError("Password minimal 6 karakter");
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          password: formData.password
        })
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || "Registrasi gagal");
        return;
      }

      router.push("/auth/login?registered=true");
    } catch (err) {
      setError("Terjadi kesalahan, silakan coba lagi");
    } finally {
      setIsLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-gradient-to-b from-black via-gray-950 to-black overflow-hidden">
      {/* Efek petir */}
      <div className="absolute inset-0 bg-[url('/lightning.gif')] bg-cover opacity-10 mix-blend-screen animate-flash"></div>

      {/* Efek kabut */}
      <div className="absolute inset-0 bg-[url('/fog.png')] bg-cover opacity-20 animate-float"></div>

      {/* Bayangan darah menetes */}
      <div className="absolute top-0 left-0 w-full h-32 bg-[url('/blood-drip.png')] bg-repeat-x bg-top opacity-60 animate-drip"></div>

      <div className="max-w-md w-full space-y-8 bg-black/50 backdrop-blur-md p-8 rounded-2xl shadow-[0_0_40px_rgba(255,0,0,0.2)] border border-red-900/30 relative z-10">
        <div className="text-center">
          <h2 className="text-4xl font-extrabold text-red-600 drop-shadow-[0_0_8px_rgba(255,0,0,0.8)] font-[Creepster]">
            Daftar Akun Baru
          </h2>
          <p className="mt-2 text-sm text-gray-400">
            Atau{" "}
            <Link
              href="/auth/login"
              className="font-medium text-red-400 hover:text-red-500 transition"
            >
              login ke akun yang sudah ada
            </Link>
          </p>
        </div>

        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          {error && (
            <div className="rounded-md bg-red-950/60 border border-red-800 p-4 text-center">
              <p className="text-sm text-red-300">{error}</p>
            </div>
          )}

          <div className="space-y-3">
            {["name", "email", "password", "confirmPassword"].map((field) => (
              <div key={field}>
                <input
                  id={field}
                  name={field}
                  type={
                    field.includes("password")
                      ? "password"
                      : field === "email"
                      ? "email"
                      : "text"
                  }
                  required
                  value={formData[field]}
                  onChange={handleChange}
                  placeholder={
                    field === "name"
                      ? "Nama Lengkap"
                      : field === "email"
                      ? "Email"
                      : field === "password"
                      ? "Password (minimal 6 karakter)"
                      : "Konfirmasi Password"
                  }
                  className="block w-full px-3 py-2 rounded-md bg-gray-900/70 border border-gray-700 text-gray-200 placeholder-gray-500 focus:ring-2 focus:ring-red-600 focus:border-red-600 focus:outline-none transition sm:text-sm"
                />
              </div>
            ))}
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="group relative w-full flex justify-center py-2 px-4 text-sm font-medium rounded-md text-white bg-red-700 hover:bg-red-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-600 disabled:opacity-50 disabled:cursor-not-allowed shadow-[0_0_25px_rgba(255,0,0,0.4)] transition"
          >
            {isLoading ? "Memproses..." : "Daftar Sekarang"}
          </button>

          <div className="text-center">
            <Link
              href="/"
              className="text-sm text-red-400 hover:text-red-500 transition"
            >
              ← Kembali ke Beranda
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}
