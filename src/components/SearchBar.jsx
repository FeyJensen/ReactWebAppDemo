function SearchBar({ value, onChange, placeholder = "Search..." }) {
  return (
    <input 
      type="text" 
      placeholder={placeholder}
      value={value} 
      onChange={(e) => onChange(e.target.value)} 
      style={{ 
        width: '30%',
        padding: '0.75rem',
        marginBottom: '1rem',
        fontSize: '1rem',
        borderRadius: '5px',
        border: 'none'
      }}
    />
  )
}

export default SearchBar