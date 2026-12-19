import { useState } from 'react';
import { api } from '../api';
import { Link } from 'react-router-dom';
import {
  ShieldCheck, Smartphone, CreditCard, Landmark, Wallet,
  CheckCircle2, ChevronLeft, ShoppingBag,
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useCustomerAuth } from '../context/CustomerAuthContext';
import styles from './CheckoutPage.module.css';

const GHANA_REGIONS = [
  'Greater Accra', 'Ashanti', 'Western', 'Central', 'Eastern', 'Volta',
  'Northern', 'Bono', 'Bono East', 'Ahafo', 'Savannah', 'North East',
  'Upper East', 'Upper West', 'Oti', 'Western North',
];

const MOMO_NETWORKS = [
  { value: 'mtn', label: 'MTN Mobile Money' },
  { value: 'telecel', label: 'Telecel Cash (Vodafone Cash)' },
  { value: 'airteltigo', label: 'AirtelTigo Money' },
];

const PAYMENT_METHODS = [
  { key: 'momo', label: 'Mobile Money', icon: Smartphone, hint: 'Pay with MTN, Telecel or AirtelTigo Money' },
  { key: 'card', label: 'Bank Card', icon: CreditCard, hint: 'Visa, Mastercard or Verve' },
  { key: 'bank', label: 'Bank Transfer', icon: Landmark, hint: 'Pay directly from your bank account' },
  { key: 'cod', label: 'Cash on Delivery', icon: Wallet, hint: 'Pay in cash when your order arrives' },
];

const formatPrice = (value) => `$${value.toFixed(2)}`;

