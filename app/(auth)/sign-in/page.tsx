import SignInForm from "@/components/SignInForm";

export default async function SignIn(){
    return (
        <div className="min-h-screen w-full">
            <div className="flex justify-center items-center py-20">
                <SignInForm />
            </div>
        </div>
    );
}