import React, { useState } from 'react'

export default function SearchBar({ onSearch }){
  const [q, setQ] = useState('iphone')
  const submit = (e) => {
    e.preventDefault()
    if(!q.trim()) return
    onSearch(q.trim())
  }
  return (
    <form onSubmit={submit} className="search-form">
      <input className="search-input" value={q} onChange={e=>setQ(e.target.value)} placeholder="Search product (e.g., iPhone 15)" />
      <button className="search-btn" type="submit">Search</button>
    </form>
  )
}
