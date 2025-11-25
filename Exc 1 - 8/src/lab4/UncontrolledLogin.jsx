import { useRef } from 'react'

export default function UncontrolledLogin() {
  const usernameRef = useRef(null)

  const handleSubmit = (event) => {
    event.preventDefault()
    const enteredName = usernameRef.current ? usernameRef.current.value : ''
    alert(`Xin chào, ${enteredName || 'bạn'}!`)
  }

  return (
    <div className="panel">
      <h2>Đăng nhập (Uncontrolled)</h2>
      <p>useRef bám trực tiếp vào input DOM, không qua state.</p>
      <form className="stacked" onSubmit={handleSubmit}>
        <label htmlFor="username">Tên người dùng</label>
        <input
          id="username"
          name="username"
          type="text"
          ref={usernameRef}
          placeholder="Nhập tên"
        />
        <button type="submit">Hiển thị giá trị</button>
      </form>
    </div>
  )
}
