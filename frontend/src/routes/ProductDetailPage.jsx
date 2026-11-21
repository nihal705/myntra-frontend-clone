import { useParams, Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { bagActions } from "../store/bagSlice";
import { wishlistActions } from "../store/wishlistSlice";
import { useState, useEffect } from "react";
import { FaHeart, FaRegHeart, FaShoppingBag } from "react-icons/fa";

const ProductDetailPage = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const items = useSelector((state) => state.items) || [];
  const bagItems = useSelector((state) => state.bag) || [];
  const wishlistItems = useSelector((state) => state.wishlist) || [];

  const [quantity, setQuantity] = useState(1);
  const [imageError, setImageError] = useState(false);

  const item = items.find((item) => item && item.id === id);

  useEffect(() => {
    if (item) {
      console.log("Product Detail - Item:", item);
      console.log("Product Detail - Image Path:", item.image);
    }
  }, [item]);

  if (!item) {
    return (
      <main className="product-not-found">
        <h2>Product not found!</h2>
        <Link to="/">Go back to shopping</Link>
      </main>
    );
  }

  const isInBag = bagItems.some((bagItem) => bagItem && bagItem.id === item.id);
  const isInWishlist = wishlistItems.some(
    (wishItem) => wishItem && wishItem.id === item.id,
  );

  const handleAddToBag = () => {
    for (let i = 0; i < quantity; i++) {
      dispatch(bagActions.addToBag(item));
    }
  };

  const handleToggleWishlist = () => {
    if (isInWishlist) {
      dispatch(wishlistActions.removeFromWishlist(item.id));
    } else {
      dispatch(wishlistActions.addToWishlist(item));
    }
  };

  // FIX: Get correct image path - use absolute path from root
  const getImagePath = () => {
    if (imageError) {
      return '/images/placeholder.jpg';
    }
    
    let imagePath = item.image || 'images/placeholder.jpg';
    
    // If path doesn't start with /, add it to make it absolute
    if (!imagePath.startsWith('/')) {
      imagePath = '/' + imagePath;
    }
    
    return imagePath;
  };

  const handleImageError = () => {
    setImageError(true);
  };

  return (
    <main className="product-detail-page">
      <div className="product-detail-container">
        <div className="product-detail-left">
          <img
            src={getImagePath()}
            alt={item.item_name || "Product"}
            className="product-detail-image"
            onError={handleImageError}
          />
        </div>

        <div className="product-detail-right">
          <div className="product-detail-company">
            {item.company || "Unknown"}
          </div>
          <h1 className="product-detail-name">{item.item_name || "Product"}</h1>

          <div className="product-detail-rating">
            <span className="rating-badge">{item.rating?.stars || 0} ⭐</span>
            <span className="rating-count">
              ({item.rating?.count || 0} reviews)
            </span>
          </div>

          <div className="product-detail-price">
            <span className="current-price">₹{item.current_price || 0}</span>
            <span className="original-price">₹{item.original_price || 0}</span>
            <span className="discount">
              {item.discount_percentage || 0}% OFF
            </span>
          </div>

          <div className="product-detail-delivery">
            <p>
              📦 Delivery by:{" "}
              <strong>{item.delivery_date || "10 Oct 2026"}</strong>
            </p>
            <p>
              🔄 Return available:{" "}
              <strong>{item.return_period || 14} days</strong>
            </p>
          </div>

          <div className="product-detail-quantity">
            <label>Quantity:</label>
            <div className="quantity-selector">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="quantity-btn"
              >
                -
              </button>
              <span className="quantity-number">{quantity}</span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="quantity-btn"
              >
                +
              </button>
            </div>
          </div>

          <div className="product-detail-actions">
            <button
              className={`btn-add-bag-detail ${isInBag ? "btn-in-bag" : ""}`}
              onClick={handleAddToBag}
            >
              <FaShoppingBag />
              {isInBag ? " Add More to Bag" : " Add to Bag"}
            </button>

            <button
              className="btn-wishlist-detail"
              onClick={handleToggleWishlist}
            >
              {isInWishlist ? (
                <FaHeart style={{ color: "red" }} />
              ) : (
                <FaRegHeart />
              )}
              {isInWishlist ? " In Wishlist" : " Add to Wishlist"}
            </button>
          </div>

          <div className="product-detail-description">
            <h3>Product Details</h3>
            <ul>
              <li>Premium quality product</li>
              <li>100% authentic</li>
              <li>Free shipping on orders above ₹499</li>
            </ul>
          </div>
        </div>
      </div>
    </main>
  );
};

export default ProductDetailPage;