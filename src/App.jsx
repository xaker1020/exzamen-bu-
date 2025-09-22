import { useEffect, useState } from 'react';
import './App.css';

function App() {
  const [products, setProducts] = useState([]);
  const [selected, setSelected] = useState(null); 

 
  async function GetProduct() {
    const res = await fetch("https://dummyjson.com/products?limit=50");
    const data = await res.json();
    setProducts(data.products);
  }

  useEffect(() => {
    GetProduct();
  }, []);

  
  if (selected) {
    return (
      <div className="details">
        <button onClick={() => setSelected(null)}>← Back</button>
        <img src={selected.images[0]} alt={selected.title} />
        <h1>{selected.title}</h1>
        <p>{selected.description}</p>
        <h2>${selected.price}</h2>
      </div>
    );
  }

  
  return (
    <div>
      <header>
        <h1>VO Store</h1>
        <nav>
          <ul>
            <li><a href="#">Home</a></li>
            <li><a href="#">About</a></li>
            <li><a href="#">Product</a></li>
            <li><a href="#">Contact</a></li>
          </ul>
        </nav>
      </header>

      <h1 className='our'>Our Products</h1>
      <section className='box'>
        {products.map((card, i) => (
          <div
            className='card'
            key={i}
            onClick={() => setSelected(card)} 
          >
            <img src={card.images[0]} alt={card.title} />
            <h1>{card.title}</h1>
            <button>{card.category}</button>
            <h1>${card.price}</h1>
            <p>View Details</p>
          </div>
        ))}
      </section>
    </div>
  );
}

export default App;
