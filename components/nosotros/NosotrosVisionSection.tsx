"use client";

import Image from "next/image";
import { useReveal } from "@/components/hooks/useReveal";
import { useLanguage } from "@/context/LanguageContext";

export default function NosotrosVisionSection() {
  const s2 = useReveal({ duration: 1100 });
  const IMG_FOCUS_MS = 2500;
  const { language, t } = useLanguage();

  return (
    <section
      id="vision"
      data-section="02"
      className="relative overflow-hidden bg-[#002B49] text-white"
    >
      {/* Desktop: composición original en el extremo derecho. */}
      <div
        aria-hidden="true"
        className={`pointer-events-none ios-safe-decor-number absolute hidden md:block md:right-[-20px] lg:right-[-40px] md:top-80 lg:top-10 z-10 select-none font-heading font-black text-[180px] leading-none text-white/10 transition-opacity duration-700 ${s2.visible ? "opacity-100" : "opacity-0"}`}
      >
        02
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.10]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.22) 1px, transparent 1px)",
          backgroundSize: "92px 92px",
        }}
      />

      <div
        ref={s2.ref as any}
        className={`transition-opacity ease-out ${s2.fadeClass}`}
        style={s2.fadeStyle}
      >
        <div className="grid min-h-[64vh] md:min-h-[70vh] lg:grid-cols-12">
          {/* IMAGEN */}
          <div
            className={`
              group relative h-[40vh] overflow-hidden transition-[filter] ease-out
              sm:h-[45vh] lg:col-span-3 lg:h-auto
              ${s2.visible ? "blur-0" : "blur-md"}
            `}
            style={{ transitionDuration: `${IMG_FOCUS_MS}ms` }}
          >
            <Image
              src="/images/original/obreros.JPG"
              alt={t("Visión")}
              fill
              className="
                object-cover object-[center_25%] md:object-center
                will-change-transform transition-transform duration-700 ease-out
                group-hover:scale-105
              "
            />

            <div className="absolute inset-0 bg-black/45 mix-blend-multiply" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
          </div>

          {/* TEXTO */}
          <div
            className={`
    ios-heading-motion lg:col-span-9 flex items-center
    px-6 md:px-16
    py-14 sm:py-14 md:py-16
    transition-all ease-out delay-300 duration-700
    ${s2.visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"}
  `}
          >
            <div className="relative max-w-3xl w-full mx-0 md:mx-auto lg:mx-0 lg:ml-10">
              {/* Número decorativo mobile */}
              <div
                aria-hidden="true"
                className="pointer-events-none ios-safe-decor-number absolute -right-0 top-0 z-0 select-none font-heading font-black text-[110px] text-white/10 transition-opacity duration-700 md:hidden"
              >
                02
              </div>

              <h2 style={{ lineHeight: 0.92 }} className="ios-safe-title relative z-10 mt-4 font-heading font-black uppercase text-5xl md:text-6xl">
                {t("Visión")}
              </h2>

              <p className="relative z-10 mt-8 font-body text-white/85 text-base md:text-xl leading-relaxed">
                {language === "es"
                  ? "Queremos ser el faro de innovación en ingeniería y construcción del sur de la región. Estamos construyendo nuestro liderazgo sobre la base de la más "
                  : "We aim to be a beacon of innovation in engineering and construction across the southern region. We are building our leadership on "}
                <strong className="font-semibold text-white">
                  {language === "es"
                    ? "sólida confianza de nuestros clientes, el talento de nuestros equipos y de un resultado excepcional"
                    : "the strong trust of our clients, the talent of our teams and exceptional results"}
                </strong>{" "}
                {language === "es"
                  ? "en cada uno de nuestros proyectos y desarrollos."
                  : "in every project and development."}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
