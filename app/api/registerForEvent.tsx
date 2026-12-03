'use server'

import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import { createClient } from "@/supabase/server";
import { revalidatePath } from "@/node_modules/next/cache";

export default async function registerForEvent(formdata: FormData)
{
    const cookieStore = await cookies();
    const supabase = createClient(cookieStore)

    const { data: { user } } = await supabase.auth.getUser();        
    if (!user) redirect("/login");

    const id = formdata.get("eventId") as string
    
    const userID = user.id;

    const { data: users, error: usersError } = await supabase
        .from("registeredForEvents")
        .select("*")
        .eq("eventID", id)
    
    if (usersError) {
        console.error("Fetch feilet:", fetchError);
        throw new Error(fetchError.message);
    }

    const { data: existing, error: existingError } = await supabase
        .from("registeredForEvents")
        .select("participantID")
        .eq("eventID", id)
        .eq("participantID", userID)
        .limit(1);

    if (existingError) throw new Error(existingError.message);



    // Hvis brukeren allerede er lagt til, avbryt prosessen
    if (existing.length > 0) {
        return;
    }

    // Først må lista med deltakere hentes inn
    // Så kan navnet legges inn, og deretter lista sendes tilbake
    // Hvis ikke så overskrives hele lista med det nyeste navnet
    const { data, error } = await supabase
        .from("registeredForEvents")
        .insert({participantID: userID, eventID: id})
        .eq("id", id)
    
    console.log(`${data} er lagt til i databasen!`)
    
    if (error)
    {
        throw new Error(error.message)
    }

    revalidatePath("/events")
}

