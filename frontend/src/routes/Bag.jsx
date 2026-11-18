import BagItem from "../components/BagItem";
import BagSummary from "../components/BagSummary";
import { useSelector } from "react-redux";

const Bag = () => {
  const bagItems = useSelector((state) => state.bag) || [];
  const items = useSelector((state) => state.items) || [];
  
  // Get full item objects for items in bag
  const finalItems = items.filter((item) => {
    if (!item || !item.id) return false;
    return bagItems.some((bagItem) => bagItem && bagItem.id === item.id);
  });

  return (
    <main>
      <div className="bag-page">
        {finalItems.length === 0 ? (
          <div className="empty-bag">
            <h2>Your bag is empty!</h2>
            <p>Start shopping to add items to your bag.</p>
          </div>
        ) : (
          <>
            <div className="bag-items-container">
              {finalItems.map((item) => (
                <BagItem key={item.id} item={item} />
              ))}
            </div>
            <BagSummary />
          </>
        )}
      </div>
    </main>
  );
};

export default Bag;