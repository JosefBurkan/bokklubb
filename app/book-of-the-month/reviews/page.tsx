import { cookies } from "next/headers";
import { createClient } from "@/supabase/server";
import DisplayStarRating from "@/app/components/Reviews/DisplayStarRating";
import DisplaySpiceRating from "@/app/components/Reviews/DisplaySpiceRating";
import Link from "@/node_modules/next/link";

export default async function reviews()
{
    const cookieStore = await cookies();
    const supabase = createClient(cookieStore);

    {/* Henter månedens bok for å bruke ID'en dens i reviews-fetchen */}
    const { data: book, error } = await supabase
        .from("Books")
        .select("*")
        .eq("active", true)
        .single();
  
    if (error) {
      console.error(
        "Error fetching events:",
        error
      );
    }

    const { data: reviews } = await supabase
        .from("book_reviews")
        .select("*, profiles(*)")
        .eq("book_id", book.id)
        .not("review", "is", null)
    
    if (error) {
        console.error(
            "Error fetching events:",
            error
        );
    }
    
    
    return (
        <>
            <div className="relative mx-auto flex max-w-[1240px] flex-col gap-8 px-4 pt-[72px] text-[#331F2E]">
                <div className="text-center">
                    <p className="text-sm font-semibold uppercase tracking-widest text-[#C76247]">
                        Anmeldelser
                    </p>
                    <h1 className="mt-2 text-3xl font-bold text-[#5C3C54] md:text-4xl">
                        {book?.name}
                    </h1>
                    <p className="mt-2 text-[#5C5057]">
                        {reviews?.length ?? 0}{" "}
                        {reviews?.length === 1 ? "anmeldelse" : "anmeldelser"}
                    </p>
                </div>

                {reviews && reviews.length > 0 ? (
                    <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-3">
                        {reviews.map((review) => {
                            const name = review.profiles?.display_name ?? "Anonym";

                            return (
                                <div
                                    key={review.id}
                                    className="flex flex-col rounded-2xl border border-[#EFE2CF] bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                                >
                                    <div className="mb-4 flex items-center gap-3">
                                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#E3CDDD] font-bold text-[#5C3C54]">
                                            {name.charAt(0).toUpperCase()}
                                        </div>
                                        <div className="min-w-0">
                                            <p className="truncate font-semibold text-[#331F2E]">
                                                {name}
                                            </p>
                                            <p className="text-xs text-[#5C5057]">
                                                Skrevet av medlem
                                            </p>
                                        </div>
                                    </div>

                                    <p className="grow text-sm leading-relaxed text-[#331F2E]">
                                        {review.review}
                                    </p>

                                    <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#EFE2CF] pt-4">
                                        <div className="flex items-center gap-2">
                                            <span className="rounded-full bg-[#F2C676]/40 px-2 py-0.5 text-xs font-semibold text-[#5C3C54]">
                                                Rating
                                            </span>
                                            <DisplayStarRating value={review.rating} />
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <span className="rounded-full bg-[#C76247]/15 px-2 py-0.5 text-xs font-semibold text-[#C76247]">
                                                Spice
                                            </span>
                                            <DisplaySpiceRating value={review.spice} />
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                ) : (
                    <div className="rounded-2xl bg-[#5C3C54] p-10 text-center text-[#FCF3E5]">
                        Ingen har skrevet en anmeldelse ennå.
                    </div>
                )}
            </div>

            <div className="flex justify-center py-10">
                <Link
                    href="/book-of-the-month"
                    className="rounded-full border border-[#5C3C54] px-6 py-2 text-[#5C3C54] transition hover:bg-[#5C3C54] hover:text-[#FCF3E5]"
                >
                    ← Gå tilbake til månedens bok
                </Link>
            </div>
        </>
    );
}
