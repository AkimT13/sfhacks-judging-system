import { supabaseClient } from "../utils/supabase/client";

export default async function EventIsLive() {

    const isLive = await fetchData();
    return (
        <div>
            {isLive ? <div>Event is live!</div> : <div>Event is not live.</div>}
        </div>
    )
}

const fetchData = async() => {
    const { data, error } = await supabaseClient
    .from("events")
    .select()

  return data![0].is_event_live;
}

// create the signup and sign in routes and components
// don't know if it should be OTP or password based prob OTP 