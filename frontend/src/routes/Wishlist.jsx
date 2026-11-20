import WishlistItem from "../components/WishlistItem";
import { useSelector } from "react-redux";

const Wishlist = () => {
  const wishlistItems = useSelector((state) => state.wishlist) || [];
  const items = useSelector((state) => state.items) || [];
  
  const finalItems = items.filter((item) => {
    if (!item || !item.id) return false;
    return wishlistItems.some((wishItem) => wishItem && wishItem.id === item.id);
  });

  return (
    <main>
      <div className="wishlist-page">
        <h1 className="wishlist-title">My Wishlist</h1>
        {finalItems.length === 0 ? (
          <div className="empty-wishlist">
            <h2>Your wishlist is empty!</h2>
            <p>Start adding your favorite items.</p>
          </div>
        ) : (
          <div className="wishlist-items-container">
            {finalItems.map((item) => (
              <WishlistItem key={item.id} item={item} />
            ))}
          </div>
        )}
      </div>
    </main>
  );
};

export default Wishlist;