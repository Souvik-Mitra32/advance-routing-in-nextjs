import { wait } from "@/utils/wait"

export default async function DashboardPage() {
  const data = await wait(2000, "Main Dashboard")
  return <div className="card main-dashboard">{data}</div>
}
