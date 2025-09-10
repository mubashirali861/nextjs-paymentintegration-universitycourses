"use client";

import { Elements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import CheckOutPage from "../components/CheckOutPage";
import { useRouter } from "next/navigation";
import convertToSubcurrency from "@/lib/convertToSubcurrency";
import { useEffect, useState } from "react";

if (process.env.NEXT_PUBLIC_STRIPE_PUBLIC_KEY === undefined) {
  throw new Error("NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY is not defined");
}

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLIC_KEY);

export default function CheckOut() {
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  useEffect(() => {
    // Yahan apna token check karein (cookies/localStorage se)
    const token = localStorage.getItem("token");

    if (!token) {
      // Agar token nahi hai to signin page par bhej do
      router.push("/signin");
    } else {
      setLoading(false);
    }
  }, [router]);

  if (loading) {
    <p>Loading....</p>;
  }
  const amount = 9.99;
  return (
    <main className="">
      <main className="max-w-6xl mx-auto p-10 text-white text-center border m-10 rounded-md bg-gradient-to-tr from-blue-500 to-purple-500">
        <div className="mb-10">
          <h1 className="text-4xl font-extrabold mb-2">JEFF</h1>
          <h2 className="text-2xl">
            has requested
            <span className="font-bold">${amount}</span>
          </h2>
        </div>

        {/* Stripe Checkout Form */}
        <div className="bg-white rounded-lg shadow-lg p-6 max-w-md mx-auto text-black">
          <Elements
            stripe={stripePromise}
            options={{
              mode: "payment",
              amount: convertToSubcurrency(amount),
              currency: "usd",
            }}
          >
            <CheckOutPage amount={amount} />
          </Elements>
        </div>
      </main>
    </main>
  );
}
