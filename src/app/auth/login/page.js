"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function LoginPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      const result = await signIn("credentials", {
        email: formData.email,
        password: formData.password,
        redirect: false,
      });

      if (result?.error) {
        setError(result.error);
      } else {
        router.push("/");
        router.refresh();
      }
    } catch (err) {
      setError("Terjadi kesalahan... mungkin sesuatu sedang mengintai 👁️");
    } finally {
      setIsLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12 bg-gradient-to-b from-black via-[#1a001f] to-[#0a000a] text-gray-100 overflow-y-auto">
      <div className="max-w-md w-full bg-black/40 backdrop-blur-md border border-red-900 shadow-[0_0_20px_#7f1d1d] rounded-2xl p-8 space-y-8 animate-fade-in">
        <div className="text-center">
          <h2 className="text-3xl font-extrabold text-red-600 drop-shadow-[0_0_8px_#7f1d1d]">
            🔥Login ke koleksi horor🔥
          </h2>
          <p className="mt-2 text-sm text-gray-400">
            Belum punya akun?{" "}
            <Link
              href="/auth/register"
              className="text-red-500 hover:text-red-400 underline transition"
            >
              Daftar... kalau berani 😈
            </Link>
          </p>
        </div>

        {error && (
          <div className="rounded-md bg-red-900/40 border border-red-700 p-3 text-red-300 text-sm shadow-[0_0_10px_#7f1d1d]">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="email" className="block text-sm text-gray-300 mb-1">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              value={formData.email}
              onChange={handleChange}
              className="w-full px-3 py-2 bg-[#0d0d0d] border border-gray-700 rounded-md text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-red-600 focus:border-red-600"
              placeholder="Masukkan email..."
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="block text-sm text-gray-300 mb-1"
            >
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              required
              value={formData.password}
              onChange={handleChange}
              className="w-full px-3 py-2 bg-[#0d0d0d] border border-gray-700 rounded-md text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-red-600 focus:border-red-600"
              placeholder="••••••••"
            />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-2 px-4 text-sm font-bold rounded-md text-white bg-gradient-to-r from-red-700 to-red-900 hover:from-red-600 hover:to-red-800 focus:ring-2 focus:ring-red-500 focus:outline-none transition-all shadow-[0_0_10px_#7f1d1d] disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {isLoading ? "Memanggil roh..." : "Masuk ke Dunia Gelap"}
          </button>
        </form>

        <div className="text-center mt-4">
          <Link
            href="/"
            className="text-sm text-gray-400 hover:text-red-400 underline"
          >
            ← Kembali sebelum terlambat
          </Link>
        </div>
      </div>
    </div>
  );
}
