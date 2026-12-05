import { useMemo, useState, type FormEvent } from 'react';
import {
  ArrowDownWideNarrow,
  ArrowUpDown,
  CheckCircle2,
  Heart,
  Minus,
  Package,
  Plus,
  RotateCcw,
  ShoppingBag,
  ShoppingCart,
  Tag,
  Trash2,
  X,
} from 'lucide-react';
import Modal from '@/components/Modal';
import { ToastContainer, useToasts } from '@/components/Toast';

type Category = 'Electronics' | 'Clothing' | 'Accessories' | 'Home';
type SortOrder = 'default' | 'low-to-high' | 'high-to-low';

interface Product {
  id: string;
  name: string;
  category: Category;
  price: number;
  stock: number;
  description: string;
  imageStyle: string;
}

interface CartItem {
  productId: string;
  quantity: number;
}

interface CheckoutDetails {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  pincode: string;
}

interface OrderSnapshot {
  id: string;
  items: Array<{ product: Product; quantity: number }>;
  subtotal: number;
  discount: number;
  total: number;
}

const ORIGINAL_PRODUCTS: Product[] = [
  { id: 'EL-1001', name: 'Wireless Noise-Cancelling Headphones', category: 'Electronics', price: 7999, stock: 12, description: 'Immersive sound for work and travel.', imageStyle: 'from-indigo-100 to-blue-50 text-indigo-600' },
  { id: 'EL-1002', name: 'Portable Bluetooth Speaker', category: 'Electronics', price: 3499, stock: 8, description: 'Pocket-sized sound, all-day battery.', imageStyle: 'from-cyan-100 to-sky-50 text-cyan-700' },
  { id: 'EL-1003', name: 'Smart Fitness Watch', category: 'Electronics', price: 6299, stock: 5, description: 'Track your activity and daily goals.', imageStyle: 'from-violet-100 to-purple-50 text-violet-700' },
  { id: 'EL-1004', name: 'USB-C Fast Charger', category: 'Electronics', price: 1299, stock: 0, description: 'Compact 30 W charger for your devices.', imageStyle: 'from-amber-100 to-orange-50 text-amber-700' },
  { id: 'CL-2001', name: 'Classic Cotton Crew T-Shirt', category: 'Clothing', price: 899, stock: 24, description: 'A soft everyday essential in a relaxed fit.', imageStyle: 'from-rose-100 to-pink-50 text-rose-600' },
  { id: 'CL-2002', name: 'Lightweight Denim Jacket', category: 'Clothing', price: 3299, stock: 7, description: 'An easy layer made for changing seasons.', imageStyle: 'from-blue-100 to-indigo-50 text-blue-700' },
  { id: 'CL-2003', name: 'Everyday Running Shoes', category: 'Clothing', price: 4599, stock: 9, description: 'Cushioned comfort for your daily miles.', imageStyle: 'from-lime-100 to-green-50 text-green-700' },
  { id: 'AC-3001', name: 'Minimalist Leather Wallet', category: 'Accessories', price: 1599, stock: 15, description: 'A slim profile with room for the essentials.', imageStyle: 'from-orange-100 to-amber-50 text-orange-700' },
  { id: 'AC-3002', name: 'Polarised Everyday Sunglasses', category: 'Accessories', price: 2199, stock: 6, description: 'Lightweight frames with UV protection.', imageStyle: 'from-slate-200 to-slate-50 text-slate-700' },
  { id: 'AC-3003', name: 'Canvas Weekender Bag', category: 'Accessories', price: 2899, stock: 4, description: 'A roomy carry-all for weekend escapes.', imageStyle: 'from-teal-100 to-emerald-50 text-teal-700' },
  { id: 'HM-4001', name: 'Ceramic Pour-Over Coffee Set', category: 'Home', price: 1899, stock: 10, description: 'A simple ritual for a better morning brew.', imageStyle: 'from-yellow-100 to-amber-50 text-yellow-700' },
  { id: 'HM-4002', name: 'Soft Knit Throw Blanket', category: 'Home', price: 2799, stock: 3, description: 'A cosy accent for your favourite corner.', imageStyle: 'from-fuchsia-100 to-pink-50 text-fuchsia-700' },
];

