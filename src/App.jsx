import './App.css'
import { useEffect, useState } from 'react' 
import { BrowserRouter as Router, Routes, Route, NavLink} from 'react-router-dom'
import { Pizza } from './Pizza'


const API_BASE = 'https://pizza.sulla.hu/pizza'

export const App = () => {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    setLoading(true)
    fetch(API_BASE)
      .then(res => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        return res.json()
      })
      .then(data => {
        if (Array.isArray(data)) {
          setItems(data)
        } else if (data.data) {
          const itemsArray = Object.values(data.data)
          setItems(itemsArray)
        } else {
          setItems([])
        }
      })
      .catch(err => setError(err.message))
      .finally(() => setLoading(false))
  }, [])



  return (
    <Router>
      <Routes>
        <Route path="/pizza/:id" element={<Pizza />} />
        <Route path="/" element={
          <>
            <h1 className='text-center'>Pizzák</h1>
            <div className="card">
              {loading && <div>Betöltés...</div>}
              {error && <div style={{ color: 'red' }}>{error}</div>}
              <ul>
                {items.map(item => (
                  <li key={item.id}>
                    <NavLink to={`/pizza/${item.id}`}>
                      {item.name}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </div>
          </>
        } />
      </Routes>
    </Router>
  )
}

export default App
