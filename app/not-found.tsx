import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-garage-bg flex items-center justify-center p-8">
      <div className="text-center max-w-md">
        <h1 className="text-6xl font-bold text-garage-accent-orange mb-4">404</h1>
        <h2 className="text-2xl font-bold text-white mb-4">Page Not Found</h2>
        <p className="text-gray-400 mb-6">
          Halaman yang Anda cari tidak ditemukan.
        </p>
        <Link
          href="/"
          className="bg-garage-accent-orange hover:bg-orange-500 text-white px-6 py-3 rounded-lg font-semibold transition-colors inline-block"
        >
          Kembali ke Beranda
        </Link>
      </div>
    </div>
  );
}
