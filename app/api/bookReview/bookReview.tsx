'use server'

import { redirect } from 'next/navigation'
import { createClient } from "@/supabase/server";
import { cookies } from "next/headers";

export default async function addReview(formData: FormData) {
    const cookieStore = await cookies();
    const supabase = createClient(cookieStore)

    const { data: { user } } = await supabase.auth.getUser();
    if (!user) redirect("/login");

    const username =
        user.user_metadata?.preferred_username ??
        user.user_metadata?.user_name ??
        user.user_metadata?.username ??
        user.user_metadata?.full_name ??
        user.user_metadata?.name ??
        "Bokklubbmedlem";

    const { data: profile } = await supabase
        .from("profiles")
        .select("display_name")
        .eq("id", user.id)
        .maybeSingle();
    const userName = profile?.display_name || username;

    const review = String(formData.get("review") ?? "").trim();
    const rating = Number(formData.get("rating"));
    const spice = Number(formData.get("spice"));
    if (!review || !Number.isFinite(rating) || !Number.isFinite(spice)) {
        throw new Error("Skriv en anmeldelse og velg gyldige vurderinger.");
    }

    const { error } = await supabase
        .from("book_reviews")
        .insert({
            review,
            user_id: user.id,
            book_id: 1,
            made_by: userName,
            rating,
            spice,
        });

    if (error) {
        console.error("Error inserting review:", error);
        throw new Error("Kunne ikke lagre anmeldelsen.");
    }

    redirect("/book-of-the-month");

}
