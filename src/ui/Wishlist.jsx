import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { toast } from 'react-toastify';
import { removeFromWishlist, clearWishlist } from '../slices/wishlistSlice';
import { addToCart } from '../slices/cartSlice';
import './Wishlist.css';

const Wishlist = () => {
  const wishlistItems = useSelector((state) => state.wishlist.items);
  const dispatch = useDispatch();

  const handleAddToCart = (item) => {
    dispatch(addToCart(item));
    toast.success(`${item.name} added to cart! 🛒`);
  };

  const handleRemove = (id) => {
    const item = wishlistItems.find(i => i.id === id);
    dispatch(removeFromWishlist(id));
    toast.success(`${item?.name} removed from wishlist`);
  };

  const handleClearWishlist = () => {
    if (window.confirm('Are you sure you want to clear your wishlist?')) {
      dispatch(clearWishlist());
      toast.success('Wishlist cleared!');
    }
  };

  return (
    <div className="wishlist-page">
      <h2>❤️ My Wishlist</h2>
      {wishlistItems.length === 0 ? (
        <p className="empty-wishlist">Your wishlist is empty. Start adding items!</p>
      ) : (
        <>
          <div className="wishlist-items">
            {wishlistItems.map((item) => (
              <div key={item.id} className="wishlist-item">
                <img src={item.image} alt={item.name} />
                <div className="item-details">
                  <h3>{item.name}</h3>
                  <p className="category">{item.category}</p>
                  <p className="price">${item.price.toFixed(2)}</p>
                  <div className="item-actions">
                    <button
                      className="add-to-cart-btn"
                      onClick={() => handleAddToCart(item)}
                    >
                      Add to Cart
                    </button>
                    <button
                      className="remove-btn"
                      onClick={() => handleRemove(item.id)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="wishlist-actions">
            <button onClick={handleClearWishlist} className="clear-btn">
              Clear Wishlist
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default Wishlist;
