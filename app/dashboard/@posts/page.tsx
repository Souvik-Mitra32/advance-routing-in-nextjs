import { wait } from "@/utils/wait"

export default async function PostsPage() {
  const data = await wait(1000, "Posts")
  return <div className="card posts">{data}</div>
}
