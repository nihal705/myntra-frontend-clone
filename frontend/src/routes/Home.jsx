import HomeItem from "../components/HomeItem";
import { useSelector } from "react-redux";
import { useState } from "react";

const Home = () => {
  const items = useSelector((store) => store.items);
  const [searchTerm, setSearchTerm] = useState("");

  // Filter items based on search with proper null checks
  const filteredItems = Array.isArray(items) ? items.filter((item) => {
    // Check if item exists and has required properties
    if (!item) return false;
    
    const itemName = item.item_name || '';
    const company = item.company || '';
    const search = searchTerm.toLowerCase().trim();
    
    return itemName.toLowerCase().includes(search) || 
           company.toLowerCase().includes(search);
  }) : [];

  return (
    <main>
      <div className="search-container">
        <input
          type="text"
          className="search-input-home"
          placeholder="Search products by name or brand..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        {searchTerm && (
          <span className="search-results">
            Found {filteredItems.length} products
          </span>
        )}
      </div>
      <div className="items-container">
        {filteredItems.length === 0 ? (
          <div className="no-products">
            {searchTerm ? 'No products found matching your search' : 'No products available'}
          </div>
        ) : (
          filteredItems.map((item) => (
            <HomeItem key={item.id || Math.random()} item={item} />
          ))
        )}
      </div>
    </main>
  );
};

export default Home;