import { Suspense } from "react"

type Params = {
  params: Promise<{ teamId: string }>
}

export default function TeamIdPage({ params }: Params) {
  return (
    <h1>
      Team -{" "}
      <Suspense fallback="Loading...">
        <TeamDetails params={params} />
      </Suspense>
    </h1>
  )
}

async function TeamDetails({ params }: Params) {
  const { teamId } = await params

  return <span>{teamId}</span>
}
