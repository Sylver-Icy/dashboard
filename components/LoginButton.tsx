"use client"

import { signIn } from "next-auth/react"

export default function LoginButton() {
  return (
    <button
      onClick={() =>
        signIn("discord", {
          callbackUrl: "/",
        })
      }
      className="bg-indigo-600 px-6 py-3 rounded-lg font-medium hover:bg-indigo-500 transition"
    >
      Login with Discord
    </button>
  )
}