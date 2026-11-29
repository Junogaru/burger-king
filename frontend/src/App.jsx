import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Booking from './components/Booking';
import About from './components/About';
import Features from './components/Features';
import Food from './components/Food';
import MenuSection from './components/MenuSection';
import MyOrders from './components/MyOrders';
import Team from './components/Team';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Blog from './components/Blog';
import Footer from './components/Footer';
import BackToTop from './components/BackToTop';
import CartButton from './components/CartButton';
import OrderModal from './components/OrderModal';
import { getProducts, createOrder, getOrders, updateOrder, deleteOrder } from './api';
import { getOrderIds, saveOrderIds, addOrderId, removeOrderId } from './myOrders';

const MAX_QTY = 20;

export default function App() {
  // Menú (solo lectura)
  const [products, setProducts] = useState([]);
  const [productsLoading, setProductsLoading] = useState(true);
  const [productsError, setProductsError] = useState('');

  // Carrito: productos que el cliente va agregando antes de confirmar
  const [cart, setCart] = useState([]);

  // Pedidos de este visitante
  const [orders, setOrders] = useState([]);
  const [ordersLoading, setOrdersLoading] = useState(() => getOrderIds().length > 0);
  const [ordersError, setOrdersError] = useState('');

  // modal: null = cerrado | { order: null } = crear pedido | { order: {...} } = editar pedido
  const [modal, setModal] = useState(null);

  // Al cargar la página: pedimos el menú y los pedidos que este navegador ya hizo
  useEffect(() => {
    getProducts()
      .then(setProducts)
      .catch((err) => setProductsError(err.message))
      .finally(() => setProductsLoading(false));

    const ids = getOrderIds();
    if (ids.length > 0) {
      getOrders(ids)
        .then((list) => {
          setOrders(list);
          saveOrderIds(list.map((o) => o.id)); // olvida los que ya no existen en la base de datos
        })
        .catch((err) => setOrdersError(err.message))
        .finally(() => setOrdersLoading(false));
    }
  }, []);

  // Agrega un producto al carrito (si ya estaba, suma 1 a la cantidad)
  function addToCart(product) {
    const existing = cart.find((i) => i.product_id === product.id);
    if (existing) {
      setCart(cart.map((i) =>
        i.product_id === product.id ? { ...i, quantity: Math.min(MAX_QTY, i.quantity + 1) } : i
      ));
    } else {
      setCart([...cart, { product_id: product.id, name: product.name, price: Number(product.price), quantity: 1 }]);
    }
  }

  // CREATE: confirmar el pedido
  async function handleCreate(payload) {
    const order = await createOrder(payload);
    addOrderId(order.id);        // recordamos que este pedido es de este navegador
    setOrders([order, ...orders]);
    setCart([]);
    setModal(null);
    window.location.hash = '#pedidos';
  }

  // UPDATE: guardar los cambios de un pedido pendiente
  async function handleUpdate(payload) {
    const updated = await updateOrder(modal.order.id, payload);
    setOrders(orders.map((o) => (o.id === updated.id ? updated : o)));
    setModal(null);
  }

  // DELETE: cancelar un pedido pendiente
  async function handleDelete(order) {
    if (!window.confirm(`¿Cancelar el pedido #${order.id.slice(0, 6).toUpperCase()}?`)) return;
    try {
      await deleteOrder(order.id);
      removeOrderId(order.id);
      setOrders(orders.filter((o) => o.id !== order.id));
    } catch (err) {
      setOrdersError(err.message);
    }
  }

  // La página completa: cada sección es un componente
  return (
    <>
      <Navbar />
      <Hero />
      <Booking />
      <About />
      <Features />
      <Food />
      <MenuSection
        products={products}
        loading={productsLoading}
        error={productsError}
        onAdd={addToCart}
      />
      <MyOrders
        orders={orders}
        loading={ordersLoading}
        error={ordersError}
        onEdit={(order) => setModal({ order })}
        onDelete={handleDelete}
      />
      <Team />
      <Testimonials />
      <Contact />
      <Blog />
      <Footer />
      <BackToTop />
      <CartButton items={cart} onOpen={() => setModal({ order: null })} />

      {modal && (
        <OrderModal
          key={modal.order?.id ?? 'nuevo'}
          title={modal.order ? 'Editar pedido' : 'Confirmar pedido'}
          submitLabel={modal.order ? 'Guardar cambios' : 'Confirmar pedido'}
          initialItems={modal.order ? modal.order.items : cart}
          initialForm={modal.order}
          onSave={modal.order ? handleUpdate : handleCreate}
          onClose={() => setModal(null)}
        />
      )}
    </>
  );
}
