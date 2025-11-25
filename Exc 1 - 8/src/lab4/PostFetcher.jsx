import { useEffect, useState } from 'react'

const API_URL = 'https://jsonplaceholder.typicode.com/posts/1'

export default function PostFetcher() {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let isMounted = true

    const fetchPost = async () => {
      setLoading(true)
      try {
        const response = await fetch(API_URL)
        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`)
        }
        const json = await response.json()
        if (isMounted) {
          setData(json)
          setError(null)
        }
      } catch (err) {
        if (isMounted) {
          setError(err)
          setData(null)
        }
      } finally {
        if (isMounted) setLoading(false)
      }
    }

    fetchPost()

    return () => {
      isMounted = false
    }
  }, [])

  return (
    <div className="panel">
      <h2>Tải bài viết</h2>
      <p>Nguồn dữ liệu: {API_URL}</p>

      {loading && <div className="pill">Đang tải...</div>}
      {error && <div className="pill error">Lỗi: {error.message}</div>}
      {data && !loading && !error && (
        <article className="card">
          <h3>{data.title}</h3>
          <p>{data.body}</p>
        </article>
      )}
    </div>
  )
}
