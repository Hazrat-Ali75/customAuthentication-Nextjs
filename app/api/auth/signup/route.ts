import { hashPassword } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function POST(request : Request){
    try {
        const body = await request.json();

        const {email, password, name} = body;
        if(!email || !password){
            return NextResponse.json({error : "Email and password required"}, {status : 400})
        }
        
        const existingEmail = await prisma.user.findUnique({
            where : {
                email : email
            }
        });

        if(existingEmail){
            return NextResponse.json({error : "Email already exists"}, {status : 400});
        }

        const passwordHash = await hashPassword(password);

        const user = await prisma.user.create({
            data : {
                email,
                name,
                password : passwordHash
            },
            select :{
                id : true,
                email : true,
                name : true
            }
        });

        return NextResponse.json({user}, {status : 201});

    } catch (error) {
        console.error("Signup error:", error);
        return NextResponse.json({error : "Internal Server Error"}, {status : 500});
    }
}