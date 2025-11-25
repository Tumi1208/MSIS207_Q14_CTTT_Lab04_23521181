import { useMemo, useState } from 'react'
import './App.css'
import MouseTracker from './lab4/MouseTracker'
import UncontrolledLogin from './lab4/UncontrolledLogin'
import PostFetcher from './lab4/PostFetcher'
import ControlledSignup from './lab4/ControlledSignup'
import BlogDash from './lab4/BlogDash'
import { ThemeConsumerDemo, ThemeProvider, useTheme } from './lab4/ThemeContext'
import { BasicRouterDemo } from './lab4/router'
import useLocalStorage from './lab4/hooks/useLocalStorage'

const sections = [
  { id: 'overview', label: 'Nội dung', title: 'Nội dung học tập' },
  { id: 'part1', label: 'Phần 1', title: 'Phần 1: useEffect', component: MouseTracker },
  { id: 'part2', label: 'Phần 2', title: 'Phần 2: useRef', component: UncontrolledLogin },
  { id: 'part3', label: 'Phần 3', title: 'Phần 3: Data Fetching', component: PostFetcher },
  { id: 'part4', label: 'Phần 4', title: 'Phần 4: Forms', component: ControlledSignup },
  { id: 'part5', label: 'Phần 5', title: 'Phần 5: Router v6', component: BasicRouterDemo },
  { id: 'part6', label: 'Phần 6', title: 'Phần 6: Context API' },
  { id: 'part7', label: 'Phần 7', title: 'Phần 7: Custom Hooks' },
  { id: 'part8', label: 'Phần 8', title: 'Phần 8: BlogDash', component: BlogDash },
]

function SectionNav({ active, onSelect }) {
  return (
    <nav className="lab4-nav">
      {sections.map((item) => (
        <button
          key={item.id}
          type="button"
          className={`nav-link ${active === item.id ? 'active' : ''}`}
          onClick={() => onSelect(item.id)}
        >
          {item.label}
        </button>
      ))}
    </nav>
  )
}

function Overview({ onSelect }) {
  const cards = useMemo(
    () =>
      sections
        .filter((s) => s.id !== 'overview')
        .map((s) => ({
          id: s.id,
          title: s.title,
          action: () => onSelect(s.id),
        })),
    [onSelect],
  )

  return (
    <div className="overview">
      <p className="hint">Chọn từng phần để xem bài tập tương ứng.</p>
      <div className="grid-cards">
        {cards.map((card) => (
          <button key={card.id} className="pill-card" type="button" onClick={card.action}>
            {card.title}
          </button>
        ))}
      </div>
    </div>
  )
}

function ContextDemo() {
  const { theme, toggleTheme } = useTheme()
  return (
    <div className="panel">
      <h3>Chuyển chủ đề</h3>
      <p>Minh họa Context API với ThemeContext.</p>
      <button type="button" onClick={toggleTheme}>
        Đổi chủ đề (hiện tại: {theme})
      </button>
      <ThemeConsumerDemo />
    </div>
  )
}

function HookCounter() {
  const [count, setCount] = useLocalStorage('lab4-hook-counter', 0)
  return (
    <div className="panel">
      <h3>Bộ đếm lưu bằng useLocalStorage</h3>
      <p>Giá trị lưu trong localStorage: {count}</p>
      <button type="button" onClick={() => setCount((c) => c + 1)}>
        Tăng
      </button>
    </div>
  )
}

function PartDisplay({ active, onSelect }) {
  const current = sections.find((s) => s.id === active) ?? sections[0]
  const Component = current.component
  const showTitle = current.id !== 'overview'

  return (
    <div className="part-display">
      {showTitle && <h2>{current.title}</h2>}
      {current.id === 'overview' && <Overview onSelect={onSelect} />}
      {current.id === 'part6' && <ContextDemo />}
      {current.id === 'part7' && <HookCounter />}
      {Component ? <Component /> : null}
    </div>
  )
}

function Lab4Shell() {
  const [active, setActive] = useState('overview')

  return (
    <section className="panel lab4">
      <header className="lab4-header">
        <div>
          <p className="eyebrow">Lab 4 – React nâng cao</p>
          <h2>Nội dung học tập</h2>
        </div>
      </header>
      <SectionNav active={active} onSelect={setActive} />
      <PartDisplay active={active} onSelect={setActive} />
    </section>
  )
}

function App() {
  return (
    <div className="app-shell">
      <header className="app-header">
        <h1>MSIS207 – Lab 4</h1>
        <p>Chia từng phần: hook, router, context, custom hook, BlogDash.</p>
      </header>

      <ThemeProvider>
        <Lab4Shell />
      </ThemeProvider>
    </div>
  )
}

export default App
