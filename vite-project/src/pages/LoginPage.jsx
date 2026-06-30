import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const LoginPage = () => {
  const { loginWithGoogle } = useAuth()
  const navigate = useNavigate()
  const handleGoogleLogin = async () => {
    try {
      await loginWithGoogle()
      navigate('/')  // muvaffaqiyatli kirgach bosh sahifaga
    } catch (error) {
      console.error('Google bilan kirishda xatolik:', error.message)
    }
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center', gap: '24px', background: '#f5f5f5' }}>
      <h1>Tizimga kirish</h1>
      <button onClick={handleGoogleLogin}
        style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '12px 24px',
          fontSize: '16px', cursor: 'pointer', border: '1px solid #ddd',
          borderRadius: '8px', background: '#fff' }}>
        <img src="https://www.svgrepo.com/show/475656/google-color.svg"
          alt="google" width={22} height={22} />
        Google bilan kirish
      </button>
    </div>
  )
}

export default LoginPage