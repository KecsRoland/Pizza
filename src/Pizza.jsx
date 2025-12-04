import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import './App.css'

const API_BASE = 'https://pizza.sulla.hu/pizza'

export const Pizza = () => {
    const { id } = useParams()
    const [pizza, setPizza] = useState(null)
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(null)
    useEffect(() => {
        setLoading(true)
        setError(null)
        fetch(`${API_BASE}/${id}`)
            .then(res => {
                if (!res.ok) throw new Error(`HTTP ${res.status}`)
                return res.json()
            }
            ).then(data => {
                if (data.status === "ok" && data.data && data.data[id]) {
                    setPizza(data.data[id])
                } else if (data.data) {
                    const firstItem = Object.values(data.data)[0]
                    setPizza(firstItem)
                } else {
                    setPizza(data)
                }
            })
            .catch(err => setError(err.message))
            .finally(() => setLoading(false))
    }, [id])    

    if (loading) return <p>Betöltés...</p>
    if (error) return <p>Hiba: {error}</p>
    if (!pizza) return <p>Nincs pizza találat.</p>
    return (
        <div className="pizza-details">
            <h2>{pizza.name}</h2>
            <h2>ID: {pizza.id}</h2>
            <img className='pizza-image' src={pizza.image_url} alt={pizza.name} />
            <p>{pizza.description}</p>
            <Link to="/">Vissza</Link>
        </div>
    )
}