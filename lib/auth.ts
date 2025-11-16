import { createHash, randomBytes, scrypt as scryptCallback } from "crypto";
import { promisify } from "util";
import { prisma } from "./prisma";

export interface User {
  id: string;
  email: string;
  name?: string | null;
  imageUrl?: string | null;
  password: string; // format: salt:derivedKey (hex)
  createdAt: Date;
  updatedAt: Date;
  sessions?: Session[];
}

export interface Session {
  id: string;
  userId: string;
  tokenHash: string; // sha256(token) hex
  expiresAt: Date;
  createdAt: Date;
  updatedAt: Date;
  user?: User;
}


const scrypt = promisify(scryptCallback);

const SESSION_TOKEN_BYTES = 48;
const SESSION_TTL_DAYS = 30;

export async function sha256Hex(token: string | Buffer): Promise<string> {
    return createHash("sha256").update(token).digest("hex");
}

export async function hashPassword(password: string): Promise<string> {
  const salt = randomBytes(16).toString("hex"); // 32 char hex
  const derived = (await scrypt(password, salt, 64)) as Buffer;
  return `${salt}:${derived.toString("hex")}`;
}


export async function verifyPassword(
    password: string,
    hashedPassword: string
 ): Promise<boolean> {

    const [salt, keyHex] = hashedPassword.split(":");

    if(!salt || !keyHex){
        return false;
    }
    
    const derived = (await scrypt(password, salt, 64)) as Buffer;
    return keyHex === derived.toString("hex");

}

export async function createSession(userId: string): Promise<{token: string, session : Session}> {

    const token = randomBytes(SESSION_TOKEN_BYTES).toString("hex");
    const tokenHash = await sha256Hex(token);
    const expiresAt = new Date(Date.now() + SESSION_TTL_DAYS * 24 * 60 * 60 * 1000);

    const session = await prisma.session.create({
        data :{
            userId,
            tokenHash : tokenHash,
            expiresAt
        }
    });

    return {token, session}
}

export async function deleteSessionByToken(token : string) : Promise<void>{
    const tokenHash = await sha256Hex(token);
    await prisma.session.deleteMany({
        where : {tokenHash}
    });
}

export async function getSessionByToken(token : string) : Promise<Session | null>{
    const tokenHash = await sha256Hex(token);

    const session = await prisma.session.findFirst({
        where : {
            tokenHash,
            expiresAt : {
                gt : new Date()
            }
        },
        include : {user : true}
    });

    return session;
}