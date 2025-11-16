import SignupForm from "@/components/SignUpForm";

export default async function SignUp(){
    return (
        <div className="min-h-screen w-full">
            <div className="flex justify-center items-center py-20">
                <SignupForm />
            </div>
        </div>
    );
}