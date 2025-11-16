import { deleteSessionByToken } from "@/lib/auth";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export async function POST(request : Request){
    try {
        const cookieStore = await cookies();
        const token = cookieStore.get(process.env.SESSION_COOKIE_NAME ?? "sid")?.value;
        if(token){
            await deleteSessionByToken(token);
        }

        const res = NextResponse.json({ok : true});
        res.cookies.set({
            name : process.env.SESSION_COOKIE_NAME ?? "sid",
            value : "",
            httpOnly : true,
            path : "/",
            sameSite: "strict",
            maxAge : 0,
            secure: process.env.NODE_ENV === "production",
        });

        return res;
        
    } catch (error) {
        console.error("Sign-out error:", error);
        return NextResponse.json({error : "Internal Server Error"}, {status : 500});
    }
}