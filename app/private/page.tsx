import { getServerUser } from "@/lib/session";
import { redirect } from "next/navigation";

export default async function PrivatePage(){
    const user = await getServerUser();
    if(!user){
        redirect('/sign-in');
    }

    return (
        <div className="min-h-screen w-full">
            <div className="flex justify-center items-center py-20">
                <h1 className="text-xl font-medium">Welcome, back  you are authenticated</h1>
            </div>
        </div>
    );
}