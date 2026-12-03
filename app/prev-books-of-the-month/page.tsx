import { cookies } from "next/headers";
import { createClient } from "@/supabase/server";
import DisplayStarRating from "../components/Reviews/DisplayStarRating";
import Link from "@/node_modules/next/link";

export default async function prevBooksOfTheMonth() {


    // Brukes til å vise datoen igjennom "created_at"-tabellen fra databasen
    const months = ["Januar", "Februar", "Mars",
                    "April", "Mai", "Juni",
                    "Juli", "August", "September",
                    "Oktober", "November", "Desember"]

    const cookieStore = await cookies();
    const supabase = createClient(cookieStore);

    // Hent alle bøker som ikke er markert som månedens bok
    const { data: books, error } = await supabase
        .from("Books")
        .select("*")
        .eq("active", false);
  
    if (error) {
      console.error(
        "Error fetching events:",
        error
      );
    }

    const { data: reviews } = await supabase
    .from("book_reviews")
    .select("*, profiles(*)")
    .not("review", "is", null)

    if (error) {
        console.error(
            "Error fetching events:",
            error
        );
    }

    console.log(books);

    return (
        <div className="text-black">
            <h1 className="text-center pt-[72px] text-4xl text-black">
                Dette har vi lest sammen
            </h1>

            <div className="mx-auto grid max-w-[1300px] grid-cols-1 justify-items-center gap-6 p-4 md:p-10 xl:grid-cols-2 xl:gap-10">
                 {books?.map((book) => {
                const bestReview = reviews
                    ?.filter((r) => r.book_id === book.id)
                    .sort((a, b) => b.rating - a.rating)[0];

        return (
            <div
                key={book.id}
                className="w-full max-w-150 rounded-2xl bg-white p-4 shadow-md"
            >
                {/* Bok-info: stablet på mobil, side om side fra sm og opp */}
                <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-start sm:gap-0">
                    <img
                        className="w-32 shrink-0 rounded-sm"
                        src={book.cloudinaryPath}
                        alt={book.name}
                    />

                    <div className="flex min-w-0 flex-col gap-3 sm:ml-5">
                        <h3 className="text-xl font-bold">{book.name}</h3>
                        <p>{book.description}</p>
                        {/* Bruker datoen til å hente riktig posisjon fra månedslista */}
                        <p className="text-sm text-gray-500">
                            Denne boka gjaldt for: {months[new Date(book.created_at).getMonth()]}
                        </p>
                    </div>
                </div>

                {/* Community reviews */}
                <div className="mt-5 flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                    <p>📖 Community reviews</p>

                    <Link
                        href={`book-reviews/${book.id}`}
                        className="text-sm text-gray-500 underline"
                    >
                        Les alle reviews her →
                    </Link>
                </div>

                <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-stretch">
                    <div className="w-full flex-1 rounded-lg bg-[#FCF3E5] p-4 sm:min-h-35">
                        <div>
                            <p className="inline-block rounded-2xl bg-[#F6DCE8] px-3 py-1 font-bold text-[#85597A]">
                                elsket den
                            </p>
                        </div>

                        {bestReview && (
                            <div className="pt-2 pl-1 text-black">
                                <p className="line-clamp-2 text-[#331F2E]">
                                    {bestReview.review}
                                </p>
                                <div className="flex items-center justify-between gap-4 text-sm text-gray-500 md:justify-start md:gap-15 pt-3">
                                    {bestReview.profiles?.display_name}
                                    <DisplayStarRating value={bestReview.rating} />
                                </div>
                            </div>
                        )}
                    </div>

                    <div className="w-full flex-1 rounded-lg bg-[#FCF3E5] p-4 sm:min-h-35">
                        <p className="inline-block rounded-2xl bg-[#E9E1E5] px-3 py-1 font-bold text-[#85597A]">
                            ikke for meg
                        </p>
                    </div>
                </div>
            </div>
                );
            })}
        </div>
        </div>
    );
}
