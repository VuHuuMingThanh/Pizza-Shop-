import { useState } from 'react';
import { Navbar, Container, Nav, Button } from 'react-bootstrap';

export default function AppNavbar({ cartCount, onCartOpen }) {
  const [scrolled, setScrolled] = useState(false);

  return (
    <Navbar expand="lg" className="navbar-pizza sticky-top py-2" data-bs-theme="dark">
      <Container>
        <Navbar.Brand href="#home" className="navbar-brand-text">
          🍕 PizzaHouse
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="main-nav" />
        <Navbar.Collapse id="main-nav">
          <Nav className="me-auto ms-lg-4 gap-1">
            <Nav.Link href="#home" className="nav-link-custom">Trang Chủ</Nav.Link>
            <Nav.Link href="#menu" className="nav-link-custom">Thực Đơn</Nav.Link>
            <Nav.Link href="#features" className="nav-link-custom">Dịch Vụ</Nav.Link>
            <Nav.Link href="#testimonials" className="nav-link-custom">Đánh Giá</Nav.Link>
            <Nav.Link href="#contact" className="nav-link-custom">Liên Hệ</Nav.Link>
          </Nav>
          <div className="d-flex align-items-center gap-3">
            <Button
              variant="outline-warning"
              size="sm"
              className="rounded-pill px-3 fw-semibold"
            >
              Đăng Nhập
            </Button>
            <div className="position-relative">
              <Button
                variant="warning"
                size="sm"
                className="rounded-pill px-3 fw-bold text-dark"
                onClick={onCartOpen}
              >
                🛒 Giỏ Hàng
                {cartCount > 0 && (
                  <span className="position-absolute badge rounded-pill cart-badge">
                    {cartCount}
                  </span>
                )}
              </Button>
            </div>
          </div>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
