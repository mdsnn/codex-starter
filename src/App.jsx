import { useEffect, useMemo, useState } from "react";
import {
  Link,
  Navigate,
  Route,
  Routes,
  useLocation,
  useNavigate,
  useParams,
} from "react-router-dom";

const products = [
  {
    id: "aurora-trench",
    name: "Aurora Trench",
    category: "Outerwear",
    audience: "Women",
    price: 220,
    color: "Sand",
    size: ["XS", "S", "M", "L"],
    badge: "Best Seller",
    image:
      "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1200&q=80",
    description:
      "A fluid belted trench with sharp shoulders and a soft drape for evening layering.",
    details: [
      "Italian blend shell",
      "Fully lined interior",
      "Adjustable waist tie",
    ],
  },
  {
    id: "studio-knit",
    name: "Studio Knit",
    category: "Knitwear",
    audience: "Women",
    price: 88,
    color: "Ivory",
    size: ["XS", "S", "M", "L"],
    badge: "New",
    image:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1200&q=80",
    description:
      "A textured knit designed to balance comfort and shape with a polished neckline.",
    details: ["Soft rib finish", "Relaxed fit", "Lightweight for layering"],
  },
  {
    id: "metro-denim",
    name: "Metro Denim",
    category: "Denim",
    audience: "Men",
    price: 96,
    color: "Ink",
    size: ["30", "32", "34", "36"],
    badge: "Core",
    image:
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1200&q=80",
    description:
      "Straight-leg denim with clean finishing and enough structure for day-to-night wear.",
    details: ["Mid rise", "Premium denim", "Tailored straight leg"],
  },
  {
    id: "signal-blazer",
    name: "Signal Blazer",
    category: "Tailoring",
    audience: "Men",
    price: 180,
    color: "Olive",
    size: ["S", "M", "L", "XL"],
    badge: "Editor Pick",
    image:
      "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1200&q=80",
    description:
      "A modern blazer with softened structure and clean lapels for elevated everyday dressing.",
    details: ["Half-canvas feel", "Breathable lining", "Single-breasted silhouette"],
  },
  {
    id: "after-hours-dress",
    name: "After Hours Dress",
    category: "Dresses",
    audience: "Women",
    price: 168,
    color: "Espresso",
    size: ["XS", "S", "M", "L"],
    badge: "Limited",
    image:
      "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=1200&q=80",
    description:
      "A softly sculpted midi dress that moves easily between dinner plans and events.",
    details: ["Bias-cut silhouette", "Hidden zip closure", "Satin-touch finish"],
  },
  {
    id: "weekend-loafer",
    name: "Weekend Loafer",
    category: "Shoes",
    audience: "Accessories",
    price: 132,
    color: "Black",
    size: ["39", "40", "41", "42", "43"],
    badge: "Low Stock",
    image:
      "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=1200&q=80",
    description:
      "A polished loafer with a softened profile for a refined but easy finish.",
    details: ["Cushioned footbed", "Leather upper", "Minimal stacked heel"],
  },
];

const audienceFilters = ["All", "Women", "Men", "Accessories"];
const categoryFilters = [
  "All",
  "Outerwear",
  "Knitwear",
  "Denim",
  "Tailoring",
  "Dresses",
  "Shoes",
];
const sortOptions = [
  { value: "featured", label: "Featured" },
  { value: "price-low", label: "Price: Low to High" },
  { value: "price-high", label: "Price: High to Low" },
  { value: "name", label: "Alphabetical" },
];
const shippingCost = 18;
const cartStorageKey = "atelier-avenue-cart";
const curationNotes = [
  {
    title: "Refined Layers",
    copy: "Tailored coats, soft structure, and precise silhouettes for the new season.",
  },
  {
    title: "Quiet Luxury",
    copy: "Elevated essentials with clean lines, rich fabric stories, and understated finish.",
  },
  {
    title: "Fast Fulfillment",
    copy: "Premium packaging, tracked delivery, and a checkout flow that feels considered.",
  },
];

function currency(value) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}

