"use client";

export default function LogoutButton() {
    const handleLogout = async () => {
        await fetch("/api/auth/signout", {
            method: "POST",
        });

        // redirect to homepage or login page
        window.location.href = "/";
    };

    return (
        <button
            onClick={handleLogout}
            className="px-4 py-2 bg-red-500 text-white rounded"
        >
            Sign Out
        </button>
    );
}
