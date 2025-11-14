import { Suspense } from "react"

export default function PostDetailsPage({
  params,
}: {
  params: Promise<{ postId: string }>
}) {
  return (
    <Suspense fallback={<h1>Post loading...</h1>}>
      <PostDetails params={params} />
    </Suspense>
  )
}

async function PostDetails({
  params,
}: {
  params: Promise<{ postId: string }>
}) {
  const { postId } = await params

  return <h1>Post - {postId}</h1>
}
