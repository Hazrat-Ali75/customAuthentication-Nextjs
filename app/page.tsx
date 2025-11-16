import LogoutButton from "@/components/LogOutButton";
import { getServerUser } from "@/lib/session";
import Link from "next/link";

export default async function Home() {

  const user = await getServerUser();

  if(user){
    return (
      <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
        <div className="bg-gray-200 w-2xl p-4 rounded h-[240px] flex items-center justify-center">
          <div className="space-y-1">
            <p>{user.id}</p>
            <h1 className="text-3xl font-bold ">
              Welcome, {user.name}!
            </h1>
            <p>{user.email}</p>
            <LogoutButton />
            <Link href="/private" className="text-black text-lg font-medium block hover:underline">
              Go to Private Page
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <div className="flex flex-col  justify-center items-center w-2xl gap-3">
        <div className="flex gap-3 items-center">
          <p className="text-lg font-medium">Please signup and continue browsing.....</p>
          <Link href="/sign-up" className="bg-gray-800 p-2 rounded text-white ">
            Signup
          </Link>
        </div>
        <div className="flex gap-3 items-center">
          <p className="text-lg font-medium">If you already registered please signin....</p>
          <Link href="/sign-in" className="bg-gray-800 p-2 rounded text-white ">
            Signin
          </Link>
        </div>
      </div>
    </div>
  );
}
