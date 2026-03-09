import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [products, setProducts] = useState([])
  const [title, setTitle] = useState('')
  const [price, setPrice] = useState('')


  useEffect(() => {
    fetch('https://dummyjson.com/products')
      .then((res) => res.json())
      .then((data) => {
        setProducts(data.products)
      })
  }, [])

  const handleAddProduct = (e) => {
    e.preventDefault()

    if (!title.trim() || !price) return

    fetch('https://dummyjson.com/products/add', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, price: Number(price), thumbnail: 'https://immagini.alvolante.it/sites/default/files/styles/image_gallery_big/public/news_galleria/2024/07/porsche-911-992-t-hybrid_3.jpg' }),
    })
      .then((res) => res.json())
      .then((newProduct) => {
        setProducts([{ ...newProduct, thumbnail: 'https://immagini.alvolante.it/sites/default/files/styles/image_gallery_big/public/news_galleria/2024/07/porsche-911-992-t-hybrid_3.jpg' }, ...products])
        setTitle('')
        setPrice('')
      })
  }

  const handleDeleteProduct = (id) => {
    fetch(`https://dummyjson.com/products/${id}`, {
      method: 'DELETE',
    })
      .then((res) => res.json())
      .then(() => {
        setProducts(products.filter((product) => product.id !== id))
      })
  }

  return (
    <div className="App">
      <h1>Список товаров</h1>

      <form className="add-form" onSubmit={handleAddProduct}>
        <input
          type="text"
          placeholder="name"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          type="number"
          placeholder="price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />
        <button type="submit">Add</button>
      </form>

      <div className="products-grid">
        {products.map((product) => (
          <div className="product-card" key={product.id}>
            {product.thumbnail && (
              <img src={product.thumbnail} alt={product.title} />
            )}
            <h3>{product.title}</h3>
            <p className="price">${product.price}</p>
            <button
              className="delete-btn"
              onClick={() => handleDeleteProduct(product.id)}
            >Delete</button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default App
