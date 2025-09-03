import React from 'react'

export default function ProductCard({ product }){
  return (
    <div className="card">
      <img src={product.thumbnail || product.image || 'https://via.placeholder.com/300'} alt={product.title} className="thumb" />
      <div className="meta">
        <div className="source">{product.source}</div>
        <h3 className="title">{product.title}</h3>
        <div className="price">₹{product.price?.toLocaleString('en-IN') || 'N/A'}</div>
        <div className="rating">Rating: {product.rating || 'N/A'} | {product.reviews?.toLocaleString() || 0} reviews</div>
        <a className="buy" href={product.url||'#'} target="_blank" rel="noreferrer">View</a>
      </div>
    </div>
  )
}
