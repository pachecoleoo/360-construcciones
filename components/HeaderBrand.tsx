"use client";

import Image from "next/image";
import Link from "next/link";

export default function HeaderBrand() {
  return (
    <Link
      href="/"
      aria-label="360 Construcciones — Inicio"
      className="fixed left-4 top-4 z-[10000] block w-14 shrink-0 transition-opacity hover:opacity-90 sm:left-6 md:left-8 md:top-6 md:w-20"
    >
      <Image
        src="/brand/360blanco2.png"
        alt="360 Construcciones"
        width={80}
        height={80}
        priority
        className="h-auto w-full object-contain"
      />
    </Link>
  );
}
