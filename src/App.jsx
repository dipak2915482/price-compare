import React, { useState } from 'react'
import SearchBar from './components/SearchBar'
import ProductComparison from './components/ProductComparison'
import LoadingSpinner from './components/LoadingSpinner'
import { searchRapid, searchMock } from './services/rapidApi'

export default function App(){
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [useRapid, setUseRapid] = useState(false) // toggle to use RapidAPI when keys are set

  const handleSearch = async (query) => {
    setLoading(true); setError(''); setProducts([])
    try {
      let results = []
      if(useRapid){
        results = await searchRapid(query)
      } else {
        // mock + free Dummy fallback
        results = await searchMock(query)
      }
      setProducts(results)
    } catch(err){
      console.error(err)
      setError('Failed to fetch results. See console for details.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>Price Compare</h1>
        <p>Search products and compare prices across sources (RapidAPI-ready)</p>
      </header>

      <div className="controls">
        <label style={{color:'white'}}><input type="checkbox" checked={useRapid} onChange={(e)=>setUseRapid(e.target.checked)} /> Use RapidAPI</label>
      </div>

      <SearchBar onSearch={handleSearch} />

      {loading && <LoadingSpinner />}
      {error && <div className="error">{error}</div>}
      {!loading && products.length===0 && !error && <div className="welcome">Search for a product to begin.</div>}

      {!loading && products.length>0 && <ProductComparison products={products} />}
    </div>
  )
}
