import ListBuku from "./components/ListBuku";
import Search from "./components/Search";
import Navbar from "./components/Navbar";

export default async function Home() {
  const res = await fetch(
    "https://openlibrary.org/subjects/horor.json?limit=12",
    { cache: "no-store" }
  );

  if (!res.ok) {
    throw new Error("Gagal ambil data buku!");
  }

  const data = await res.json();

  return (
    <main className="relative mx-auto max-w-7xl px-6 py-10 bg-gradient-to-b from-black via-[#0f0f0f] to-[#1a1a1a] text-gray-100 overflow-hidden">
      {/* Efek cahaya lembut */}
      <div className="pointer-events-none absolute -top-20 -left-20 h-64 w-64 rounded-full bg-purple-700/20 blur-3xl" />
      <div className="pointer-events-none absolute top-32 -right-20 h-52 w-52 rounded-full bg-red-600/20 blur-3xl" />

      {/* Navbar */}
      <Navbar />

      {/* Hero Section */}
      <section className="relative mb-10 text-center">
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-3">
          <span className="bg-gradient-to-r from-red-700 via-purple-600 to-indigo-700 bg-clip-text text-transparent">
            👻 Koleksi Buku Horor
          </span>
        </h1>
        <p className="text-gray-400 max-w-2xl mx-auto">
          Selami dunia misteri dan ketegangan! Temukan kisah menegangkan,
          makhluk gaib, dan rahasia kelam yang menunggu untuk kamu baca.
        </p>
      </section>

      {/* Search panel */}
      <section className="bg-[#111111]/70 backdrop-blur-md border border-gray-800 rounded-2xl p-4 sm:p-5 shadow-lg shadow-purple-900/20">
        <Search initialBooks={data.works} />
      </section>

      {/* Recommendations */}
      <section className="mt-10">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-xl sm:text-2xl font-semibold text-purple-400">
            Rekomendasi Seram 🔮
          </h2>
        </div>
        <ListBuku books={data.works} />
      </section>

      {/* Footer */}
      <footer className="mt-14 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} Horror Library — Berani baca sendirian?
      </footer>
    </main>
  );
}
