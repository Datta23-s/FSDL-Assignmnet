import React, { useEffect, useState } from 'react';
import Product from '../components/Product';
import Loader from '../components/Loader';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [category, setCategory] = useState("All");
  const [loading, setLoading] = useState(true);

  const [active,setActive] = useState(0)
  const categories = [
  "All",
  "beauty",
  "fragrances",
  "furniture",
  "groceries",

]


  const fetchProducts = async () => {
    try {
      setLoading(true);
      const res = await fetch(`https://dummyjson.com/products`);
      const data = await res.json();
      setProducts(data.products);
      setFilteredProducts(data.products); 
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const handleClick = (category,index) => {
    setCategory(category);
    setActive(index)
    if (category === "All") {
      setFilteredProducts(products);
    } else {
      setFilteredProducts(products.filter((product) => product.category === category));
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  if (loading) {
    return <Loader />;
  }

  if (products.length === 0) {
    return (
      <div className='status-shell'>
        <div className='status-card'>
          <div className='status-icon is-danger'>!</div>
          <h2 className='status-title'>No products found</h2>
          <p className='status-text'>Please connect to the internet and reload the catalog.</p>
        </div>
      </div>
    );
  }

  return (
    <section className='catalog-shell'>
      <div className='container mx-auto px-4'>
        <div className='catalog-header'>
          <span className='catalog-kicker'>Curated catalog</span>
          <h2 className='catalog-title'>Find the right product faster.</h2>
          <p className='catalog-text'>Filter by category and explore products in a layout that is easier to scan and built for browsing.</p>

          <div className='catalog-toolbar'>
            {categories.map((category, index) => (
              <button
                key={category}
                className={`category-chip ${index === active ? 'is-active' : ''}`}
                onClick={() => handleClick(category, index)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className='product-grid'>
          {filteredProducts?.map((product) => (
            <Product key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Products;
