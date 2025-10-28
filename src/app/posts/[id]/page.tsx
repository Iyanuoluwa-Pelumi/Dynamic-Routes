// ✅ Import necessary tools
import Link from 'next/link'
import { notFound } from 'next/navigation'

// ✅ Define the structure (shape) of a single Post
interface Post {
  userId: number
  id: number
  title: string
  body: string
}

// ✅ Force server-side rendering (SSR) on every request
export const dynamic = 'force-dynamic'

export default async function PostPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params  // ✅ Await params since it's a Promise

  const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL

  if (!baseUrl) {
    throw new Error('Missing environment variable: NEXT_PUBLIC_API_BASE_URL')
  }

  const res = await fetch(`${baseUrl}/posts/${id}`, {
    cache: 'no-store',
  })

  if (!res.ok) {
    return notFound()
  }

  const post: Post = await res.json()

  return (
    <article className="bg-white p-8 rounded-lg shadow-md mt-20 max-w-3xl mx-auto h-screen">
      <h1 className="text-4xl font-bold text-blue-600 mb-4">{post.title}</h1>
      <p className="text-gray-700 text-lg leading-relaxed">{post.body}</p>
      <div className="mt-6">
        <Link
          href="/"
          className="inline-block bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
        >
          ← Back Home
        </Link>
      </div>
    </article>
  )
}