const INITIAL_CHECKOUT: CheckoutDetails = {
  fullName: '',
  email: '',
  phone: '',
  address: '',
  city: '',
  pincode: '',
};

const CATEGORY_OPTIONS: Category[] = ['Electronics', 'Clothing', 'Accessories', 'Home'];
const COUPONS: Record<string, number> = { SAVE10: 10, SAVE20: 20 };

function formatPrice(amount: number) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

function getCheckoutErrors(details: CheckoutDetails) {
  const errors: Partial<Record<keyof CheckoutDetails, string>> = {};
  if (!details.fullName.trim()) errors.fullName = 'Full name is required.';
  if (!details.email.trim()) {
    errors.email = 'Email is required.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(details.email.trim())) {
    errors.email = 'Enter a valid email address.';
  }
  if (!details.phone.trim()) {
    errors.phone = 'Phone number is required.';
  } else {
    const digits = details.phone.replace(/\D/g, '');
    if (!/^\+?[0-9\s()-]+$/.test(details.phone.trim()) || digits.length < 7 || digits.length > 15) {
      errors.phone = 'Enter a valid phone number (7–15 digits).';
    }
  }
  if (!details.address.trim()) errors.address = 'Address is required.';
  if (!details.city.trim()) errors.city = 'City is required.';
  if (!/^\d{6}$/.test(details.pincode.trim())) errors.pincode = 'Enter a valid 6-digit pincode.';
  return errors;
}

