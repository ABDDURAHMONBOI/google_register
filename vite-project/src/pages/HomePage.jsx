import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const HomePage = () => {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = async () => {
    await logout()
    navigate('/login')
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center', gap: '16px' }}>
      <h1>Xush kelibsiz! 🎉</h1>

      {user?.photoURL && (
        <img src={user.photoURL} alt="avatar" width={80} height={80}
          style={{ borderRadius: '50%' }} />
      )}

      <p>Ism: {user?.displayName}</p>
      <p>Email: {user?.email}</p>

      <button onClick={handleLogout}
        style={{ padding: '10px 20px', cursor: 'pointer', border: 'none',
          borderRadius: '8px', background: '#e53935', color: '#fff', fontSize: '15px' }}>
        Chiqish
      </button>
    </div>
  )
}

export default HomePage