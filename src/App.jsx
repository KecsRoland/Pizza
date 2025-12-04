import './App.css'
import { useEffect, useState } from 'react' 

const API_BASE = 'https://pizza.sulla.hu/pizza'

export const App = () => {
  const [items, setItems] = useState([])
  const [selected, setSelected] = useState(null)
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

  const fetchById = (id) => {
    setLoading(true)
    setError(null)
    fetch(`${API_BASE}/${id}`)
      .then(res => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        return res.json()
      })
      .then(data => {
        if (data.status === "ok" && data.data && data.data[id]) {
          setSelected(data.data[id])
        } else if (data.data) {
          const firstItem = Object.values(data.data)[0]
          setSelected(firstItem)
        } else {
          setSelected(data)
        }
      })
      .catch(err => setError(err.message))
      .finally(() => setLoading(false))
  } 

  return (
    <>
      <h1 className='text-center'>Pizzák</h1>
      <div className="card">
        {loading && <div>Betöltés...</div>}
        {error && <div style={{ color: 'red' }}>{error}</div>}
        <ul>
          {items.map(item => (
            <li key={item.id}>
              <button onClick={() => fetchById(item.id)}>
                {item.name}
              </button>
            </li>
          ))}
        </ul>
        {selected && (
          <div className="card">
            <h3>Id: {selected.id}</h3>
            <h2>{selected.name}</h2>
            <img className='pizza-image' src={selected.image_url} alt={selected.name} />
            <p>{selected.description}</p>
            <button onClick={() => setSelected(null)}>Bezárás</button>
          </div>
        )}
      </div>
      
    </>
  )
}

export default App
