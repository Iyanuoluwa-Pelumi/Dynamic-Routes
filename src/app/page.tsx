import Link from 'next/link'

interface Post {
  userId: number
  id: number
  title: string
  body: string
}

export const dynamic = 'force-dynamic'

export default async function HomePage() {
  const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL
  const res = await fetch(`${baseUrl}/posts`)
  const posts: Post[] = await res.json()

  return (
    <section className='mt-20'>
      <h1 className="text-4xl font-bold mb-8 text-center">Latest Posts</h1>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {posts.slice(0, 100).map((post) => (
          <div
            key={post.id}
            className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow duration-300"
          >
            <Link href={`/posts/${post.id}`}>
              <h2 className="text-xl font-semibold text-blue-600 hover:underline mb-2">
                {post.title}
              </h2>
            </Link>
            <p className="text-gray-600 text-sm leading-relaxed mb-4">
              {post.body.substring(0, 100)}...
            </p>
            <Link
              href={`/posts/${post.id}`}
              className="text-sm font-medium text-blue-500 hover:underline"
            >
              Read More →
            </Link>
          </div>
        ))}
      </div>
    </section>
  )
}
