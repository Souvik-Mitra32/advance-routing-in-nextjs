import { wait } from "@/utils/wait"

export default async function DashboardTestPage() {
  const data = await wait(2000, "Test Dashboard")
  return <div className="card main-dashboard">{data}</div>
}