function loadCart() {
  if (typeof window === "undefined") {
    return [];
  }

  try {
    const stored = window.localStorage.getItem(cartStorageKey);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}

function AppShell({ cartCount, onOpenCart, children }) {
  const location = useLocation();

  return (
    <div className="app-shell">
      <div className="page-shell">
        <header className="site-header">
          <Link to="/" className="brand-lockup">
            <span className="brand-mark">A</span>
            <div>
              <strong>Atelier Avenue</strong>
              <span>Modern Fashion House</span>
            </div>
          </Link>

          <nav className="site-nav">
            <Link className={location.pathname === "/" ? "nav-link active" : "nav-link"} to="/">
              Store
            </Link>
            <Link
              className={location.pathname.startsWith("/checkout") ? "nav-link active" : "nav-link"}
              to="/checkout"
            >
              Checkout
            </Link>
          </nav>

          <button className="header-cart" onClick={onOpenCart}>
            Bag
            <span>{cartCount}</span>
          </button>
        </header>

        {children}
      </div>
    </div>
  );
}

function ProductCard({ product, onOpen, onQuickAdd }) {
  return (
    <article className="product-card">
      <button className="product-image-button" onClick={() => onOpen(product.id)}>
        <img src={product.image} alt={product.name} className="product-image" />
        <span className="product-badge">{product.badge}</span>
      </button>

      <div className="product-copy">
        <div>
          <p className="product-meta">
            {product.audience} / {product.category}
          </p>
          <h3>{product.name}</h3>
          <p className="product-description">{product.description}</p>
        </div>
        <div className="product-footer">
          <strong>{currency(product.price)}</strong>
          <button className="text-button" onClick={() => onQuickAdd(product)}>
            Add to Bag
          </button>
        </div>
      </div>
    </article>
  );
}

function CartDrawer({ items, onClose, onCheckout, onChangeQty, subtotal }) {
  return (
    <aside className="cart-drawer">
      <div className="drawer-header">
        <div>
          <p className="section-kicker">Shopping Bag</p>
          <h2>Current Selection</h2>
        </div>
        <button className="close-button" onClick={onClose}>
          Close
        </button>
      </div>

      {items.length === 0 ? (
        <div className="cart-empty">
          <h3>Your bag is empty.</h3>
          <p>Add a few pieces to see your order summary here.</p>
        </div>
      ) : (
        <>
          <div className="cart-items">
            {items.map((item) => (
              <article key={`${item.id}-${item.selectedSize}`} className="cart-item">
                <img src={item.image} alt={item.name} className="cart-thumb" />
                <div className="cart-copy">
                  <p className="product-meta">
                    {item.category} / {item.color}
                  </p>
                  <h3>{item.name}</h3>
                  <p>Size {item.selectedSize}</p>
                  <strong>{currency(item.price * item.quantity)}</strong>
                </div>
                <div className="qty-controls">
                  <button onClick={() => onChangeQty(item, -1)}>-</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => onChangeQty(item, 1)}>+</button>
                </div>
              </article>
            ))}
          </div>

          <div className="cart-summary">
            <div className="summary-row">
              <span>Subtotal</span>
              <strong>{currency(subtotal)}</strong>
            </div>
            <div className="summary-row">
              <span>Shipping</span>
              <strong>{currency(shippingCost)}</strong>
            </div>
            <div className="summary-row total">
              <span>Total</span>
              <strong>{currency(subtotal + shippingCost)}</strong>
            </div>
            <button className="primary-button full-width" onClick={onCheckout}>
              Proceed to Checkout
            </button>
          </div>
        </>
      )}
    </aside>
  );
}

