"use client"

import { useSession } from "next-auth/react"
import { useState } from "react";

function CheckoutButton({ priceId }: { priceId: string }) {
  const { data: session } = useSession();
  const [loading, setLoading] = useState(false);

  const createCheckOutSession = async () => {
    if (!session) return;

    setLoading(true);

    try {
      // Call your Next.js API route to create a Stripe Checkout session
      const res = await fetch("/api/create-checkout-session", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          userId: session.user.id,
          email: session.user.email,
          priceId, // 🔹 use the prop instead of hardcoding
        }),
      });

      const data = await res.json();

      if (data.url) {
        // Redirect to Stripe checkout
        window.location.href = data.url;
      } else {
        alert("Something went wrong");
      }
    } catch (err) {
      console.error("Checkout Error:", err);
      alert("Error creating checkout session");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col space-y-2">
      <button
        onClick={createCheckOutSession}
        disabled={loading}
        className="mt-8 block rounded-md bg-indigo-600 px-3.5 py-2 text-center
          text-sm font-semibold leading-6 text-white shadow-sm hover:bg-indigo-500 
          focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600
          cursor-pointer disabled:opacity-80 disabled:bg-indigo-600/50 disabled:text-white
          disabled:cursor-default"
      >
        {loading ? "Redirecting..." : "Sign Up"}
      </button>
    </div>
  )
}

export default CheckoutButton;
