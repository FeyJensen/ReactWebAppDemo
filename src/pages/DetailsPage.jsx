import { Link, useLocation } from 'react-router-dom'
import './App.css'

function Details() {
  const photo = useLocation().state?.photo
  //useLocation (react router hook) to get the passed photo object with state data. 
  // The ?. is optional, it returns undefined instead of crashing.

  if (!photo) {
    return <div>Loading...</div>
  }

  return (
    <>
      <Link to="/home" style={{ marginTop: 0, color: 'white'}}>← Back to Gallery</Link>
      <div className="card" style={{ width: '90%', margin: '2rem auto' }}>
        <img src={photo.url} alt={photo.title} style={{ width: '100%', marginBottom: '1rem' }} />
        <h2>{photo.title}</h2>
      </div>
    </>
  )
}

export default Details