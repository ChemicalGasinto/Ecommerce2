import { Link, useNavigate } from 'react-router-dom';
import { Minus, Plus, Trash2, ShoppingBag, ShieldCheck } from 'lucide-react';
import { useCart } from '../context/CartContext';
import styles from './CartPage.module.css';

export default function CartPage() {
  const { items, updateQuantity, removeFromCart, subtotal } = useCart();
  const navigate = useNavigate();
  const shipping = subtotal > 50 || items.length === 0 ? 0 : 6.99;
  const total = subtotal + shipping;

  if (items.length === 0) {
    return (
      <div className={`${styles.emptyPage} container`}>
        <div className={styles.emptyIcon}>
          <ShoppingBag size={28} />
        </div>
        <h1>Your cart is empty</h1>
        <p>Looks like you haven&apos;t added anything yet. Let&apos;s find something you&apos;ll love.</p>
        <Link to="/products" className="btn btn-primary">
          Browse products
        </Link>
      </div>
    );
  }

  return (
    <div className={`${styles.page} container`}>
      <h1 className={styles.title}>Your Cart</h1>
      <p className={styles.subtitle}>{items.length} item{items.length > 1 ? 's' : ''} in your cart</p>

      <div className={styles.layout}>
        <ul className={styles.list}>
          {items.map((item) => (
            <li key={item.id} className={styles.item}>
              <Link to={`/product/${item.id}`} className={styles.itemImageLink}>
                <img src={item.image} alt={item.name} className={styles.itemImage} />
              </Link>
              <div className={styles.itemInfo}>
                <Link to={`/product/${item.id}`} className={styles.itemName}>
                  {item.name}
                </Link>
                <p className={styles.itemSpec}>{item.spec}</p>
                <button
                  type="button"
                  className={styles.removeBtn}
                  onClick={() => removeFromCart(item.id)}
                >
                  <Trash2 size={14} />
                  Remove
                </button>
              </div>

              <div className={styles.qtyControls}>
                <button
                  type="button"
                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                  aria-label={`Decrease quantity of ${item.name}`}
                >
                  <Minus size={13} />
                </button>
                <span aria-live="polite">{item.quantity}</span>
                <button
                  type="button"
                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  aria-label={`Increase quantity of ${item.name}`}
                >
                  <Plus size={13} />
                </button>
              </div>

              <span className={styles.itemPrice}>${(item.price * item.quantity).toFixed(2)}</span>
            </li>
          ))}
        </ul>

        <aside className={styles.summary}>
          <h2 className={styles.summaryTitle}>Order Summary</h2>
          <div className={styles.summaryRow}>
            <span>Subtotal</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
          <div className={styles.summaryRow}>
            <span>Shipping</span>
            <span>{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span>
          </div>
          {shipping > 0 && (
            <p className={styles.shippingNote}>
              Add ${(50 - subtotal).toFixed(2)} more for free shipping
            </p>
          )}
          <div className={`${styles.summaryRow} ${styles.summaryTotal}`}>
            <span>Total</span>
            <span>${total.toFixed(2)}</span>
          </div>
          <button type="button" className={styles.checkoutBtn} onClick={() => navigate('/checkout')}>
            Proceed to Checkout
          </button>
          <p className={styles.secureNote}>
            <ShieldCheck size={14} />
            Secure checkout with buyer protection
          </p>
        </aside>
      </div>
    </div>
  );
}
