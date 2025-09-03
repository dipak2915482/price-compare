import axios from 'axios'

const KEY = import.meta.env.VITE_RAPIDAPI_KEY
const HOST = import.meta.env.VITE_RAPIDAPI_HOST

export async function searchRapid(query){
  if(!KEY || !HOST) throw new Error('RapidAPI keys are not set. Copy .env.example -> .env and add keys.')

  const url = `https://${HOST}/search`  // keep as per provider docs
  const options = {
    method: 'GET',
    url,
    params: { query, country: "US", sort_by: "RELEVANCE", page: 1, language: "en_US" },
    headers: {
      'X-RapidAPI-Key': KEY,
      'X-RapidAPI-Host': HOST
    }
  }

  const res = await axios.request(options)

  //  products are inside res.data.data.products
  const items = (res.data?.data?.products || []).slice(0, 20)

  return items.map((p, idx)=> ({
    id: 'rap-'+(p.asin || idx),
    title: p.product_title || 'Unknown',
    price: p.product_price 
      ? Number((p.product_price || '').replace(/[^0-9.]/g,'')) 
      : 0,
    thumbnail: p.product_photo || '',
    image: p.product_photo || '',
    url: p.product_url || '#',
    source: 'Amazon',
    rating: p.product_star_rating ? Number(p.product_star_rating) : null,
    reviews: p.product_num_ratings ? Number(p.product_num_ratings) : null
  }))
}

export async function searchMock(query){
  try{
    const res = await fetch(`https://dummyjson.com/products/search?q=${encodeURIComponent(query)}&limit=6`)
    const data = await res.json()
    const dummy = (data.products||[]).map(p=>({ 
      id: 'd-'+p.id, title: p.title + (p.brand? ' · '+p.brand:''), price: Math.round(p.price), thumbnail: p.thumbnail, image: p.images?.[0]||p.thumbnail, url:`https://dummyjson.com/products/${p.id}`, source: 'DummyJSON', rating: p.rating, reviews: Math.floor(Math.random()*2000)
    }))
    const amz = { id:'amz-1', title: `${query} - Prime`, price: Math.max( Math.round((dummy[0]?.price||100)*0.95), 2999), thumbnail:'https://via.placeholder.com/400x300?text=Amazon', image:'', url:'#', source:'amazon', rating:4.3, reviews:1200 }
    const fk =  { id:'fk-1', title: `${query} - Flip Value`, price: Math.max( Math.round((dummy[0]?.price||100)*1.05), 3499), thumbnail:'https://via.placeholder.com/400x300?text=Flipkart', image:'', url:'#', source:'flipkart', rating:4.1, reviews:800 }
    return [amz, fk, ...dummy]
  }catch(e){
    return [{ id:'m-1', title: query+' - Example', price:4999, thumbnail:'https://via.placeholder.com/400x300?text=Mock', image:'', url:'#', source:'mock', rating:4.0, reviews:123 }]
  }
}
