import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Booking from './components/Booking';
import About from './components/About';
import Features from './components/Features';
import Food from './components/Food';
import MenuSection from './components/MenuSection';
import Team from './components/Team';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Blog from './components/Blog';
import Footer from './components/Footer';
import BackToTop from './components/BackToTop';
import ProductModal from './components/ProductModal';
import { getProducts, createProduct, updateProduct, deleteProduct } from './api';

export default function App() {
  const [products, setProducts] = useState([]);   // lista que viene del backend
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  // modal: null = cerrado | { product: null } = crear | { product: {...} } = editar
  const [modal, setModal] = useState(null);

  // READ: al cargar la página pedimos los productos al backend
  useEffect(() => {
    getProducts()
      .then(setProducts)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  // CREATE o UPDATE, según si el modal trae un producto o no
  async function handleSave(form) {
    if (modal.product) {
      const updated = await updateProduct(modal.product.id, form);
      setProducts(products.map((p) => (p.id === updated.id ? updated : p)));
    } else {
      const created = await createProduct(form);
      setProducts([...products, created]);
    }
    setModal(null);
  }

  // DELETE: pedimos confirmación y luego quitamos el producto de la lista
  async function handleDelete(product) {
    if (!window.confirm(`¿Eliminar "${product.name}"?`)) return;
    try {
      await deleteProduct(product.id);
      setProducts(products.filter((p) => p.id !== product.id));
    } catch (err) {
      setError(err.message);
    }
  }

  // La página completa: cada sección es un componente, en el mismo orden de la plantilla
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
        loading={loading}
        error={error}
        onNew={() => setModal({ product: null })}
        onEdit={(product) => setModal({ product })}
        onDelete={handleDelete}
      />
      <Team />
      <Testimonials />
      <Contact />
      <Blog />
      <Footer />
      <BackToTop />

      {modal && (
        <ProductModal
          key={modal.product?.id ?? 'nuevo'}
          product={modal.product}
          onSave={handleSave}
          onClose={() => setModal(null)}
        />
      )}
    </>
  );
}
