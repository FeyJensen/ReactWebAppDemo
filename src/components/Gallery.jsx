import { Link } from 'react-router-dom'
import { useState, useEffect } from 'react'
import './Gallery.css'
import SearchBar from '../components/SearchBar'

function Gallery() {
  const [photos, setPhotos] = useState([])
  const [searchTerm, setSearchTerm] = useState('')

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/albums/1/photos') // GET requests photos from album 1 for demo
      .then((response) => response.json()) // parse response from HTTP reponse to JSON. a JSON array of photo objects.
      .then((json) => {
        const photosWithWorkingImages = json.map((photo) => ({ //creates new array with working image URLs
          ...photo, // spread operator to object and make edits 
          thumbnailUrl: `https://picsum.photos/id/${photo.id}/150/150`, //changes url to a working picsum photos URL
          url: `https://picsum.photos/id/${photo.id}/600/600` //changes url to a working picsum photos URL
        }))
        setPhotos(photosWithWorkingImages) // updates state with new array of photos
      })
      .catch(error => console.error('Error fetching photos:', error)) 
  }, [])

  const filteredPhotos = photos.filter(photo => 
    photo.title.toLowerCase().includes(searchTerm.toLowerCase()) // filter photos by search term and return new array
  ) 


  return (
    <>
      <h2 style={{ color: 'white'}}>Photo Gallery</h2>
      <SearchBar value={searchTerm} onChange={setSearchTerm} placeholder="Search photos..." />
      {filteredPhotos.length > 0 && ( // only show gallery if there are photos after filtering
        <div className="card" style={{ width: '90vw', padding: '0' }}>
          <div className="gallery-grid" > 
            {filteredPhotos.map((photo) => ( // map returns a new array of JSX elements for each photo. 
              <Link to={`/details/${photo.id}`} state={{ photo }} key={photo.id} style={{ textDecoration: 'none', color: 'white' }}>
                <div style={{ overflow: 'hidden', cursor: 'pointer' }}>
                  <img src={photo.thumbnailUrl} alt={photo.title} style={{ width: '100%', height: 'auto' }}/>
                  <p style={{ margin: '0.5rem 0', fontSize: '0.85rem', color: 'white' }}>{photo.title}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </>
  )
}

export default Gallery
