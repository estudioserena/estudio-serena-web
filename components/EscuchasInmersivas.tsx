import Image from "next/image";
import FadeUp from "./FadeUp";

type Sesion = {
  src: string;
  alt: string;
  titulo: string;
  meta: string;
  hora: string;
  link: string;
};

type Dia = {
  fecha: string;
  sesiones: Sesion[];
};

const dias: Dia[] = [
  {
    fecha: "Sábado 9 de Enero",
    sesiones: [
      {
        src: "/escuchas-inmersivas-star-wars-9-enero.png",
        alt: "Star Wars: El Imperio Contraataca · John Williams · Escuchas Inmersivas en Estudio Serena, sábado 9 de enero",
        titulo: "Star Wars: El Imperio Contraataca",
        meta: "John Williams · Dolby Atmos",
        hora: "18:00",
        link: "https://www.portaldisc.com/evento/starwars",
      },
      {
        src: "/escuchas-inmersivas-dune-parte-3-9-enero.png",
        alt: "Dune: Parte 3 · Hans Zimmer · Escuchas Inmersivas en Estudio Serena, sábado 9 de enero",
        titulo: "Dune: Parte 3",
        meta: "Hans Zimmer · Dolby Atmos",
        hora: "20:00",
        link: "https://www.portaldisc.com/evento/duneparte3",
      },
    ],
  },
  {
    fecha: "Jueves 21 de Enero",
    sesiones: [
      {
        src: "/escuchas-inmersivas-machine-head-21-enero.png",
        alt: "Machine Head · Deep Purple · Escuchas Inmersivas en Estudio Serena, jueves 21 de enero",
        titulo: "Machine Head",
        meta: "Deep Purple · Dolby Atmos",
        hora: "19:00",
        link: "https://www.portaldisc.com/evento/deeppurple",
      },
      {
        src: "/escuchas-inmersivas-la-woman-21-enero.png",
        alt: "L.A. Woman · The Doors · Escuchas Inmersivas en Estudio Serena, jueves 21 de enero",
        titulo: "L.A. Woman",
        meta: "The Doors · Dolby Atmos",
        hora: "20:30",
        link: "https://www.portaldisc.com/evento/lawoman",
      },
    ],
  },
  {
    fecha: "Sábado 30 de Enero",
    sesiones: [
      {
        src: "/escuchas-inmersivas-lets-dance-30-enero.png",
        alt: "Let's Dance · David Bowie · Escuchas Inmersivas en Estudio Serena, sábado 30 de enero",
        titulo: "Let's Dance",
        meta: "David Bowie · Dolby Atmos",
        hora: "18:00",
        link: "https://www.portaldisc.com/evento/letsdance",
      },
      {
        src: "/escuchas-inmersivas-purple-rain-30-enero.png",
        alt: "Purple Rain · Prince · Escuchas Inmersivas en Estudio Serena, sábado 30 de enero",
        titulo: "Purple Rain",
        meta: "Prince · Dolby Atmos",
        hora: "19:30",
        link: "https://www.portaldisc.com/evento/purplerain",
      },
    ],
  },
];

export default function EscuchasInmersivas() {
  return (
    <section className="w-full border-b border-crema/[0.06]">
      <div className="max-w-7xl mx-auto px-6 lg:px-16 py-20">
        <FadeUp>
          <p className="font-mono text-sm tracking-widest text-senal font-medium mb-4 text-center">
            ESCUCHAS INMERSIVAS
          </p>
          <h2 className="font-syne text-4xl md:text-5xl lg:text-6xl font-bold text-crema leading-tight text-center mb-6">
            Tu música preferida como nunca
            <br />
            antes la has escuchado.
          </h2>
          <p className="font-dm text-[15px] font-light text-crema/70 leading-relaxed max-w-2xl mx-auto text-center mb-4">
            Sesiones de escucha de discos completos en Dolby Atmos 7.1.4. Sala
            semi-oscura. 6 sillas. Experiencia única en la Región de Coquimbo.
          </p>
          <p className="font-mono text-[11px] tracking-[0.12em] text-senal text-center mb-14">
            6 CUPOS POR FUNCIÓN · $13.000 CLP · CARGO INCLUIDO
          </p>
        </FadeUp>

        <div className="max-w-3xl mx-auto flex flex-col gap-16">
          {dias.map((dia) => (
            <div key={dia.fecha}>
              <FadeUp>
                <h3 className="font-mono text-sm tracking-widest text-crema/80 text-center uppercase mb-8">
                  {dia.fecha}
                </h3>
              </FadeUp>
              <div className="flex flex-wrap justify-center gap-6">
                {dia.sesiones.map((sesion, i) => (
                  <FadeUp
                    key={sesion.link}
                    delay={i * 0.1}
                    className="w-full sm:w-[calc(50%-12px)]"
                  >
                    <div className="bg-medianoche border-t-2 border-senal p-6 md:p-8 text-center h-full flex flex-col">
                      <Image
                        src={sesion.src}
                        width={1080}
                        height={1350}
                        sizes="(min-width: 768px) 320px, (min-width: 640px) 45vw, 90vw"
                        className="w-full h-auto mb-6"
                        alt={sesion.alt}
                      />
                      <h4 className="font-syne text-lg md:text-xl lg:text-sm font-extrabold text-crema leading-tight mb-2 line-clamp-2 min-h-[2.6em]">
                        {sesion.titulo}
                      </h4>
                      <p className="font-mono text-[11px] tracking-[0.12em] text-senal mb-6">
                        {sesion.meta}
                      </p>
                      <div className="mt-auto flex flex-col sm:flex-row gap-3 justify-center">
                        <a
                          href={sesion.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 inline-block font-syne text-sm font-bold tracking-wide bg-senal text-crema px-6 py-3 hover:shadow-[0_0_24px_rgba(74,124,246,0.25)] transition-shadow"
                        >
                          Entradas · {sesion.hora} hrs
                        </a>
                      </div>
                    </div>
                  </FadeUp>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
