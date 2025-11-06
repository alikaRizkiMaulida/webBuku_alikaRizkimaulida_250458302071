import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import AuthProvider from "./components/AuthProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Horror Library",
  description: "Temukan dan jelajahi buku-buku horor penuh misteri.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen text-gray-100 bg-gradient-to-br from-black via-[#0f0f0f] to-[#1a1a1a] relative`}
      >
        {/* Efek latar belakang (tidak menghalangi scroll) */}
        <div className="fixed inset-0 -z-10">
          {/* Cahaya mistik */}
          <div className="absolute -top-32 -left-32 h-96 w-96 rounded-full bg-purple-700/20 blur-3xl" />
          <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-red-700/20 blur-3xl" />

          {/* Kabut halus (opsional) */}
          <div className="absolute inset-0 bg-[url('/fog-texture.png')] bg-cover opacity-10 mix-blend-screen" />
        </div>

        {/* Konten utama */}
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
