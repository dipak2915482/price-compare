import React from 'react'
import ProductCard from './ProductCard'

export default function ProductComparison({ products }){
  return (
    <section className="results">
      {products.map((p)=> <ProductCard key={p.id} product={p} />)}
    </section>
  )
}
