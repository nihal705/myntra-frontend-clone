import { useDispatch } from "react-redux";
import { RiDeleteBin5Fill } from "react-icons/ri";
import { bagActions } from "../store/bagSlice";

const BagItem = ({ item, quantity = 1 }) => {
  const dispatch = useDispatch();

  // Check if item exists
  if (!item) {
    return null;
  }

  const handleRemoveItem = () => {
    dispatch(bagActions.removeFromBag(item.id));
  };

  const handleIncreaseQuantity = () => {
    dispatch(bagActions.increaseQuantity(item.id));
  };

  const handleDecreaseQuantity = () => {
    if (quantity > 1) {
      dispatch(bagActions.decreaseQuantity(item.id));
    } else {
      dispatch(bagActions.removeFromBag(item.id));
    }
  };

  return (
    <div className="bag-item-container">
      <div className="item-left-part">
        <img
          className="bag-item-img"
          src={item.image || "images/placeholder.jpg"}
          alt={item.item_name}
        />
      </div>
      <div className="item-right-part">
        <div className="company">{item.company || "Unknown"}</div>
        <div className="item-name">{item.item_name || "Product"}</div>
        <div className="price-container">
          <span className="current-price">Rs {item.current_price || 0}</span>
          <span className="original-price">Rs {item.original_price || 0}</span>
          <span className="discount-percentage">
            ({item.discount_percentage || 0}% OFF)
          </span>
        </div>

        <div className="quantity-controls">
          <button className="quantity-btn-bag" onClick={handleDecreaseQuantity}>
            -
          </button>
          <span className="quantity-number-bag">{quantity}</span>
          <button className="quantity-btn-bag" onClick={handleIncreaseQuantity}>
            +
          </button>
        </div>

        <div className="return-period">
          <span className="return-period-days">
            {item.return_period || 14} days
          </span>
          return available
        </div>
        <div className="delivery-details">
          Delivery by
          <span className="delivery-details-days">
            {item.delivery_date || "10 Oct 2026"}
          </span>
        </div>
      </div>

      <div className="remove-from-cart" onClick={handleRemoveItem}>
        <RiDeleteBin5Fill />
      </div>
    </div>
  );
};

export default BagItem;
