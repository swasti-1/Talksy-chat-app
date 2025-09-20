import { CheckIcon } from "lucide-react"
import Link from "next/link"
import CheckoutButton from "./CheckoutButton"

const tiers = [
  {
    name: "Starter",
    priceId: null, // no Stripe checkout, free plan
    priceMonthly: null,
    description: "Get Chatting right away with anyone , anywhere!",
    features: [
      "20 Message Chat Limit in Chats",
      "2 participant limit in chat",
      "Supports 2 languages",
      "48-hour support response time",
    ],
  },
  {
    name: "Pro",
    priceId: "price_12345", // 🔹 Replace with your Stripe Price ID
    priceMonthly: "$1",
    description: "Unlock the full potential with Pro!",
    features: [
      "Unlimited Messages in Chats",
      "Unlimited Participants in chats",
      "Unlimited Chat Rooms",
      "Supports up to 10 languages",
      "1-hour dedicated support response time",
      "Early access to new features",
    ],
  },
]

function PricingCards({ redirect }: { redirect: boolean }) {
  return (
    <div className="mx-auto grid max-w-md grid-cols-1 gap-8 lg:max-w-4xl lg:grid-cols-2">
      {tiers.map((tier) => (
        <div
          key={tier.name}
          className="flex flex-col justify-between rounded-3xl bg-white p-8 shadow-xl
          ring-1 ring-gray-900/10 sm:p-10 hover:bg-gray-100 hover:scale-101 transform transition duration-300"
        >
          <div>
            <h3
              id={tier.name}
              className="text-base font-semibold leading-7 text-indigo-600"
            >
              {tier.name}
            </h3>
            <div className="mt-4 flex items-baseline gap-x-2">
              {tier.priceMonthly ? (
                <>
                  <span className="text-5xl font-bold tracking-tight text-gray-900">
                    {tier.priceMonthly}
                  </span>
                  <span className="text-base font-semibold leading-7 text-gray-600">
                    /month
                  </span>
                </>
              ) : (
                <span className="text-5xl font-bold tracking-tight text-gray-900">
                  Free
                </span>
              )}
            </div>
            <p className="mt-6 text-base leading-7 text-gray-600">
              {tier.description}
            </p>
            <ul
              role="list"
              className="mt-10 space-y-4 text-sm leading-6 text-gray-600"
            >
              {tier.features.map((feature) => (
                <li key={feature} className="flex gap-x-3">
                  <CheckIcon
                    className="h-6 w-5 flex-none text-indigo-600"
                    aria-hidden="true"
                  />
                  {feature}
                </li>
              ))}
            </ul>
          </div>

          {/* CTA button */}
          {redirect ? (
            <Link
              href="/register"
              className="mt-8 block rounded-md bg-indigo-600 px-3.5 py-2 text-center
              text-sm font-semibold leading-6 text-white shadow-sm hover:bg-indigo-500 
              focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600
              cursor-pointer"
            >
              Get Started Today
            </Link>
          ) : tier.priceId ? (
            <CheckoutButton priceId={tier.priceId} />
          ) : (
            <Link
              href="/register"
              className="mt-8 block rounded-md bg-indigo-600 px-3.5 py-2 text-center
              text-sm font-semibold leading-6 text-white shadow-sm hover:bg-indigo-500 
              focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600
              cursor-pointer"
            >
              Get Started Free
            </Link>
          )}
        </div>
      ))}
    </div>
  )
}

export default PricingCards