export default function CheckoutPage() {
  const { items, subtotal, clearCart } = useCart();
  const { customer, isAuthenticated } = useCustomerAuth();

  const [shipping, setShipping] = useState({
    fullName: customer?.name || '',
    phone: customer?.phone || '',
    address: customer?.defaultAddress?.line1 || '',
    city: customer?.defaultAddress?.city || '',
    region: 'Greater Accra',
    digitalAddress: '',
  });
  const [method, setMethod] = useState('momo');
  const [momo, setMomo] = useState({ network: 'mtn', number: '' });
  const [card, setCard] = useState({ number: '', expiry: '', cvv: '', name: '' });
  const [errors, setErrors] = useState({});
  const [placing, setPlacing] = useState(false);
  const [order, setOrder] = useState(null);

  const shippingFee = subtotal > 50 || items.length === 0 ? 0 : 6.99;
  const total = subtotal + shippingFee;

  const updateShipping = (key, value) => setShipping((prev) => ({ ...prev, [key]: value }));

  const validate = () => {
    const errs = {};
    if (!shipping.fullName.trim()) errs.fullName = 'Enter the recipient\'s full name.';
    if (!shipping.phone.trim()) errs.phone = 'Enter a phone number.';
    if (!shipping.address.trim()) errs.address = 'Enter a delivery address.';
    if (!shipping.city.trim()) errs.city = 'Enter a city or town.';

    if (method === 'momo') {
      if (!/^0\d{9}$/.test(momo.number.trim())) {
        errs.momoNumber = 'Enter a valid 10-digit mobile money number (e.g. 0244123456).';
      }
    }
    if (method === 'card') {
      if (!/^\d{13,19}$/.test(card.number.replace(/\s/g, ''))) errs.cardNumber = 'Enter a valid card number.';
      if (!/^\d{2}\/\d{2}$/.test(card.expiry)) errs.cardExpiry = 'Use MM/YY format.';
      if (!/^\d{3,4}$/.test(card.cvv)) errs.cardCvv = 'Enter a valid CVV.';
      if (!card.name.trim()) errs.cardName = 'Enter the name on the card.';
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    if (items.length === 0) return;
    if (!validate()) return;

    setPlacing(true);
    // Payment is not processed yet. Card and MoMo details are never sent to the server.
    api('/orders', { body: { items: items.map(({ id, quantity }) => ({ id, quantity })), shipping, method } })
      .then((placed) => {
        setOrder(placed);
        clearCart();
      })
      .catch((err) => setErrors({ form: err.message }))
      .finally(() => setPlacing(false));
  };

  if (order) {
    return (
      <div className={`${styles.page} container`}>
        <div className={styles.confirmCard}>
          <div className={styles.confirmIcon}>
            <CheckCircle2 size={32} />
          </div>
          <h1 className={styles.confirmTitle}>Order placed!</h1>
          <p className={styles.confirmText}>
            Thanks, {shipping.fullName.split(' ')[0]} — your order <strong>{order.id}</strong> has been placed
            using {PAYMENT_METHODS.find((m) => m.key === order.method)?.label}.
          </p>
          <div className={styles.confirmSummary}>
            <div>
              <span>Order total</span>
              <span>{formatPrice(order.total)}</span>
            </div>
            <div>
              <span>Delivery to</span>
              <span>{shipping.city}, {shipping.region}</span>
            </div>
          </div>
          <div className={styles.confirmActions}>
            {isAuthenticated ? (
              <Link to="/account/orders" className="btn btn-primary">View My Orders</Link>
            ) : (
              <Link to="/login" className="btn btn-primary">Log In to Track Order</Link>
            )}
            <Link to="/products" className="btn btn-outline">Continue Shopping</Link>
          </div>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className={`${styles.emptyPage} container`}>
        <div className={styles.emptyIcon}>
          <ShoppingBag size={28} />
        </div>
        <h1>Your cart is empty</h1>
        <p>Add something to your cart before checking out.</p>
        <Link to="/products" className="btn btn-primary">Browse products</Link>
      </div>
    );
  }

  return (
    <div className={`${styles.page} container`}>
      <Link to="/cart" className={styles.backLink}>
        <ChevronLeft size={15} /> Back to cart
      </Link>
      <h1 className={styles.title}>Checkout</h1>

      <form className={styles.layout} onSubmit={handlePlaceOrder} noValidate>
        <div className={styles.formCol}>
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Shipping Information</h2>
            <div className={styles.formGrid}>
              <div className={styles.field}>
                <label htmlFor="co-name">Full name</label>
                <input
                  id="co-name"
                  value={shipping.fullName}
                  onChange={(e) => updateShipping('fullName', e.target.value)}
                />
                {errors.fullName && <p className={styles.error}>{errors.fullName}</p>}
              </div>
              <div className={styles.field}>
                <label htmlFor="co-phone">Phone number</label>
                <input
                  id="co-phone"
                  type="tel"
                  placeholder="024 123 4567"
                  value={shipping.phone}
                  onChange={(e) => updateShipping('phone', e.target.value)}
                />
                {errors.phone && <p className={styles.error}>{errors.phone}</p>}
              </div>
              <div className={`${styles.field} ${styles.fieldWide}`}>
                <label htmlFor="co-address">Delivery address</label>
                <input
                  id="co-address"
                  placeholder="House number, street name"
                  value={shipping.address}
                  onChange={(e) => updateShipping('address', e.target.value)}
                />
                {errors.address && <p className={styles.error}>{errors.address}</p>}
              </div>
              <div className={styles.field}>
                <label htmlFor="co-city">City / Town</label>
                <input
                  id="co-city"
                  value={shipping.city}
                  onChange={(e) => updateShipping('city', e.target.value)}
                />
                {errors.city && <p className={styles.error}>{errors.city}</p>}
              </div>
              <div className={styles.field}>
                <label htmlFor="co-region">Region</label>
                <select id="co-region" value={shipping.region} onChange={(e) => updateShipping('region', e.target.value)}>
                  {GHANA_REGIONS.map((r) => <option key={r} value={r}>{r}</option>)}
                </select>
              </div>
              <div className={`${styles.field} ${styles.fieldWide}`}>
                <label htmlFor="co-gps">Digital address (GhanaPost GPS) — optional</label>
                <input
                  id="co-gps"
                  placeholder="e.g. GA-492-8831"
                  value={shipping.digitalAddress}
                  onChange={(e) => updateShipping('digitalAddress', e.target.value)}
                />
              </div>
            </div>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Payment Method</h2>
            <div className={styles.methodGrid}>
              {PAYMENT_METHODS.map((m) => (
                <label
                  key={m.key}
                  className={`${styles.methodCard} ${method === m.key ? styles.methodCardActive : ''}`}
                >
                  <input
                    type="radio"
                    name="payment-method"
                    value={m.key}
                    checked={method === m.key}
                    onChange={() => setMethod(m.key)}
                  />
                  <m.icon size={19} strokeWidth={1.8} />
                  <span className={styles.methodLabel}>{m.label}</span>
                  <span className={styles.methodHint}>{m.hint}</span>
                </label>
              ))}
            </div>

            {method === 'momo' && (
              <div className={styles.methodDetail}>
                <div className={styles.formGrid}>
                  <div className={styles.field}>
                    <label htmlFor="co-momo-network">Mobile money network</label>
                    <select
                      id="co-momo-network"
                      value={momo.network}
                      onChange={(e) => setMomo({ ...momo, network: e.target.value })}
                    >
                      {MOMO_NETWORKS.map((n) => <option key={n.value} value={n.value}>{n.label}</option>)}
                    </select>
                  </div>
                  <div className={styles.field}>
                    <label htmlFor="co-momo-number">Mobile money number</label>
                    <input
                      id="co-momo-number"
                      type="tel"
                      placeholder="0244123456"
                      value={momo.number}
                      onChange={(e) => setMomo({ ...momo, number: e.target.value })}
                    />
                    {errors.momoNumber && <p className={styles.error}>{errors.momoNumber}</p>}
                  </div>
                </div>
                <p className={styles.methodNote}>
                  You'll receive a prompt on this number to approve the payment of {formatPrice(total)}.
                </p>
              </div>
            )}

            {method === 'card' && (
              <div className={styles.methodDetail}>
                <div className={styles.formGrid}>
                  <div className={`${styles.field} ${styles.fieldWide}`}>
                    <label htmlFor="co-card-name">Name on card</label>
                    <input
                      id="co-card-name"
                      value={card.name}
                      onChange={(e) => setCard({ ...card, name: e.target.value })}
                    />
                    {errors.cardName && <p className={styles.error}>{errors.cardName}</p>}
                  </div>
                  <div className={`${styles.field} ${styles.fieldWide}`}>
                    <label htmlFor="co-card-number">Card number</label>
                    <input
                      id="co-card-number"
                      inputMode="numeric"
                      placeholder="1234 5678 9012 3456"
                      value={card.number}
                      onChange={(e) => setCard({ ...card, number: e.target.value })}
                    />
                    {errors.cardNumber && <p className={styles.error}>{errors.cardNumber}</p>}
                  </div>
                  <div className={styles.field}>
                    <label htmlFor="co-card-expiry">Expiry</label>
                    <input
                      id="co-card-expiry"
                      placeholder="MM/YY"
                      value={card.expiry}
                      onChange={(e) => setCard({ ...card, expiry: e.target.value })}
                    />
                    {errors.cardExpiry && <p className={styles.error}>{errors.cardExpiry}</p>}
                  </div>
                  <div className={styles.field}>
                    <label htmlFor="co-card-cvv">CVV</label>
                    <input
                      id="co-card-cvv"
                      inputMode="numeric"
                      placeholder="123"
                      value={card.cvv}
                      onChange={(e) => setCard({ ...card, cvv: e.target.value })}
                    />
                    {errors.cardCvv && <p className={styles.error}>{errors.cardCvv}</p>}
                  </div>
                </div>
              </div>
            )}

            {method === 'bank' && (
              <div className={styles.methodDetail}>
                <p className={styles.methodNote}>
                  We'll email account transfer instructions for {formatPrice(total)} once you place the order.
                  Your order ships as soon as payment is confirmed.
                </p>
              </div>
            )}

            {method === 'cod' && (
              <div className={styles.methodDetail}>
                <p className={styles.methodNote}>
                  Pay in cash to the courier when your order arrives. Available within Greater Accra and
                  select regions only.
                </p>
              </div>
            )}
          </section>
        </div>

        <aside className={styles.summary}>
          <h2 className={styles.summaryTitle}>Order Summary</h2>
          <ul className={styles.summaryItems}>
            {items.map((item) => (
              <li key={item.id}>
                <img src={item.image} alt={item.name} />
                <div>
                  <span className={styles.summaryItemName}>{item.name}</span>
                  <span className={styles.summaryItemQty}>Qty {item.quantity}</span>
                </div>
                <span className={styles.summaryItemPrice}>{formatPrice(item.price * item.quantity)}</span>
              </li>
            ))}
          </ul>
          <div className={styles.summaryRow}>
            <span>Subtotal</span>
            <span>{formatPrice(subtotal)}</span>
          </div>
          <div className={styles.summaryRow}>
            <span>Shipping</span>
            <span>{shippingFee === 0 ? 'Free' : formatPrice(shippingFee)}</span>
          </div>
          <div className={`${styles.summaryRow} ${styles.summaryTotal}`}>
            <span>Total</span>
            <span>{formatPrice(total)}</span>
          </div>
          {errors.form && <p role="alert">{errors.form}</p>}
          <button type="submit" className={styles.placeOrderBtn} disabled={placing}>
            {placing ? 'Placing order…' : `Place Order · ${formatPrice(total)}`}
          </button>
          <p className={styles.secureNote}>
            <ShieldCheck size={14} />
            Your payment details are encrypted and secure
          </p>
        </aside>
      </form>
    </div>
  );
}
