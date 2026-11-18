import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { itemsActions } from "../store/itemsSlice";
import { fetchStatusActions } from "../store/fetchStatusSlice";

const FetchItems = () => {
  const fetchStatus = useSelector((store) => store.fetchStatus);
  const dispatch = useDispatch();

  useEffect(() => {
    if (fetchStatus.fetchDone) return;

    const controller = new AbortController();
    const signal = controller.signal;

    dispatch(fetchStatusActions.markFetchingStarted());
    
    // CHANGE THIS: Use /api/items instead of /items
    const apiUrl = 'http://localhost:8080/api/items';
    console.log('🔄 Fetching from:', apiUrl);
    
    fetch(apiUrl, { signal })
      .then((res) => {
        console.log('📡 Response status:', res.status);
        if (!res.ok) {
          throw new Error(`HTTP error! status: ${res.status}`);
        }
        return res.json();
      })
      .then((data) => {
        console.log('✅ Data received:', data);
        let items = [];
        if (data.items) {
          if (Array.isArray(data.items)) {
            if (data.items.length > 0 && Array.isArray(data.items[0])) {
              items = data.items[0];
            } else {
              items = data.items;
            }
          }
        }
        items = Array.isArray(items) ? items.filter(item => item !== null && item !== undefined) : [];
        
        dispatch(fetchStatusActions.markFetchDone());
        dispatch(fetchStatusActions.markFetchingFinished());
        dispatch(itemsActions.addInitialItems(items));
      })
      .catch((error) => {
        if (error.name !== 'AbortError') {
          console.error('❌ Fetch error:', error);
          dispatch(fetchStatusActions.markFetchingFinished());
          dispatch(itemsActions.addInitialItems([]));
        }
      });

    return () => {
      controller.abort();
    };
  }, [fetchStatus, dispatch]);

  return null;
};

export default FetchItems;