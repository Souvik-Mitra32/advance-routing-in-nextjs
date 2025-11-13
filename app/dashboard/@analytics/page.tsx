import { wait } from "@/utils/wait"

export default async function AnalyticsPage() {
  const data = await wait(1000, "Analytics")
  // throw new Error("Error")
  return <div className="card analytics">{data}</div>
}
