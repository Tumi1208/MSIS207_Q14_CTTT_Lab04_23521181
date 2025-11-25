import { useEffect, useState } from 'react'

export default function useFetch(url, options) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!url) return undefined

    const controller = new AbortController()
    let isActive = true

    const fetchData = async () => {
      setLoading(true)
      try {
        const response = await fetch(url, {
          signal: controller.signal,
          ...(options || {}),
        })
        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`)
        }
        const json = await response.json()
        if (isActive) {
          setData(json)
          setError(null)
        }
      } catch (err) {
        if (controller.signal.aborted || !isActive) return
        setError(err)
        setData(null)
      } finally {
        if (isActive) {
          setLoading(false)
        }
      }
    }

    fetchData()

    return () => {
      isActive = false
      controller.abort()
    }
  }, [url])

  return { data, loading, error }
}
