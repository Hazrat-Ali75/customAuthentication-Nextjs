import { createSession, verifyPassword } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function POST(request : Request){

    try {
        const body = await request.json();
        const {email, password} = body;

        if(!email || !password){
           return NextResponse.json({error : "Email and password required"}, {status : 400});
        }

        const user = await prisma.user.findUnique({
            where : {
                email : email
            }
        });

        if(!user){
            return NextResponse.json({error : "No user found with this email"}, {status : 404});
        }

        const isCorrectPassword = await verifyPassword(password, user.password);

        if(!isCorrectPassword){
            return NextResponse.json({error : "Invalid password"}, {status : 401});
        }

        const {token} = await createSession(user.id);

        const response = NextResponse.json({isCorrectPassword : true});

        response.cookies.set({
            name : process.env.SESSION_COOKIE_NAME ?? "sid",
            value : token,
            httpOnly : true,
            path : "/",
            sameSite: "strict",
            maxAge : 60 * 60 * 24 * 7,// 1 week
            secure: process.env.NODE_ENV === "production",
        });

        return response;
    } catch (error) {
        console.error("Error during sign-in:", error);
        return NextResponse.json({error : "Internal Server Error"}, {status : 500});
    }

}