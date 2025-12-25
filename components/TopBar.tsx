type Resource = {
  label: string
  value: number
}

export default function TopBar() {
  const resources: Resource[] = [
    { label: "Gold", value: 1200 },
    { label: "Ore", value: 340 },
    { label: "Energy", value: 87 },
  ]

  return (
    <div className="flex gap-6 px-8 py-4 border-b border-zinc-800 bg-zinc-950">
      {resources.map((res) => (
        <div key={res.label} className="text-sm">
          <span className="text-zinc-400">{res.label}</span>
          <div className="font-bold">{res.value}</div>
        </div>
      ))}
    </div>
  )
}