import { cookies } from "next/headers";
import { getSessionByToken } from "./auth";


export async function getServerUser(){
    const cookieStore = await cookies();
    const token = cookieStore.get(process.env.SESSION_COOKIE_NAME ?? "sid")?.value;
    if(!token){
        return null;
    }

    const session = await getSessionByToken(token);
    if(!session){
        return null;
    }
    return session.user;
}