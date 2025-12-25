import LoginButton from "@/components/LoginButton"

export default function LoginPage() {
  return (
    <main className="min-h-screen bg-black text-white flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <h1 className="text-3xl font-bold">
          Welcome to Natlade
        </h1>

        <p className="text-zinc-400">
          Login to continue
        </p>

        <LoginButton />
      </div>
    </main>
  )
}