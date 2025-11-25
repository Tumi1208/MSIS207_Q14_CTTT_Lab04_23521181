import {
  Link,
  Outlet,
  RouterProvider,
  createMemoryRouter,
  useNavigate,
  useParams,
} from 'react-router-dom'

function Layout() {
  return (
    <div className="router-layout">
      <header className="router-nav">
        <Link className="router-btn" to="/">
          Trang chủ
        </Link>
        <Link className="router-btn" to="/about">
          Giới thiệu
        </Link>
        <Link className="router-btn" to="/users/123">
          Người dùng 123
        </Link>
      </header>
      <main className="router-outlet">
        <Outlet />
      </main>
    </div>
  )
}

function Home() {
  return (
    <div>
      <h2>Trang chủ</h2>
      <p>Demo điều hướng với các liên kết bên trên.</p>
      <Link to="/users/42">Tới hồ sơ người dùng 42</Link>
    </div>
  )
}

function About() {
  const navigate = useNavigate()

  return (
    <div>
      <h2>Giới thiệu</h2>
      <p>Điều hướng bằng Link và useNavigate.</p>
      <button type="button" onClick={() => navigate('/')}>
        Quay lại Trang chủ
      </button>
    </div>
  )
}

function UserProfile() {
  const { userId } = useParams()
  return (
    <div>
      <h2>Hồ sơ người dùng: {userId}</h2>
      <p>Đọc tham số đường dẫn bằng useParams.</p>
    </div>
  )
}

const router = createMemoryRouter(
  [
    {
      path: '/',
      element: <Layout />,
      children: [
        { index: true, element: <Home /> },
        { path: 'about', element: <About /> },
        { path: 'users/:userId', element: <UserProfile /> },
      ],
    },
  ],
  { initialEntries: ['/'] },
)

export function BasicRouterDemo() {
  return <RouterProvider router={router} />
}
