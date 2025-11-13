import { wait } from "@/utils/wait"

export default async function CatchAllAnalyticsPage() {
  const data = await wait(1000, "Analytics")
  return <div className="card analytics">{data} - C A</div>
}
