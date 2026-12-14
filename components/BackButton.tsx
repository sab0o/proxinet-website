"use client";

import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";

export default function BackButton() {
  const router = useRouter();

  function handleGoBack() {
    if (window.history.length > 1) {
      router.back();
      return;
    }

    router.push("/");
  }

  return (
    <button
      type="button"
      onClick={handleGoBack}
      className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-7 py-3 text-sm font-bold text-[#172554] transition-all hover:-translate-y-0.5 hover:border-[#2457F5] hover:bg-blue-50 hover:text-[#2457F5] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2457F5]"
    >
      <ArrowLeft aria-hidden="true" size={17} strokeWidth={2.1} />
      Halaman Sebelumnya
    </button>
  );
}
