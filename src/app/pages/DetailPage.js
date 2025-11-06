"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useMemo } from "react";

export default function DetailPage({ book }) {
  const title =
    book?.title ||
    book?.title_suggest ||
    book?.display_title ||
    "Judul tidak tersedia";

  const authors =
    book?.authors?.map((a) => a?.name).filter(Boolean) ||
    (Array.isArray(book?.author_name) ? book.author_name : null) ||
    (book?.by_statement ? [book.by_statement] : null) ||
    [];

  const coverId =
    (Array.isArray(book?.covers) ? book.covers[0] : null) ||
    book?.cover_id ||
    book?.cover_i ||
    null;

  const placeholderImg = "https://placehold.co/600x900?text=No+Cover";
  const initialImgSrc = useMemo(() => {
    if (!coverId) return placeholderImg;
    return `https://covers.openlibrary.org/b/id/${coverId}-L.jpg`;
  }, [coverId]);

  const [imgSrc, setImgSrc] = useState(initialImgSrc);
  const [imgError, setImgError] = useState(false);

  const handleImageError = () => {
    if (!imgError) {
      setImgError(true);
      setImgSrc(placeholderImg);
    }
  };

  const rawDesc =
    (typeof book?.description === "string"
      ? book.description
      : book?.description?.value) ||
    book?.first_sentence ||
    "Belum ada deskripsi untuk buku ini.";

  const firstPublish =
    book?.first_publish_year ||
    book?.publish_year?.[0] ||
    book?.publish_date ||
    null;
  const pages = book?.number_of_pages || book?.pagination || null;

  let subjects = book?.subjects || book?.subject || [];
  if (!Array.isArray(subjects)) subjects = [];
  subjects = subjects
    .filter((s) => s != null && s !== "")
    .map((s) => (typeof s === "string" ? s : s?.name || String(s)))
    .slice(0, 12);

  const colorClasses = [
    "bg-red-900/40 text-red-200 ring-red-700/30",
    "bg-purple-900/40 text-purple-200 ring-purple-700/30",
    "bg-sky-900/40 text-sky-200 ring-sky-700/30",
    "bg-emerald-900/40 text-emerald-200 ring-emerald-700/30",
    "bg-fuchsia-900/40 text-fuchsia-200 ring-fuchsia-700/30",
    "bg-rose-900/40 text-rose-200 ring-rose-700/30",
  ];

  return (
    <main className="mx-auto max-w-6xl px-6 py-10 text-gray-100">
      <section className="grid gap-10 md:grid-cols-[360px,1fr]">
        {/* Cover */}
        <div className="md:justify-self-center">
          <div className="mx-auto w-full max-w-[360px]">
            <div className="rounded-2xl p-1.5 bg-gradient-to-br from-red-900/50 via-purple-900/30 to-slate-800/40">
              <div
                className="relative w-full overflow-hidden rounded-xl bg-black/50 backdrop-blur-md shadow-xl ring-1 ring-slate-700/50"
                style={{ aspectRatio: "2 / 3", minHeight: "450px" }}
              >
                <Image
                  src={imgSrc}
                  alt={title}
                  fill
                  priority
                  className="object-contain p-2"
                  sizes="(max-width: 768px) 90vw, 360px"
                  onError={handleImageError}
                />
                {(book?.physical_format || pages) && (
                  <div className="absolute top-2 left-2 flex gap-2">
                    {book?.physical_format && (
                      <span className="rounded-md bg-black/70 px-2 py-0.5 text-[11px] font-medium text-gray-300 ring-1 ring-gray-700">
                        {book.physical_format}
                      </span>
                    )}
                    {pages && (
                      <span className="rounded-md bg-black/70 px-2 py-0.5 text-[11px] font-medium text-gray-300 ring-1 ring-gray-700">
                        {pages} hlm
                      </span>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Subjects */}
          {subjects?.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-2">
              {subjects.map((s, i) => {
                const colorClass = colorClasses[i % colorClasses.length];
                return (
                  <span
                    key={`subject-${i}-${s}`}
                    className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset ${colorClass}`}
                  >
                    {s}
                  </span>
                );
              })}
            </div>
          )}
        </div>

        {/* Details */}
        <div className="md:col-span-2">
          <h1 className="text-3xl font-extrabold text-red-300">{title}</h1>
          {book?.subtitle && (
            <p className="mt-1 text-base text-gray-400">{book.subtitle}</p>
          )}
          {authors?.length > 0 && (
            <p className="mt-2 text-gray-400">
              Oleh:{" "}
              <span className="font-medium text-fuchsia-300">
                {authors.join(", ")}
              </span>
            </p>
          )}

          {/* Quick facts */}
          <div className="mt-4 flex flex-wrap items-center gap-2">
            {firstPublish && (
              <span
                className={`inline-flex items-center rounded-md px-2.5 py-1 text-xs font-medium ring-1 ring-inset ${colorClasses[0]}`}
              >
                📅 Tahun {firstPublish}
              </span>
            )}
            {pages && (
              <span
                className={`inline-flex items-center rounded-md px-2.5 py-1 text-xs font-medium ring-1 ring-inset ${colorClasses[1]}`}
              >
                📖 {pages} halaman
              </span>
            )}
          </div>

          {/* Deskripsi */}
          <div className="mt-6 rounded-lg bg-black/50 backdrop-blur-md ring-1 ring-slate-800/60 p-5 shadow-md">
            <h2 className="text-lg font-semibold text-fuchsia-300">
              Deskripsi
            </h2>
            <p className="mt-2 whitespace-pre-line text-gray-300 leading-relaxed">
              {typeof rawDesc === "string"
                ? rawDesc
                : JSON.stringify(rawDesc)}
            </p>
          </div>

          {/* Tombol Aksi */}
          <div className="mt-6 flex gap-3">
            <a
              href={book?.openlibrary_url || "https://openlibrary.org/"}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center rounded-md bg-gradient-to-r from-red-700 to-fuchsia-800 px-4 py-2 text-sm font-medium text-white shadow-md hover:opacity-90"
            >
              👁️ Lihat di OpenLibrary
            </a>
            <Link
              href="/"
              className="inline-flex items-center rounded-md border border-gray-700 bg-gray-900 px-4 py-2 text-sm font-medium text-gray-200 hover:bg-gray-800"
            >
              ⬅️ Kembali ke Beranda
            </Link>
          </div>
        </div>
      </section>

      {!book && (
        <div className="mt-10 rounded-lg border border-amber-600/40 bg-amber-900/20 p-4 text-amber-300">
          Data buku tidak ditemukan. Pastikan komponen ini dipanggil dengan prop
          "book" dari halaman dinamis.
        </div>
      )}
    </main>
  );
}