function StoreHome({
  cartItems,
  filteredProducts,
  searchTerm,
  selectedAudience,
  selectedCategory,
  sortBy,
  setSelectedAudience,
  setSelectedCategory,
  setSearchTerm,
  setSortBy,
  openProduct,
  addToCart,
  openCart,
  goToCheckout,
}) {
  return (
    <>
      <section className="hero-panel">
        <div className="hero-copy">
          <p className="section-kicker">Spring 2026 Collection</p>
          <h1>Luxury retail styling with a sharper digital experience.</h1>
          <p className="hero-text">
            Discover curated tailoring, understated essentials, and polished statement
            pieces presented in a storefront designed to feel premium from first
            impression to final checkout.
          </p>
          <div className="hero-actions">
            <a href="#catalog" className="primary-button">
              Shop Collection
            </a>
            <button className="secondary-button" onClick={goToCheckout}>
              View Checkout
            </button>
          </div>

          <div className="hero-metrics">
            <div>
              <strong>48h</strong>
              <span>Dispatch window</span>
            </div>
            <div>
              <strong>6</strong>
              <span>Signature pieces</span>
            </div>
            <div>
              <strong>4.9</strong>
              <span>Client satisfaction</span>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-image-stack">
            <img
              src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1200&q=80"
              alt="Editorial fashion look"
              className="hero-main-image"
            />
            <div className="floating-card">
              <p className="section-kicker">Featured Edit</p>
              <h2>Aurora Trench</h2>
              <p>Soft tailoring, premium drape, and a silhouette built for evening city wear.</p>
              <button className="text-button" onClick={() => openProduct("aurora-trench")}>
                Explore Product
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="curation-grid">
        {curationNotes.map((note) => (
          <article key={note.title} className="curation-card">
            <p className="section-kicker">Why It Works</p>
            <h3>{note.title}</h3>
            <p>{note.copy}</p>
          </article>
        ))}
      </section>

      <section className="catalog-shell" id="catalog">
        <div className="catalog-header">
          <div>
            <p className="section-kicker">Collection</p>
            <h2>Shop the full ready-to-wear selection.</h2>
          </div>
          <button className="secondary-button" onClick={openCart}>
            Open Bag ({cartItems.length})
          </button>
        </div>

        <div className="catalog-toolbar">
          <label className="field">
            <span>Search</span>
            <input
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              placeholder="Search by name, color, or category"
            />
          </label>
          <label className="field field-small">
            <span>Sort</span>
            <select value={sortBy} onChange={(event) => setSortBy(event.target.value)}>
              {sortOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="filter-groups">
          <div className="filter-row">
            <span className="filter-label">Audience</span>
            <div className="pill-group">
              {audienceFilters.map((filter) => (
                <button
                  key={filter}
                  className={selectedAudience === filter ? "filter-pill active" : "filter-pill"}
                  onClick={() => setSelectedAudience(filter)}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>
          <div className="filter-row">
            <span className="filter-label">Category</span>
            <div className="pill-group">
              {categoryFilters.map((filter) => (
                <button
                  key={filter}
                  className={selectedCategory === filter ? "filter-pill active" : "filter-pill"}
                  onClick={() => setSelectedCategory(filter)}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>
        </div>

        {filteredProducts.length === 0 ? (
          <section className="empty-state-panel">
            <h3>No pieces matched this search.</h3>
            <p>Adjust the filters or try a broader term to reopen the collection.</p>
          </section>
        ) : (
          <section className="product-grid">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onOpen={openProduct}
                onQuickAdd={(entry) => addToCart(entry, entry.size[0])}
              />
            ))}
          </section>
        )}
      </section>
    </>
  );
}

function ProductPage({ onAddToCart }) {
  const navigate = useNavigate();
  const { productId } = useParams();
  const product = products.find((entry) => entry.id === productId);
  const [selectedSize, setSelectedSize] = useState(product?.size[0] ?? "");

  useEffect(() => {
    setSelectedSize(product?.size[0] ?? "");
  }, [productId, product]);

  if (!product) {
    return <Navigate to="/" replace />;
  }

  return (
    <section className="product-page-layout">
      <div className="product-page-media">
        <img src={product.image} alt={product.name} className="product-page-image" />
      </div>

      <div className="product-page-copy">
        <p className="section-kicker">{product.badge}</p>
        <h1>{product.name}</h1>
        <p className="product-page-meta">
          {product.audience} / {product.category} / {product.color}
        </p>
        <strong className="price-tag">{currency(product.price)}</strong>
        <p className="product-page-description">{product.description}</p>

        <div className="size-panel">
          <span className="filter-label">Select Size</span>
          <div className="pill-group">
            {product.size.map((size) => (
              <button
                key={size}
                className={selectedSize === size ? "filter-pill active" : "filter-pill"}
                onClick={() => setSelectedSize(size)}
              >
                {size}
              </button>
            ))}
          </div>
        </div>

        <ul className="detail-list">
          {product.details.map((detail) => (
            <li key={detail}>{detail}</li>
          ))}
        </ul>

        <div className="product-page-actions">
          <button className="primary-button" onClick={() => onAddToCart(product, selectedSize)}>
            Add to Bag
          </button>
          <button className="secondary-button" onClick={() => navigate("/checkout")}>
            Checkout Now
          </button>
        </div>
      </div>
    </section>
  );
}

function CheckoutView({ items, subtotal, onCompleteOrder }) {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const total = subtotal + shippingCost;

  return (
    <section className="checkout-page">
      <div className="checkout-main">
        <div className="checkout-header">
          <div>
            <p className="section-kicker">Secure Checkout</p>
            <h1>Complete your order</h1>
          </div>
          <button className="secondary-button" onClick={() => navigate("/")}>
            Return to Store
          </button>
        </div>

        <div className="checkout-steps">
          {[1, 2, 3].map((value) => (
            <button
              key={value}
              className={value === step ? "step-pill active" : "step-pill"}
              onClick={() => setStep(value)}
            >
              Step {value}
            </button>
          ))}
        </div>

        {!orderPlaced ? (
          <div className="checkout-card">
            {step === 1 && (
              <form className="checkout-form">
                <h3>Delivery Details</h3>
                <div className="form-grid">
                  <input placeholder="First name" />
                  <input placeholder="Last name" />
                  <input placeholder="Email address" />
                  <input placeholder="Phone number" />
                  <input className="span-2" placeholder="Street address" />
                  <input placeholder="City" />
                  <input placeholder="Postal code" />
                </div>
                <button type="button" className="primary-button" onClick={() => setStep(2)}>
                  Continue
                </button>
              </form>
            )}

            {step === 2 && (
              <div className="checkout-form">
                <h3>Shipping Method</h3>
                <label className="choice-card">
                  <input type="radio" name="delivery" defaultChecked />
                  <div>
                    <strong>Express Courier</strong>
                    <p>Delivered in 2-4 business days with live tracking.</p>
                  </div>
                </label>
                <label className="choice-card">
                  <input type="radio" name="delivery" />
                  <div>
                    <strong>Studio Pickup</strong>
                    <p>Collect from our Johannesburg studio concierge desk.</p>
                  </div>
                </label>
                <button type="button" className="primary-button" onClick={() => setStep(3)}>
                  Continue
                </button>
              </div>
            )}

            {step === 3 && (
              <form className="checkout-form">
                <h3>Payment</h3>
                <div className="form-grid">
                  <input className="span-2" placeholder="Cardholder name" />
                  <input className="span-2" placeholder="Card number" />
                  <input placeholder="Expiry date" />
                  <input placeholder="Security code" />
                </div>
                <button
                  type="button"
                  className="primary-button"
                  onClick={() => {
                    setOrderPlaced(true);
                    onCompleteOrder();
                  }}
                >
                  Place Order
                </button>
              </form>
            )}
          </div>
        ) : (
          <div className="confirmation-card">
            <p className="section-kicker">Order Confirmed</p>
            <h2>Your order has been placed.</h2>
            <p>
              A confirmation email, receipt, and tracking sequence would continue from here
              in production.
            </p>
            <button className="primary-button" onClick={() => navigate("/")}>
              Continue Shopping
            </button>
          </div>
        )}
      </div>

      <aside className="checkout-sidebar">
        <p className="section-kicker">Order Summary</p>
        <h2>Review</h2>
        <div className="checkout-items">
          {items.map((item) => (
            <div key={`${item.id}-${item.selectedSize}`} className="summary-row">
              <span>
                {item.name} x{item.quantity}
              </span>
              <strong>{currency(item.price * item.quantity)}</strong>
            </div>
          ))}
        </div>
        <div className="summary-row">
          <span>Shipping</span>
          <strong>{currency(shippingCost)}</strong>
        </div>
        <div className="summary-row total">
          <span>Total</span>
          <strong>{currency(total)}</strong>
        </div>
      </aside>
    </section>
  );
}

export default function App() {
  const navigate = useNavigate();
  const [selectedAudience, setSelectedAudience] = useState("All");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("featured");
  const [cartItems, setCartItems] = useState(loadCart);
  const [cartOpen, setCartOpen] = useState(false);

  useEffect(() => {
    window.localStorage.setItem(cartStorageKey, JSON.stringify(cartItems));
  }, [cartItems]);

  const filteredProducts = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();
    const nextProducts = products.filter((product) => {
      const audienceMatch =
        selectedAudience === "All" || product.audience === selectedAudience;
      const categoryMatch =
        selectedCategory === "All" || product.category === selectedCategory;
      const searchMatch =
        query.length === 0 ||
        [product.name, product.category, product.color, product.audience]
          .join(" ")
          .toLowerCase()
          .includes(query);

      return audienceMatch && categoryMatch && searchMatch;
    });

    if (sortBy === "price-low") {
      nextProducts.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-high") {
      nextProducts.sort((a, b) => b.price - a.price);
    } else if (sortBy === "name") {
      nextProducts.sort((a, b) => a.name.localeCompare(b.name));
    }

    return nextProducts;
  }, [searchTerm, selectedAudience, selectedCategory, sortBy]);

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  function addToCart(product, forcedSize) {
    const sizeToUse = forcedSize || product.size[0];

    setCartItems((current) => {
      const existing = current.find(
        (item) => item.id === product.id && item.selectedSize === sizeToUse,
      );

      if (existing) {
        return current.map((item) =>
          item.id === product.id && item.selectedSize === sizeToUse
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }

      return [...current, { ...product, selectedSize: sizeToUse, quantity: 1 }];
    });

    setCartOpen(true);
  }

  function changeQuantity(targetItem, delta) {
    setCartItems((current) =>
      current
        .map((item) =>
          item.id === targetItem.id && item.selectedSize === targetItem.selectedSize
            ? { ...item, quantity: item.quantity + delta }
            : item,
        )
        .filter((item) => item.quantity > 0),
    );
  }

  return (
    <AppShell cartCount={cartItems.length} onOpenCart={() => setCartOpen(true)}>
      <Routes>
        <Route
          path="/"
          element={
            <StoreHome
              cartItems={cartItems}
              filteredProducts={filteredProducts}
              searchTerm={searchTerm}
              selectedAudience={selectedAudience}
              selectedCategory={selectedCategory}
              sortBy={sortBy}
              setSelectedAudience={setSelectedAudience}
              setSelectedCategory={setSelectedCategory}
              setSearchTerm={setSearchTerm}
              setSortBy={setSortBy}
              openProduct={(productId) => navigate(`/product/${productId}`)}
              addToCart={addToCart}
              openCart={() => setCartOpen(true)}
              goToCheckout={() => navigate("/checkout")}
            />
          }
        />
        <Route
          path="/product/:productId"
          element={<ProductPage onAddToCart={addToCart} />}
        />
        <Route
          path="/checkout"
          element={
            <CheckoutView
              items={cartItems}
              subtotal={subtotal}
              onCompleteOrder={() => setCartItems([])}
            />
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      {cartOpen && (
        <div className="drawer-overlay" onClick={() => setCartOpen(false)}>
          <div onClick={(event) => event.stopPropagation()}>
            <CartDrawer
              items={cartItems}
              onClose={() => setCartOpen(false)}
              onCheckout={() => {
                setCartOpen(false);
                navigate("/checkout");
              }}
              onChangeQty={changeQuantity}
              subtotal={subtotal}
            />
          </div>
        </div>
      )}
    </AppShell>
  );
}
