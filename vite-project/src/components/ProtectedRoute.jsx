import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth()

  if (loading) return <p style={{ textAlign: 'center', marginTop: '40vh' }}>Yuklanmoqda...</p>

  if (!user) return <Navigate to="/login" replace />  // kirmagan bo'lsa login'ga

  return children 
}

export default ProtectedRoute