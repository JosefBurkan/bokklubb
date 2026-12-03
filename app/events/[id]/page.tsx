import { cookies } from "next/headers";

import { createClient } from "@/supabase/server";

import registerForEvent from "@/app/api/registerForEvent";

import Link from "next/link";

type EventsPageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function Events({
  params,
}: EventsPageProps) {
  const cookieStore = await cookies();

  const supabase = createClient(cookieStore);

  const { data: { user } } = await supabase.auth.getUser();   

  if (user)
  {

    // Read the category from the URL.
    //
    // Example:
    // /events
    // /events?category=Discussion
    const { id } = await params;

    const { data: event } = await supabase
      .from("events") 
      .select("*")
      .eq("id", id)
      .single();


    // Start building the Supabase query.
    const { data: registeredUsers, error } = await supabase
      .from("registeredForEvents")
      .select("*, profiles(*)")
      .eq("eventID", id);


    if (error) {
      console.error(
        "Error fetching events:",
        error
      );
    }

    return (
      <div className="relative overflow-hidden">
        <div className="stars" aria-hidden="true" />
        <div className="stars stars-slow" aria-hidden="true" />

        {/* Events */}
        <div className="w-100 mx-auto p-10">
          <form
              key={event.id}
              action={registerForEvent}
              className="ml-10 w-full rounded bg-white rounded-lg shadow-sm p-5"
            >
              {/* Tittel og kategori*/}
              <div className="flex">
                <h1 className="text-2xl">{event.title.trim()}</h1>
                
                <div className="font-bold bg-[#F6DCE8] text-center text-[#85597A] rounded-xl mt-1 px-2 ml-auto">
                {event.category}
                </div>
              </div>


              {event.title?.trim() && event.description && event.title !== event.description && (
                <p>{event.description}</p>
              )}

              {/* Store the event ID so the
                server action knows which event
                the user is registering for */}
              <input
                type="hidden"
                name="eventId"
                value={event.id}
              />

              <br />

              {/* Participants */}
              Deltakere:
              <br />

            {registeredUsers?.map((user) => (
              <div
                key={user.id}
                className="pb-1">
                  {user.profiles.display_name}
                </div>
              ))}
                
              <br />

              <input
                type="hidden"
                name="eventId"
                value={event.id}
              />

              {/* Registration */}

              <button
                type="submit"
                className="mx-auto text-center block rounded bg-[#5C3C54] px-3 text-[#FCF3E5] transition-colors
                hover:bg-[#331F2E]"
              >
                + Meld deg på her!
              </button>
            </form>
        </div>

        <div className="text-center">
          <Link href="/"> Gå tilbake</Link>
        </div>

      </div>
    
    );
  }
  else if (!user)
  {
      return (
          <p className="mx-auto mt-30 p-10 bg-white rounded-2xl">
              Du må være logget inn for å melde deg på eventer
          </p>  
      );
  }
}
