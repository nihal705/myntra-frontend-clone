import { useDispatch, useSelector } from "react-redux";
import { bagActions } from "../store/bagSlice";
import { wishlistActions } from "../store/wishlistSlice";
import { GrAddCircle } from "react-icons/gr";
import { AiFillDelete } from "react-icons/ai";
import { FaHeart, FaRegHeart } from "react-icons/fa";
import { Link } from "react-router-dom";

const HomeItem = ({ item }) => {
  const dispatch = useDispatch();
  const bagItems = useSelector((store) => store.bag) || [];
  const wishlistItems = useSelector((store) => store.wishlist) || [];
  
  // Check if item exists
  if (!item) {
    return null;
  }
  
  const isInBag = bagItems.some((bagItem) => bagItem && bagItem.id === item.id);
  const isInWishlist = wishlistItems.some((wishItem) => wishItem && wishItem.id === item.id);

  const handleAddToBag = (e) => {
    e.preventDefault();
    dispatch(bagActions.addToBag(item));
  };

  const handleRemoveFromBag = (e) => {
    e.preventDefault();
    dispatch(bagActions.removeFromBag(item.id));
  };

  const handleToggleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (isInWishlist) {
      dispatch(wishlistActions.removeFromWishlist(item.id));
    } else {
      dispatch(wishlistActions.addToWishlist(item));
    }
  };

  return (
    <Link to={`/product/${item.id}`} className="item-container-link">
      <div className="item-container">
        <div className="item-image-wrapper">
          <img className="item-image" src={item.image || 'images/placeholder.jpg'} alt={item.item_name || 'Product'} />
          <button 
            className="wishlist-toggle-btn"
            onClick={handleToggleWishlist}
          >
            {isInWishlist ? <FaHeart className="heart-filled" /> : <FaRegHeart />}
          </button>
        </div>
        
        <div className="rating">
          {item.rating?.stars || 0} ⭐ | {item.rating?.count || 0}
        </div>
        <div className="company-name">{item.company || 'Unknown'}</div>
        <div className="item-name">{item.item_name || 'Product'}</div>
        <div className="price">
          <span className="current-price">Rs {item.current_price || 0}</span>
          <span className="original-price">Rs {item.original_price || 0}</span>
          <span className="discount">({item.discount_percentage || 0}% OFF)</span>
        </div>

        {isInBag ? (
          <button
            type="button"
            className="btn btn-add-bag btn-danger"
            onClick={handleRemoveFromBag}
          >
            <AiFillDelete /> Remove
          </button>
        ) : (
          <button
            type="button"
            className="btn btn-add-bag btn-success"
            onClick={handleAddToBag}
          >
            <GrAddCircle /> Add to Bag
          </button>
        )}
      </div>
    </Link>
  );
};

export default HomeItem;