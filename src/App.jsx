import { useState, useCallback } from 'react';
import { Toast, ToastContainer, Modal, Button } from 'react-bootstrap';

import AppNavbar from './components/AppNavbar';
import HeroSection from './components/HeroSection';
import MenuSection from './components/MenuSection';
import FeaturesSection from './components/FeaturesSection';
import TestimonialsSection from './components/TestimonialsSection';
import CartOffcanvas from './components/CartOffcanvas';
import PizzaModal from './components/PizzaModal';
import Footer from './components/Footer';

export default function App() {
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);
  const [toast, setToast] = useState({ show: false, message: '', emoji: '' });
  const [selectedPizza, setSelectedPizza] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [showOrderSuccess, setShowOrderSuccess] = useState(false);

  // Add to cart
  const handleAddToCart = useCallback((pizza) => {
    setCart(prev => {
      const exists = prev.find(i => i.id === pizza.id);
      if (exists) return prev.map(i => i.id === pizza.id ? { ...i, qty: i.qty + 1 } : i);
      return [...prev, { ...pizza, qty: 1 }];
    });
    setToast({ show: true, message: `Đã thêm "${pizza.name}" vào giỏ!`, emoji: pizza.emoji });
  }, []);

  const handleIncrease = (id) =>
    setCart(prev => prev.map(i => i.id === id ? { ...i, qty: i.qty + 1 } : i));

  const handleDecrease = (id) =>
    setCart(prev => prev.map(i => i.id === id ? { ...i, qty: i.qty - 1 } : i).filter(i => i.qty > 0));

  const handleRemove = (id) =>
    setCart(prev => prev.filter(i => i.id !== id));

  const handleCheckout = () => {
    setShowCart(false);
    setShowOrderSuccess(true);
    setCart([]);
  };

  const handleViewDetail = (pizza) => {
    setSelectedPizza(pizza);
    setShowModal(true);
  };

  const cartCount = cart.reduce((s, i) => s + i.qty, 0);

  return (
    <>
      {/* Promo Banner */}
      <div className="promo-banner">
        🎉 KHAI TRƯƠNG – Miễn phí giao hàng cho đơn đầu tiên! Nhập code: <strong>PIZZA2024</strong>
      </div>

      <AppNavbar cartCount={cartCount} onCartOpen={() => setShowCart(true)} />

      <main>
        <HeroSection onOrderNow={() => document.getElementById('menu').scrollIntoView({ behavior: 'smooth' })} />
        <MenuSection onAddToCart={handleAddToCart} onViewDetail={handleViewDetail} />
        <FeaturesSection />
        <TestimonialsSection />
      </main>

      <Footer />

      {/* Cart */}
      <CartOffcanvas
        show={showCart}
        onHide={() => setShowCart(false)}
        items={cart}
        onIncrease={handleIncrease}
        onDecrease={handleDecrease}
        onRemove={handleRemove}
        onCheckout={handleCheckout}
      />

      {/* Pizza Detail Modal */}
      <PizzaModal
        pizza={selectedPizza}
        show={showModal}
        onHide={() => setShowModal(false)}
        onAddToCart={handleAddToCart}
      />

      {/* Order Success Modal */}
      <Modal show={showOrderSuccess} onHide={() => setShowOrderSuccess(false)} centered>
        <Modal.Body className="text-center py-5">
          <div style={{ fontSize: '5rem' }}>🎉</div>
          <h4 className="fw-bold mt-3">Đặt Hàng Thành Công!</h4>
          <p className="text-muted">
            Cảm ơn bạn đã đặt hàng tại PizzaHouse! Pizza sẽ được giao trong <strong>30 phút</strong>.
          </p>
          <p className="text-muted small">Mã đơn hàng: <strong>#PH{Math.floor(Math.random() * 90000) + 10000}</strong></p>
          <Button variant="danger" className="rounded-pill px-5 mt-2" onClick={() => setShowOrderSuccess(false)}>
            Tuyệt vời! 🍕
          </Button>
        </Modal.Body>
      </Modal>

      {/* Toast notifications */}
      <ToastContainer position="bottom-end" className="p-3" style={{ zIndex: 9999 }}>
        <Toast
          show={toast.show}
          onClose={() => setToast(t => ({ ...t, show: false }))}
          delay={3000}
          autohide
          bg="dark"
          className="custom-toast"
        >
          <Toast.Body className="text-white d-flex align-items-center gap-2">
            <span style={{ fontSize: '1.4rem' }}>{toast.emoji}</span>
            <span>{toast.message}</span>
          </Toast.Body>
        </Toast>
      </ToastContainer>
    </>
  );
}