export default function EcommerceLab() {
  const { toasts, show, dismiss } = useToasts();
  const [products, setProducts] = useState<Product[]>(ORIGINAL_PRODUCTS);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [sortOrder, setSortOrder] = useState<SortOrder>('default');
  const [couponInput, setCouponInput] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);
  const [couponError, setCouponError] = useState('');
  const [cartError, setCartError] = useState('');
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [checkoutDetails, setCheckoutDetails] = useState(INITIAL_CHECKOUT);
  const [checkoutErrors, setCheckoutErrors] = useState<Partial<Record<keyof CheckoutDetails, string>>>({});
  const [order, setOrder] = useState<OrderSnapshot | null>(null);

  const filteredProducts = useMemo(() => {
    const query = search.trim().toLowerCase();
    const min = minPrice === '' ? null : Number(minPrice);
    const max = maxPrice === '' ? null : Number(maxPrice);
    const matches = products.filter((product) => {
      return (
        product.name.toLowerCase().includes(query) &&
        (category === 'all' || product.category === category) &&
        (min === null || product.price >= min) &&
        (max === null || product.price <= max)
      );
    });

    if (sortOrder === 'low-to-high') return matches.sort((a, b) => a.price - b.price);
    if (sortOrder === 'high-to-low') return matches.sort((a, b) => b.price - a.price);
    return matches;
  }, [category, maxPrice, minPrice, products, search, sortOrder]);

  const cartItems = useMemo(
    () =>
      cart.flatMap((item) => {
        const product = products.find((candidate) => candidate.id === item.productId);
        return product ? [{ product, quantity: item.quantity }] : [];
      }),
    [cart, products]
  );
  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
  const subtotal = cartItems.reduce((total, item) => total + item.product.price * item.quantity, 0);
  const discount = appliedCoupon ? Math.round((subtotal * COUPONS[appliedCoupon]) / 100) : 0;
  const total = subtotal - discount;

  const addToCart = (product: Product) => {
    if (product.stock < 1) {
      show('error', `${product.name} is out of stock.`);
      return;
    }
    const currentQuantity = cart.find((item) => item.productId === product.id)?.quantity ?? 0;
    if (currentQuantity >= product.stock) {
      show('warning', `Only ${product.stock} ${product.name} available in stock.`);
      return;
    }
    setCart((current) => {
      const existing = current.find((item) => item.productId === product.id);
      if (existing) {
        return current.map((item) =>
          item.productId === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...current, { productId: product.id, quantity: 1 }];
    });
    setCartError('');
    show('success', `${product.name} added to your cart.`);
  };

  const updateQuantity = (productId: string, value: number) => {
    const product = products.find((candidate) => candidate.id === productId);
    if (!product) return;
    if (!Number.isInteger(value) || value < 1) {
      setCartError('Quantity must be a whole number greater than zero.');
      return;
    }
    if (value > product.stock) {
      setCartError(`Only ${product.stock} ${product.name} available in stock.`);
      return;
    }
    setCart((current) => current.map((item) => item.productId === productId ? { ...item, quantity: value } : item));
    setCartError('');
  };

  const removeFromCart = (productId: string) => {
    setCart((current) => current.filter((item) => item.productId !== productId));
    setCartError('');
  };

  const applyCoupon = () => {
    const code = couponInput.trim().toUpperCase();
    if (!code) {
      setCouponError('Enter a coupon code.');
      return;
    }
    if (appliedCoupon) {
      setCouponError('A coupon is already applied. Remove it before applying another.');
      return;
    }
    if (cart.length === 0) {
      setCouponError('Add a product to your cart before applying a coupon.');
      return;
    }
    if (!COUPONS[code]) {
      setCouponError('Invalid coupon code. Try SAVE10 or SAVE20.');
      return;
    }
    setAppliedCoupon(code);
    setCouponError('');
    show('success', `${code} applied: ${COUPONS[code]}% off.`);
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
    setCouponInput('');
    setCouponError('');
  };

  const openCheckout = () => {
    if (cart.length === 0) {
      setCartError('Your cart is empty. Add a product before checkout.');
      return;
    }
    const unavailableItem = cartItems.find(({ product, quantity }) => product.stock < 1 || quantity > product.stock);
    if (unavailableItem) {
      setCartError(`${unavailableItem.product.name} is out of stock or exceeds available stock.`);
      return;
    }
    setCartError('');
    setCheckoutErrors({});
    setCheckoutOpen(true);
  };

  const placeOrder = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const errors = getCheckoutErrors(checkoutDetails);
    if (Object.keys(errors).length > 0) {
      setCheckoutErrors(errors);
      return;
    }
    const unavailableItem = cartItems.find(({ product, quantity }) => product.stock < 1 || !Number.isInteger(quantity) || quantity < 1 || quantity > product.stock);
    if (cartItems.length === 0 || unavailableItem) {
      setCartError(
        unavailableItem
          ? `${unavailableItem.product.name} is out of stock or has an invalid quantity.`
          : 'Your cart is empty. Add a product before checkout.'
      );
      setCheckoutOpen(false);
      return;
    }

    const orderId = `GT-${Date.now().toString(36).toUpperCase()}-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrder({ id: orderId, items: cartItems, subtotal, discount, total });
    setProducts((current) =>
      current.map((product) => {
        const purchased = cartItems.find((item) => item.product.id === product.id);
        return purchased ? { ...product, stock: product.stock - purchased.quantity } : product;
      })
    );
    setCart([]);
    setAppliedCoupon(null);
    setCouponInput('');
    setCouponError('');
    setCartError('');
    setCheckoutDetails(INITIAL_CHECKOUT);
    setCheckoutErrors({});
    setCheckoutOpen(false);
    show('success', `Order ${orderId} placed successfully.`);
  };

  const resetFilters = () => {
    setSearch('');
    setCategory('all');
    setMinPrice('');
    setMaxPrice('');
    setSortOrder('default');
  };

  const resetDemo = () => {
    setProducts(ORIGINAL_PRODUCTS);
    setCart([]);
    removeCoupon();
    resetFilters();
    setCartError('');
    setOrder(null);
    setCheckoutOpen(false);
    setCheckoutDetails(INITIAL_CHECKOUT);
    setCheckoutErrors({});
    show('info', 'Demo data has been reset.');
  };

  const updateCheckoutField = (field: keyof CheckoutDetails, value: string) => {
    setCheckoutDetails((current) => ({ ...current, [field]: value }));
    setCheckoutErrors((current) => ({ ...current, [field]: undefined }));
  };

  return (
    <div className="space-y-8" data-testid="ecommerce-lab-page">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-blue-700">
            <ShoppingBag className="h-4 w-4" />
            QA Automation Playground
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">E-commerce Lab</h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
            Browse a demo storefront, practise cart flows, try coupon codes and complete a local-only checkout.
          </p>
        </div>
        <button
          type="button"
          data-testid="reset-demo-data"
          onClick={resetDemo}
          className="inline-flex items-center justify-center gap-2 self-start rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50 sm:self-auto"
        >
          <RotateCcw className="h-4 w-4" />
          Reset Demo Data
        </button>
      </header>

      {order && (
        <section
          className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5 sm:p-6"
          data-testid="order-success-message"
          role="status"
          aria-live="polite"
        >
          <div className="flex items-start gap-3">
            <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-emerald-600" />
            <div className="min-w-0 flex-1">
              <h2 className="text-lg font-bold text-emerald-900">Order confirmed!</h2>
              <p className="mt-1 text-sm text-emerald-800">Demo order ID: <span className="font-bold">{order.id}</span></p>
              <p className="mt-1 text-sm text-emerald-800">No payment was collected. This order is stored only for this demo session.</p>
              <div className="mt-4 overflow-x-auto rounded-xl border border-emerald-200 bg-white">
                <table className="w-full min-w-[440px] text-left text-sm">
                  <thead className="bg-emerald-50 text-xs uppercase tracking-wide text-emerald-900">
                    <tr>
                      <th className="px-4 py-2.5 font-semibold">Product</th>
                      <th className="px-4 py-2.5 font-semibold">Quantity</th>
                      <th className="px-4 py-2.5 text-right font-semibold">Unit price</th>
                      <th className="px-4 py-2.5 text-right font-semibold">Subtotal</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-slate-700">
                    {order.items.map(({ product, quantity }) => (
                      <tr key={product.id}>
                        <td className="px-4 py-2.5 font-medium">{product.name}</td>
                        <td className="px-4 py-2.5">{quantity}</td>
                        <td className="px-4 py-2.5 text-right">{formatPrice(product.price)}</td>
                        <td className="px-4 py-2.5 text-right">{formatPrice(product.price * quantity)}</td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot className="border-t border-slate-200 text-sm">
                    <tr><th colSpan={3} className="px-4 pt-3 text-left font-medium text-slate-600">Subtotal</th><td className="px-4 pt-3 text-right">{formatPrice(order.subtotal)}</td></tr>
                    <tr><th colSpan={3} className="px-4 py-1 text-left font-medium text-slate-600">Discount</th><td className="px-4 py-1 text-right text-emerald-700">−{formatPrice(order.discount)}</td></tr>
                    <tr><th colSpan={3} className="px-4 pb-3 pt-1 text-left font-bold text-slate-900">Final total</th><td className="px-4 pb-3 pt-1 text-right font-bold text-slate-900">{formatPrice(order.total)}</td></tr>
                  </tfoot>
                </table>
              </div>
            </div>
            <button type="button" onClick={() => setOrder(null)} aria-label="Dismiss order confirmation" className="rounded-lg p-1 text-emerald-700 hover:bg-emerald-100">
              <X className="h-5 w-5" />
            </button>
          </div>
        </section>
      )}

      <div className="grid items-start gap-7 xl:grid-cols-[minmax(0,1fr)_340px]">
        <section className="min-w-0 space-y-5" aria-labelledby="products-heading">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 id="products-heading" className="text-xl font-bold text-slate-900">Shop products</h2>
              <p className="mt-1 text-sm text-slate-500">{filteredProducts.length} of {products.length} products</p>
            </div>
            <button type="button" onClick={resetFilters} className="text-sm font-semibold text-blue-700 hover:text-blue-800">
              Reset Filters
            </button>
          </div>

          <div className="grid gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4 sm:grid-cols-2 xl:grid-cols-4">
            <div className="sm:col-span-2 xl:col-span-1">
              <label htmlFor="product-search" className="mb-1.5 block text-xs font-semibold text-slate-600">Search products</label>
              <input
                id="product-search"
                data-testid="product-search"
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search by name"
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>
            <div>
              <label htmlFor="category-filter" className="mb-1.5 block text-xs font-semibold text-slate-600">Category</label>
              <select
                id="category-filter"
                data-testid="category-filter"
                value={category}
                onChange={(event) => setCategory(event.target.value)}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              >
                <option value="all">All categories</option>
                {CATEGORY_OPTIONS.map((option) => <option key={option} value={option}>{option}</option>)}
              </select>
            </div>
            <div>
              <span className="mb-1.5 block text-xs font-semibold text-slate-600">Price range (₹)</span>
              <div className="flex gap-2">
                <label className="sr-only" htmlFor="min-price">Minimum price</label>
                <input id="min-price" type="number" min="0" value={minPrice} onChange={(event) => setMinPrice(event.target.value)} placeholder="Min" className="w-1/2 min-w-0 rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100" />
                <label className="sr-only" htmlFor="max-price">Maximum price</label>
                <input id="max-price" type="number" min="0" value={maxPrice} onChange={(event) => setMaxPrice(event.target.value)} placeholder="Max" className="w-1/2 min-w-0 rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100" />
              </div>
            </div>
            <div>
              <label htmlFor="price-sort" className="mb-1.5 block text-xs font-semibold text-slate-600">Sort by price</label>
              <select
                id="price-sort"
                data-testid="price-sort"
                value={sortOrder}
                onChange={(event) => setSortOrder(event.target.value as SortOrder)}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              >
                <option value="default">Featured</option>
                <option value="low-to-high">Price: low to high</option>
                <option value="high-to-low">Price: high to low</option>
              </select>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 2xl:grid-cols-3" data-testid="product-list">
            {filteredProducts.map((product) => (
              <article key={product.id} className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md" data-testid="product-card">
                <div className={`relative flex h-36 items-center justify-center bg-gradient-to-br ${product.imageStyle}`}>
                  <Package className="h-14 w-14" strokeWidth={1.4} aria-hidden="true" />
                  <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-semibold text-slate-600">{product.category}</span>
                  {product.stock === 0 && <span className="absolute right-3 top-3 rounded-full bg-red-100 px-2.5 py-1 text-[11px] font-bold text-red-700">Out of stock</span>}
                </div>
                <div className="flex flex-1 flex-col p-4">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">ID: {product.id}</p>
                  <h3 className="mt-1.5 min-h-10 text-sm font-bold leading-5 text-slate-900">{product.name}</h3>
                  <p className="mt-1.5 min-h-10 text-xs leading-5 text-slate-500">{product.description}</p>
                  <div className="mt-3 flex items-center justify-between gap-2">
                    <span className="text-lg font-bold text-slate-900">{formatPrice(product.price)}</span>
                    <span className={`text-xs font-medium ${product.stock > 0 ? 'text-emerald-700' : 'text-red-600'}`}>
                      {product.stock > 0 ? `${product.stock} in stock` : 'Unavailable'}
                    </span>
                  </div>
                  <button
                    type="button"
                    data-testid="add-to-cart-button"
                    disabled={product.stock === 0}
                    onClick={() => addToCart(product)}
                    className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-3 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-300"
                  >
                    <ShoppingCart className="h-4 w-4" />
                    {product.stock === 0 ? 'Out of stock' : 'Add to cart'}
                  </button>
                </div>
              </article>
            ))}
            {filteredProducts.length === 0 && (
              <div className="col-span-full rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-6 py-12 text-center" role="status">
                <Package className="mx-auto h-9 w-9 text-slate-400" />
                <h3 className="mt-3 font-semibold text-slate-800">No products found</h3>
                <p className="mt-1 text-sm text-slate-500">Try changing your search or filters.</p>
                <button type="button" onClick={resetFilters} className="mt-4 text-sm font-semibold text-blue-700 hover:text-blue-800">Reset Filters</button>
              </div>
            )}
          </div>
        </section>

        <aside className="space-y-4 xl:sticky xl:top-6" aria-label="Shopping cart">
          <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm" data-testid="cart-container">
            <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
              <div className="flex items-center gap-2.5">
                <ShoppingCart className="h-5 w-5 text-blue-700" />
                <h2 className="text-base font-bold text-slate-900">Your cart</h2>
              </div>
              <span className="rounded-full bg-blue-50 px-2.5 py-1 text-xs font-bold text-blue-700" aria-label={`${cartCount} items in cart`}>
                {cartCount} {cartCount === 1 ? 'item' : 'items'}
              </span>
            </div>

            {cartError && <p className="mx-5 mt-4 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs leading-5 text-amber-800" role="alert">{cartError}</p>}

            {cartItems.length === 0 ? (
              <div className="px-5 py-9 text-center">
                <ShoppingBag className="mx-auto h-9 w-9 text-slate-300" />
                <p className="mt-3 text-sm font-semibold text-slate-700">Your cart is empty</p>
                <p className="mt-1 text-xs text-slate-500">Add a product to get started.</p>
              </div>
            ) : (
              <ul className="divide-y divide-slate-100">
                {cartItems.map(({ product, quantity }) => (
                  <li key={product.id} className="px-5 py-4" data-testid="cart-item">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-sm font-semibold leading-5 text-slate-900">{product.name}</p>
                        <p className="mt-1 text-xs text-slate-500">{formatPrice(product.price)} each</p>
                      </div>
                      <button type="button" data-testid="remove-cart-item" onClick={() => removeFromCart(product.id)} aria-label={`Remove ${product.name} from cart`} className="rounded-md p-1 text-slate-400 hover:bg-red-50 hover:text-red-600">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <div className="mt-3 flex items-center justify-between">
                      <div className="inline-flex items-center rounded-lg border border-slate-200">
                        <button type="button" data-testid="decrease-quantity" onClick={() => updateQuantity(product.id, quantity - 1)} disabled={quantity <= 1} aria-label={`Decrease ${product.name} quantity`} className="rounded-l-lg p-2 text-slate-600 hover:bg-slate-50 disabled:cursor-not-allowed disabled:text-slate-300">
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <label className="sr-only" htmlFor={`quantity-${product.id}`}>{product.name} quantity</label>
                        <input
                          id={`quantity-${product.id}`}
                          type="number"
                          min="1"
                          max={product.stock}
                          value={quantity}
                          onChange={(event) => updateQuantity(product.id, Number(event.target.value))}
                          aria-label={`${product.name} quantity`}
                          className="w-10 border-x border-slate-200 py-1.5 text-center text-sm font-semibold text-slate-800 outline-none"
                        />
                        <button type="button" data-testid="increase-quantity" onClick={() => updateQuantity(product.id, quantity + 1)} disabled={quantity >= product.stock} aria-label={`Increase ${product.name} quantity`} className="rounded-r-lg p-2 text-slate-600 hover:bg-slate-50 disabled:cursor-not-allowed disabled:text-slate-300">
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <span className="text-sm font-bold text-slate-900">{formatPrice(product.price * quantity)}</span>
                    </div>
                  </li>
                ))}
              </ul>
            )}

            <div className="border-t border-slate-100 px-5 py-4">
              <label htmlFor="coupon-input" className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-slate-700">
                <Tag className="h-3.5 w-3.5" /> Demo coupon
              </label>
              <div className="flex gap-2">
                <input
                  id="coupon-input"
                  data-testid="coupon-input"
                  value={couponInput}
                  onChange={(event) => { setCouponInput(event.target.value); setCouponError(''); }}
                  disabled={Boolean(appliedCoupon)}
                  placeholder="Try SAVE10 or SAVE20"
                  className="min-w-0 flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm uppercase outline-none placeholder:normal-case placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 disabled:bg-slate-100"
                />
                <button type="button" data-testid="apply-coupon-button" onClick={applyCoupon} disabled={Boolean(appliedCoupon)} className="rounded-lg border border-slate-300 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50">
                  Apply
                </button>
              </div>
              {couponError && <p className="mt-2 text-xs text-red-600" role="alert">{couponError}</p>}
              {appliedCoupon && (
                <div className="mt-2 flex items-center justify-between rounded-lg bg-emerald-50 px-3 py-2 text-xs text-emerald-800">
                  <span><span className="font-bold">{appliedCoupon}</span> · {COUPONS[appliedCoupon]}% off</span>
                  <button type="button" onClick={removeCoupon} className="font-semibold underline underline-offset-2">Remove</button>
                </div>
              )}
              <p className="mt-2 flex items-center gap-1 text-[11px] text-slate-400"><Heart className="h-3 w-3" /> Demo codes: SAVE10 and SAVE20</p>
            </div>

            <div className="space-y-2 border-t border-slate-100 bg-slate-50/70 px-5 py-4 text-sm">
              <div className="flex justify-between text-slate-600"><span>Subtotal</span><span>{formatPrice(subtotal)}</span></div>
              <div className="flex justify-between text-slate-600"><span>Discount</span><span className={discount > 0 ? 'font-medium text-emerald-700' : ''}>−{formatPrice(discount)}</span></div>
              <div className="flex justify-between border-t border-slate-200 pt-2 text-base font-bold text-slate-900"><span>Total</span><span>{formatPrice(total)}</span></div>
              <button type="button" data-testid="checkout-button" onClick={openCheckout} className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-3 text-sm font-bold text-white transition hover:bg-blue-700">
                Continue to checkout <ArrowDownWideNarrow className="h-4 w-4 rotate-[-90deg]" />
              </button>
              <p className="pt-1 text-center text-[11px] text-slate-400">Demo checkout only · No payment details required</p>
            </div>
          </section>
        </aside>
      </div>

      <Modal
        open={checkoutOpen}
        title="Complete your order"
        description="Enter demo delivery details to place a local sample order. No payment is collected."
        onClose={() => setCheckoutOpen(false)}
        testId="checkout-form"
        footer={
          <button type="submit" form="checkout-details-form" data-testid="place-order-button" className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700">
            Place demo order <ArrowUpDown className="h-4 w-4 rotate-90" />
          </button>
        }
      >
        <form id="checkout-details-form" onSubmit={placeOrder} noValidate className="max-h-[65vh] space-y-3 overflow-y-auto pr-1">
          <CheckoutField label="Full Name" name="fullName" value={checkoutDetails.fullName} error={checkoutErrors.fullName} onChange={updateCheckoutField} autoComplete="name" />
          <div className="grid gap-3 sm:grid-cols-2">
            <CheckoutField label="Email" name="email" type="email" value={checkoutDetails.email} error={checkoutErrors.email} onChange={updateCheckoutField} autoComplete="email" />
            <CheckoutField label="Phone" name="phone" type="tel" value={checkoutDetails.phone} error={checkoutErrors.phone} onChange={updateCheckoutField} autoComplete="tel" />
          </div>
          <CheckoutField label="Address" name="address" value={checkoutDetails.address} error={checkoutErrors.address} onChange={updateCheckoutField} autoComplete="street-address" />
          <div className="grid gap-3 sm:grid-cols-2">
            <CheckoutField label="City" name="city" value={checkoutDetails.city} error={checkoutErrors.city} onChange={updateCheckoutField} autoComplete="address-level2" />
            <CheckoutField label="Pincode" name="pincode" value={checkoutDetails.pincode} error={checkoutErrors.pincode} onChange={updateCheckoutField} autoComplete="postal-code" inputMode="numeric" maxLength={6} />
          </div>
          <div className="rounded-lg bg-blue-50 px-3 py-2 text-xs leading-5 text-blue-800">Order total: <span className="font-bold">{formatPrice(total)}</span>. This demo does not request or process payment information.</div>
        </form>
      </Modal>

      <ToastContainer toasts={toasts} onDismiss={dismiss} />
    </div>
  );
}

function CheckoutField({
  label,
  name,
  value,
  error,
  onChange,
  type = 'text',
  ...inputProps
}: {
  label: string;
  name: keyof CheckoutDetails;
  value: string;
  error?: string;
  onChange: (field: keyof CheckoutDetails, value: string) => void;
  type?: string;
} & Omit<React.InputHTMLAttributes<HTMLInputElement>, 'name' | 'value' | 'onChange'>) {
  const id = `checkout-${name}`;
  return (
    <div>
      <label htmlFor={id} className="mb-1 block text-xs font-semibold text-slate-700">{label}</label>
      <input
        id={id}
        name={name}
        type={type}
        value={value}
        onChange={(event) => onChange(name, event.target.value)}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`w-full rounded-lg border px-3 py-2 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:ring-2 ${error ? 'border-red-300 focus:border-red-500 focus:ring-red-100' : 'border-slate-300 focus:border-blue-500 focus:ring-blue-100'}`}
        {...inputProps}
      />
      {error && <p id={`${id}-error`} className="mt-1 text-xs text-red-600" role="alert">{error}</p>}
    </div>
  );
}
