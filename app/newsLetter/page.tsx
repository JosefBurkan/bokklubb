import SendMailButton from '@/app/components/sendMailButton';
import RemoveEmailButton from '@/app/components/RemoveEmailButton';
// import Image from "next/image";

import { createClient } from "@/supabase/server";
import { cookies } from "next/headers";

const cardValues = [
  { title: "Hot or not", content: "Hva som er hot i bokverdenen akkurat nå, og hva som ikke er det" },
  { title: "Bokanbefalinger", content: "Bøker vi tror du kommer til å elske, utenom månedens bok" },
  { title: "Månedens community-anmeldelse", content: "Én anmeldelse fra fellesskapet, valgt ut av LeseLy" },
  { title: "Lese-FEM", content: "Fem faste spørsmål til en forfatter eller noen fra bokbransjen" },
  { title: "Lesely-oppdateringer", content: "Kommende arrangementer, nyheter og det som skjer i fellesskapet" },
];

export default async function NewsLetter() {
  const cookieStore = await cookies();
  const supabase = await createClient(cookieStore);

  // Sjekk om brukeren er logget inn
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return (
      <p className="mx-auto mt-30 p-10 bg-white rounded-2xl">
        Du må være logget inn for å melde deg opp for nyheter
      </p>
    );
  }

  return (
    <div className="bg-[#FCF3E5] py-10 px-4">
      <div className="mx-auto max-w-6xl px-6 text-[#331F2E]">

        <section className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="max-w-xl">
            <h3 className="bg-[#E3CDDD] w-60 rounded-2xl text-center text-sm py-1 font-bold mb-5">
              GRATIS · ÉN GANG I MÅNEDEN
            </h3>
            <h2 className="mb-3 text-6xl font-semibold text-[#5C3C54]">
              LeseLy-magasinet
            </h2>
            <p>
              Skriv inn eposten din her for å melde deg opp til klubbens nyhetsbrev!
            </p>
            <p className="mt-2 text-sm text-[#5C5057]">
              Det vil kun registrere eposten du vil og navnet på brukeren din. Deretter vil du
              motta en epost hver gang klubben sender ut nyheter.
            </p>

            <div className="mt-8 text-sm text-[#5C3C54] font-bold">
              E-postadresse
            </div>
            <div className="mt-2">
              <SendMailButton />
            </div>
            <div className="text-gray-500 text-sm mt-3">
              Ingen innlogging nødvendig. Du kan melde deg av når du vil.
            </div>

            <p className="font-bold text-red-500 pt-2">
              NB! Husk å sjekke om eposten havner i søppelpost!
            </p>

            <p className="pt-5">
              Vil du ikke motta flere eposter fra oss?
            </p>
            <RemoveEmailButton />
            <p>Meld deg ut her!</p>
          </div>

        {/* Bildet skal inn her! */}
          <div className="md:w-1/3 bg-purple-600 h-125 rounded-xl shadow-2xl">
            
            
          </div>
        </section>

        {/* Kort */}
        <h1 className="text-3xl font-medium mt-20">
          Dette får du hver måned
        </h1>
        <div className="text-gray-500 text-sm mt-3">
          Faste spalter, så du vet hva du kan glede deg til.
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3 mt-5">
          {cardValues.map((card, index) => (
            <div key={card.title} className="bg-white rounded-xl p-5 shadow-md">
              <div className="text-red-400 font-semibold">
                0{index + 1}
              </div>
              <h4 className="text-xl font-semibold">
                {card.title}
              </h4>
              <p className="text-gray-500 text-md mt-1">
                {card.content}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}