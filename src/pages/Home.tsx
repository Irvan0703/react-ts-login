import { useDispatch } from 'react-redux'
import { logout } from '../app/features/auth/slice'
import type { AppDispatch } from '../app/store'
import { Button } from 'react-bootstrap'

const Home: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>()

  const handleLogout = () => {
    dispatch(logout())
  }

  return (
    <div className="p-4">
      <h3>Welcome</h3>
      <Button variant="danger" onClick={handleLogout}>
        Logout
      </Button>
    </div>
  )
}

export default Home
