import { useEffect, useMemo, useRef } from 'react'
import {
  Link,
  Outlet,
  RouterProvider,
  createBrowserRouter,
  useNavigate,
  useParams,
} from 'react-router-dom'
import ProtectedRoute from './ProtectedRoute'
import { AuthProvider, useAuth } from './AuthContext'
import useFetch from './hooks/useFetch'
import useLocalStorage from './hooks/useLocalStorage'

const POSTS_URL = 'https://jsonplaceholder.typicode.com/posts'
const VI_POSTS = [
  {
    title: 'Giới thiệu về React Router',
    body: 'Cấu hình router, nested routes và tham số động trong ứng dụng React.',
  },
  {
    title: 'Quản lý side effect với useEffect',
    body: 'Sử dụng cleanup và dependency array để đồng bộ với hệ thống bên ngoài.',
  },
  {
    title: 'Tối ưu form với controlled vs uncontrolled',
    body: 'Khi nào nên dùng state, khi nào nên bám ref để đọc giá trị nhanh.',
  },
  {
    title: 'So sánh fetch và axios',
    body: 'Cách xử lý lỗi HTTP, parse JSON và hủy request đúng chuẩn.',
  },
  {
    title: 'Tạo custom hook dùng lại logic',
    body: 'Chia sẻ logic mà không chia sẻ state giữa các component.',
  },
  {
    title: 'Hiểu về Context API',
    body: 'Giảm prop drilling, cân nhắc hiệu năng khi truyền trạng thái toàn cục.',
  },
  {
    title: 'Protected Route đơn giản',
    body: 'Chặn truy cập khi chưa đăng nhập, chuyển hướng về trang đăng nhập.',
  },
  {
    title: 'Lưu trạng thái với localStorage',
    body: 'Giữ dữ liệu bền vững qua lần refresh trình duyệt.',
  },
  {
    title: 'Thực hành fetch bài viết',
    body: 'Hiển thị danh sách, trạng thái tải và lỗi thân thiện.',
  },
  {
    title: 'Tổng kết dự án BlogDash',
    body: 'Kết hợp router, context, protected route và custom hook.',
  },
]

function LoginPage() {
  const { isAuthenticated, login } = useAuth()
  const navigate = useNavigate()
  const usernameRef = useRef(null)
  const [rememberedName, setRememberedName] = useLocalStorage(
    'lab4-last-user',
    '',
  )

  useEffect(() => {
    usernameRef.current?.focus()
  }, [])

  const handleSubmit = (event) => {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const username = formData.get('username') || 'guest'
    setRememberedName(username)
    login(username)
    navigate('/dashboard')
  }

  return (
    <div className="panel">
      <h2>Đăng nhập BlogDash</h2>
      <p>Đăng nhập giả lập, bảo vệ bằng ProtectedRoute.</p>
      <form className="stacked" onSubmit={handleSubmit}>
        <label htmlFor="username">Tên đăng nhập</label>
        <input
          id="username"
          name="username"
          type="text"
          ref={usernameRef}
          defaultValue={rememberedName}
          placeholder="khách"
        />
        <button type="submit">
          {isAuthenticated ? 'Vào bảng điều khiển' : 'Đăng nhập'}
        </button>
      </form>
    </div>
  )
}

function DashboardLayout() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <div className="panel">
      <header className="dashboard-header">
        <div>
          <h2>Bảng điều khiển</h2>
          <p>Đăng nhập bởi {user || 'khách'}</p>
        </div>
        <div className="dashboard-actions">
          <Link to="/dashboard">Bài viết</Link>
          <button type="button" onClick={handleLogout}>
            Đăng xuất
          </button>
        </div>
      </header>
      <Outlet />
    </div>
  )
}

function PostList() {
  const { data, loading, error } = useFetch(POSTS_URL)
  const posts = useMemo(() => (Array.isArray(data) ? data.slice(0, 10) : []), [data])

  if (loading) return <div className="pill">Đang tải danh sách...</div>
  if (error) return <div className="pill error">Lỗi: {error.message}</div>

  return (
    <div className="post-grid">
      {posts.map((post, idx) => {
        const vi = VI_POSTS[idx] || VI_POSTS[0]
        return (
          <article key={post.id} className="card">
            <h3>{vi.title}</h3>
            <p>{vi.body}</p>
            <Link className="btn-link" to={`/dashboard/post/${post.id}`}>
              Xem chi tiết
            </Link>
          </article>
        )
      })}
    </div>
  )
}

function PostDetail() {
  const { postId } = useParams()
  const { data, loading, error } = useFetch(`${POSTS_URL}/${postId}`)

  if (loading) return <div className="pill">Đang tải bài viết...</div>
  if (error) return <div className="pill error">Lỗi: {error.message}</div>
  if (!data) return null

  return (
    <article className="card">
      <h3>{VI_POSTS[(Number(postId) - 1) % VI_POSTS.length]?.title || data.title}</h3>
      <p>{VI_POSTS[(Number(postId) - 1) % VI_POSTS.length]?.body || data.body}</p>
      <Link className="btn-link" to="/dashboard">
        Quay lại danh sách
      </Link>
    </article>
  )
}

const blogRouter = createBrowserRouter([
  { path: '/', element: <LoginPage /> },
  {
    element: <ProtectedRoute />,
    children: [
      {
        path: '/dashboard',
        element: <DashboardLayout />,
        children: [
          { index: true, element: <PostList /> },
          { path: 'post/:postId', element: <PostDetail /> },
        ],
      },
    ],
  },
])

export default function BlogDash() {
  return (
    <AuthProvider>
      <RouterProvider router={blogRouter} />
    </AuthProvider>
  )
}
