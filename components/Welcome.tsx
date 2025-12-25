type WelcomeProps = {
  username: string
}

export default function Welcome({ username }: WelcomeProps) {
  return (
    <div className="flex flex-col items-center justify-center flex-1">
      <h1 className="text-3xl font-bold">
        Hi {username}
      </h1>
      <p className="text-zinc-400 mt-2">
        Welcome to Natlade
      </p>
    </div>
  )
}