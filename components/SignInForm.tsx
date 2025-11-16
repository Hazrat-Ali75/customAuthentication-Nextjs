"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function SignInForm() {
    const router = useRouter();
    const [form, setForm] = useState({
        email: "",
        password: "",
    });

    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        setLoading(true);
        setMessage("");

        try {
            const res = await fetch("/api/auth/signin", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                // credentials: "include",
                body: JSON.stringify(form),
            });

            const data = await res.json();

            if (!res.ok) throw new Error(data.error || "Sign in failed");
            setMessage("✔️ Signed in successfully!");
            router.push("/");
        } catch (err: unknown) {
            setMessage(err instanceof Error ? err.message : "An error occurred");
        } finally {
            setLoading(false);
        }
    }

    function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
        setForm({ ...form, [e.target.name]: e.target.value });
    }

    return (

            <form
                onSubmit={handleSubmit}
                className="w-full max-w-md bg-white rounded-xl shadow-lg p-8 space-y-5"
            >
                <h2 className="text-2xl font-semibold text-gray-800 text-center">
                    Sign In to Your Account
                </h2>

                <div className="space-y-1">
                    <label className="text-gray-700 text-sm">Email</label>
                    <input
                        name="email"
                        type="email"
                        placeholder="example@mail.com"
                        value={form.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>

                <div className="space-y-1">
                    <label className="text-gray-700 text-sm">Password</label>
                    <input
                        name="password"
                        type="password"
                        placeholder="••••••••"
                        value={form.password}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-blue-600 text-white py-2.5 rounded-lg hover:bg-blue-700 transition disabled:opacity-60"
                >
                    {loading ? "Signing in..." : "Sign In"}
                </button>

                {message && (
                    <p className="text-center text-sm text-red-600 font-medium">
                        {message}
                    </p>
                )}

                <p className="text-center text-sm text-gray-600">
                    Don&apos;t have an account?{" "}
                    <Link href="/sign-up" className="text-blue-600 hover:underline">
                        Sign up
                    </Link>
                </p>
            </form>
    );
}
