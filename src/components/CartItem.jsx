import { useCart } from '../context/CartContext';
import { Minus, Plus, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function CartItem({ item }) {
  const { updateQty, removeFromCart } = useCart();

  return (
    <div className="cart-item">
      <img src={item.image} alt={item.name} className="cart-item-img" />
      <div className="cart-item-info">
        <h4 className="cart-item-title"><Link to={`/product/${item.id}`}>{item.name}</Link></h4>
        <p className="cart-item-price">₹{item.price.toFixed(2)}</p>
      </div>
      <div className="cart-item-controls">
        <button className="qty-btn" onClick={() => updateQty(item.id, item.quantity - 1)}>
          <Minus size={14} />
        </button>
        <span style={{fontWeight: 600, width: '20px', textAlign: 'center'}}>{item.quantity}</span>
        <button className="qty-btn" onClick={() => updateQty(item.id, item.quantity + 1)}>
          <Plus size={14} />
        </button>
      </div>
      <button className="cart-item-remove" onClick={() => removeFromCart(item.id)} aria-label="Remove">
        <Trash2 size={20} />
      </button>
    </div>
  );
}
