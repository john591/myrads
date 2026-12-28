import { Suspense } from "react";
import type { Metadata } from "next";
import Formulaire from "@/components/Formulaire";
import { familles } from "@/lib/services";

export const metadata: Metadata = { title: "Demander un devis" };

const services = familles.map(({ slug, nom }) => ({ slug, nom }));

/** Présélectionne le service indiqué dans l'adresse (?service=…). */
async function FormulairePrerempli({ searchParams }: Pick<PageProps<"/devis">, "searchParams">) {
  const { service } = await searchParams;
  const choisi = services.find((s) => s.slug === service)?.slug ?? "";
  return <Formulaire key={choisi} services={services} choisi={choisi} />;
}

export default function Devis({ searchParams }: PageProps<"/devis">) {
  return (
    <>
      <section className="titre"><div className="cadre">
        <h1>Demander un devis</h1>
        <p>Décrivez votre besoin, même en quelques lignes. Nous vous recontactons pour préciser la demande.</p>
      </div></section>
      <section className="bande"><div className="cadre">
        <Suspense fallback={<p role="status">Chargement du formulaire…</p>}>
          <FormulairePrerempli searchParams={searchParams} />
        </Suspense>
      </div></section>
    </>
  );
}
