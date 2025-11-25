import { useState } from 'react'

export default function ControlledSignup() {
  const [formData, setFormData] = useState({ email: '', password: '' })
  const [submitted, setSubmitted] = useState(null)

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    console.log('Submitting form data', formData)
    setSubmitted(formData)
  }

  return (
    <div className="panel">
      <h2>Biểu mẫu Controlled</h2>
      <p>Mỗi lần gõ sẽ cập nhật state và là nguồn dữ liệu duy nhất.</p>
      <form className="stacked" onSubmit={handleSubmit}>
        <label htmlFor="email">Email</label>
        <input
          id="email"
          name="email"
          type="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="you@example.com"
          required
        />

        <label htmlFor="password">Mật khẩu</label>
        <input
          id="password"
          name="password"
          type="password"
          value={formData.password}
          onChange={handleChange}
          placeholder="••••••••"
          required
        />

        <button type="submit">Đăng ký</button>
      </form>

      {submitted && (
        <div className="pill success">
          Đã gửi {submitted.email} / {submitted.password}
        </div>
      )}
    </div>
  )
}
