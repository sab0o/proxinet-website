import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, WifiOff } from "lucide-react";
import BackButton from "@/components/BackButton";

export const metadata: Metadata = {
  title: "404 | Halaman Tidak Ditemukan - PROXINET",
  description:
    "Halaman yang Anda cari tidak tersedia. Kembali ke Beranda PROXINET untuk menemukan informasi produk dan layanan.",
};

export default function NotFound() {
  return (
    <section className="relative isolate flex min-h-[calc(100svh-76px)] items-center overflow-hidden bg-[#F7F9FC] pb-20 pt-32">
      {/* Dekorasi latar */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-16 -z-10 size-[420px] rounded-full bg-blue-100/60 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-48 -right-32 -z-10 size-[480px] rounded-full bg-indigo-100/60 blur-3xl"
      />

      <div className="mx-auto grid w-full max-w-7xl items-center gap-12 px-6 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8 lg:px-10">
        {/* Konten utama */}
        <div className="order-2 max-w-2xl text-center lg:order-1 lg:text-left">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white/80 px-4 py-2 text-xs font-bold tracking-[0.14em] text-[#2457F5] shadow-sm">
            <span className="size-2 rounded-full bg-[#2457F5]" />
            404 · PAGE NOT FOUND
          </div>

          <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-[#172554] sm:text-4xl lg:text-5xl">
            Sepertinya kamu tersesat.
          </h1>

          <p className="mx-auto mt-5 max-w-xl text-base leading-8 text-slate-600 sm:text-lg lg:mx-0">
            Halaman yang kamu cari tidak ditemukan atau sudah tidak tersedia.
            Periksa kembali alamat yang kamu masukkan, atau kembali ke halaman
            utama untuk melanjutkan.
          </p>

          <div className="mt-9 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center lg:justify-start">
            <Link
              href="/"
              className="inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-[#2457F5] px-7 py-3 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition-all hover:-translate-y-0.5 hover:bg-[#1745D1] hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2457F5]"
            >
              Kembali ke Beranda
              <ArrowRight aria-hidden="true" size={18} strokeWidth={2.2} />
            </Link>

            <BackButton />
          </div>

          <p className="mt-8 text-xs font-semibold tracking-[0.18em] text-slate-400">
            #CONNECTINGTHEWORLD
          </p>
        </div>

        {/* Ilustrasi 404 */}
        <div className="order-1 mx-auto flex w-full max-w-[440px] items-center justify-center lg:order-2">
          <div className="relative flex aspect-square w-full items-center justify-center">
            <div
              aria-hidden="true"
              className="absolute inset-[8%] rounded-full border border-blue-200/70"
            />
            <div
              aria-hidden="true"
              className="absolute inset-[18%] rounded-full border border-dashed border-blue-200"
            />
            <div
              aria-hidden="true"
              className="absolute inset-[28%] rounded-full bg-gradient-to-br from-white via-blue-50 to-blue-100 shadow-[0_25px_80px_rgba(36,87,245,0.12)]"
            />

            <div className="relative flex flex-col items-center">
              <span className="select-none text-[clamp(7.5rem,22vw,11rem)] font-extrabold leading-none tracking-[-0.09em] text-[#2457F5] drop-shadow-[0_12px_22px_rgba(36,87,245,0.12)]">
                404
              </span>

              <div className="-mt-3 flex size-20 items-center justify-center rounded-3xl border border-blue-100 bg-white text-[#2457F5] shadow-xl shadow-blue-900/10 sm:size-24">
                <WifiOff aria-hidden="true" size={42} strokeWidth={1.6} />
              </div>
            </div>

            <span
              aria-hidden="true"
              className="absolute right-[12%] top-[24%] size-3 rounded-full bg-[#2457F5] ring-8 ring-blue-100/70"
            />
            <span
              aria-hidden="true"
              className="absolute bottom-[20%] left-[13%] size-2.5 rounded-full bg-sky-400 ring-8 ring-sky-100/80"
            />
            <span
              aria-hidden="true"
              className="absolute left-[18%] top-[18%] size-2 rounded-full bg-indigo-300"
            />

            <div className="absolute bottom-[8%] right-[8%] rounded-2xl border border-blue-100 bg-white/90 px-4 py-2 text-xs font-semibold text-[#2457F5] shadow-lg shadow-blue-900/5 backdrop-blur">
              Signal not found
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
