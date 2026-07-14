import { useState } from 'react'
import './App.css'

const initialForm = {
  name: '',
  phone: '',
  wechat: '',
  passengers: '1',
  destination: '',
  pickupTime: '',
  note: '',
}

function FieldIcon({ children }) {
  return (
    <span className="field-icon" aria-hidden="true">
      {children}
    </span>
  )
}

function App() {
  const [form, setForm] = useState(initialForm)
  const [submitted, setSubmitted] = useState(false)

  const updateField = (event) => {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
    setSubmitted(false)
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    setSubmitted(true)
  }

  return (
    <main className="page-shell">
      <div className="glow glow-one" />
      <div className="glow glow-two" />

      <section className="form-card">
        <header className="form-header">
          <div className="brand-mark">
            <svg viewBox="0 0 24 24">
              <path d="M4 15.5 7.2 9h9.6l3.2 6.5M7 15.5h10M8.3 9l1.4-3h4.6l1.4 3M7 18h.01M17 18h.01" />
            </svg>
          </div>
          <div>
            <p className="eyebrow">专属出行服务</p>
            <h1>接送预约</h1>
            <p className="subtitle">填写以下信息，我们将尽快为您安排舒适行程</p>
          </div>
        </header>

        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <label className="form-field">
              <span className="label-text">姓名 <b>*</b></span>
              <span className="input-wrap">
                <FieldIcon>
                  <svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="3.5" /><path d="M5 20c.7-4 3-6 7-6s6.3 2 7 6" /></svg>
                </FieldIcon>
                <input name="name" value={form.name} onChange={updateField} placeholder="请输入您的姓名" required />
              </span>
            </label>

            <label className="form-field">
              <span className="label-text">手机号 <b>*</b></span>
              <span className="input-wrap">
                <FieldIcon>
                  <svg viewBox="0 0 24 24"><path d="M7.5 3h3l1.2 4-2 1.5a15 15 0 0 0 5.8 5.8l1.5-2 4 1.2v3c0 2-1.5 3.5-3.5 3.5C10 20 4 14 4 6.5 4 4.5 5.5 3 7.5 3Z" /></svg>
                </FieldIcon>
                <input type="tel" name="phone" value={form.phone} onChange={updateField} placeholder="请输入您的手机号" pattern="1[3-9]\d{9}" required />
              </span>
            </label>

            <label className="form-field">
              <span className="label-text">微信号</span>
              <span className="input-wrap">
                <FieldIcon>
                  <svg viewBox="0 0 24 24"><path d="M14.5 11.5c0-3.3-3-6-6.7-6S1 8.2 1 11.5s3 6 6.8 6c.7 0 1.4-.1 2-.3l2.5 1.3-.7-2c1.8-1 2.9-2.9 2.9-5Z" /><path d="M12.5 15c0 2.6 2.4 4.7 5.3 4.7.6 0 1.1-.1 1.6-.2l2 1-.5-1.6c1.3-.8 2.1-2.2 2.1-3.9 0-2.6-2.4-4.7-5.3-4.7-1.3 0-2.5.4-3.4 1.1" /></svg>
                </FieldIcon>
                <input name="wechat" value={form.wechat} onChange={updateField} placeholder="方便我们与您联系" />
              </span>
            </label>

            <label className="form-field">
              <span className="label-text">乘车人数 <b>*</b></span>
              <span className="input-wrap">
                <FieldIcon>
                  <svg viewBox="0 0 24 24"><circle cx="9" cy="8" r="3" /><path d="M3 19c.5-3.7 2.5-5.5 6-5.5s5.5 1.8 6 5.5M16 6.5a3 3 0 0 1 0 5.8M17 14c2.4.5 3.7 2.1 4 5" /></svg>
                </FieldIcon>
                <select name="passengers" value={form.passengers} onChange={updateField} required>
                  {[1, 2, 3, 4, 5, 6, 7, 8].map((number) => <option key={number} value={number}>{number} 人</option>)}
                </select>
              </span>
            </label>

            <label className="form-field full-width">
              <span className="label-text">下车地点 <b>*</b></span>
              <span className="input-wrap">
                <FieldIcon>
                  <svg viewBox="0 0 24 24"><path d="M20 10c0 5.5-8 11-8 11S4 15.5 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></svg>
                </FieldIcon>
                <input name="destination" value={form.destination} onChange={updateField} placeholder="请输入详细地址，例如：滨江区江南大道 888 号" required />
              </span>
            </label>

            <label className="form-field full-width">
              <span className="label-text">接送时间 <b>*</b></span>
              <span className="input-wrap">
                <FieldIcon>
                  <svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M8 3v4M16 3v4M3 10h18M12 14v3l2 1" /></svg>
                </FieldIcon>
                <input type="datetime-local" name="pickupTime" value={form.pickupTime} onChange={updateField} required />
              </span>
            </label>

            <label className="form-field full-width">
              <span className="label-text">备注</span>
              <span className="input-wrap textarea-wrap">
                <FieldIcon>
                  <svg viewBox="0 0 24 24"><path d="M4 4h16v13H8l-4 4V4Z" /><path d="M8 9h8M8 13h5" /></svg>
                </FieldIcon>
                <textarea name="note" value={form.note} onChange={updateField} placeholder="如有行李、儿童座椅或其他需求，请在此说明" maxLength="200" />
                <span className="count">{form.note.length}/200</span>
              </span>
            </label>
          </div>

          {submitted && <div className="success-message" role="status">信息已提交，我们会尽快与您联系！</div>}

          <button className="submit-button" type="submit">
            确认提交
            <svg viewBox="0 0 24 24"><path d="m9 18 6-6-6-6" /></svg>
          </button>
          <p className="privacy-note">
            <svg viewBox="0 0 24 24"><rect x="5" y="10" width="14" height="11" rx="2" /><path d="M8 10V7a4 4 0 0 1 8 0v3" /></svg>
            您的信息仅用于本次接送服务，我们将严格保护您的隐私
          </p>
        </form>
      </section>
    </main>
  )
}

export default App
