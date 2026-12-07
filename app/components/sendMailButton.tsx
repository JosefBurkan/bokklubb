"use client"

import submitEmail from "@/app/api/emailRegistration/submitEmail";

export default function sendMailButton() {

    return (
        <form action={submitEmail}>
            <div>
                <label htmlFor="email" className="sr-only">Epost</label>
                <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder="Din e-postadresse"
                    className="bg-white w-[300px] h-[45px] rounded-lg text-black px-3 border border-black
                    focus:border-[#85597A] focus:outline-none focus:ring-2 focus:ring-[#CC9EC0]"
                />

                <button
                    type="submit"
                    className="rounded-lg bg-[#FFB6C1] ml-3 px-5 py-2 transition-colors
                               hover:bg-[#FFB6C1] focus:outline-none focus:ring-2 focus:ring-[#CC9EC0]
                               text-[#331F2E] font-bold"
                >
                    Meld meg på
                </button>
            </div>
                
        </form>
    )
}