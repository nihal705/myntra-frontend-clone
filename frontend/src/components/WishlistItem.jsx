import { useDispatch } from "react-redux";
import { wishlistActions } from "../store/wishlistSlice";
import { bagActions } from "../store/bagSlice";
import { RiDeleteBin5Fill } from "react-icons/ri";
import { GrAddCircle } from "react-icons/gr";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

const WishlistItem = ({ item }) => {
  const dispatch = useDispatch();
  const bagItems = useSelector((state) => state.bag);
  const isInBag = bagItems.some((bagItem) => bagItem.id === item.id);

  const handleRemoveFromWishlist = () => {
    dispatch(wishlistActions.removeFromWishlist(item.id));
  };

  const handleAddToBag = () => {
    dispatch(bagActions.addToBag(item));
  };

  return (
    <div className="wishlist-item-container">
      <Link to={`/product/${item.id}`} className="wishlist-item-link">
        <div className="wishlist-item-left">
          <img className="wishlist-item-img" src={item.image} alt={item.item_name} />
        </div>
        <div className="wishlist-item-right">
          <div className="company">{item.company}</div>
          <div className="item-name">{item.item_name}</div>
          <div className="price-container">
            <span className="current-price">Rs {item.current_price}</span>
            <span className="original-price">Rs {item.original_price}</span>
            <span className="discount-percentage">
              ({item.discount_percentage}% OFF)
            </span>
          </div>
          <div className="rating">
            {item.rating.stars} ⭐ | {item.rating.count}
          </div>
        </div>
      </Link>
      
      <div className="wishlist-item-actions">
        {!isInBag && (
          <button 
            className="btn-move-to-bag"
            onClick={handleAddToBag}
          >
            <GrAddCircle /> Move to Bag
          </button>
        )}
        <button 
          className="btn-remove-wishlist"
          onClick={handleRemoveFromWishlist}
        >
          <RiDeleteBin5Fill /> Remove
        </button>
      </div>
    </div>
  );
};

export default WishlistItem;