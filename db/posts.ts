import { notFound } from "next/navigation"

const POSTS = [
  {
    id: 1,
    title: "title 01",
    body: "body 01",
    userId: 1,
  },
  {
    id: 2,
    title: "title 02",
    body: "body 02",
    userId: 1,
  },
]

type Post = {
  id: number
  title: string
  body: string
  userId: number
}

type PostQuery = {
  query?: string
  userId?: number
}

type PostData = Omit<Post, "id">

export async function getPosts({ query, userId }: PostQuery = {}) {
  if (query && !userId)
    return POSTS.filter((post) => post.title.includes(query))
  if (!query && userId) {
    return POSTS.filter((post) => post.userId === userId)
  }
  if (query && userId)
    return POSTS.filter(
      (post) => post.title.includes(query) && post.userId === userId
    )
  return POSTS
}

export async function getPostByPostId(postId: string | number) {
  const post = POSTS.find((post) => post.id === Number(postId))
  if (post == null) return notFound()
  return post
}

export async function getPostByUserId({ userId }: { userId: string | number }) {
  const post = POSTS.find((post) => post.id === Number(userId))
  if (post == null) return notFound()
  return post
}

export async function createPost({ title, body, userId }: PostData) {
  if (!title || !body || !userId) return null
  POSTS.push({ title, body, userId, id: POSTS.length + 1 })
  return POSTS[POSTS.length - 1]
}

export async function deletePost(postId: string | number) {
  const post = await getPostByPostId(postId)
  console.log(postId)
  if (post == null) return notFound()
  POSTS.splice(
    POSTS.findIndex((post) => post.id === Number(postId)),
    1
  )
  return post
}
