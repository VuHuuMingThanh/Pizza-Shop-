import { Button, Container, Row, Col } from 'react-bootstrap';

export default function HeroSection({ onOrderNow }) {
  return (
    <section className="hero-section" id="home">
      <Container>
        <Row className="align-items-center gy-5">
          <Col lg={6} className="text-lg-start text-center">
            <p className="text-warning fw-semibold mb-2" style={{ letterSpacing: '2px', fontSize: '0.85rem', textTransform: 'uppercase' }}>
              🔥 Ưu đãi hôm nay – Giảm 20% đơn đầu tiên
            </p>
            <h1 className="hero-title mb-3">
              Pizza Ngon<br />
              <span>Giao Nhanh</span><br />
              Tận Cửa Nhà
            </h1>
            <p className="hero-subtitle mb-4">
              Hơn 20 loại pizza thủ công, nguyên liệu nhập khẩu cao cấp. 
              Giao hàng trong vòng 30 phút hoặc miễn phí.
            </p>
            <div className="d-flex gap-3 justify-content-lg-start justify-content-center flex-wrap">
              <Button className="btn-order-now" size="lg" onClick={onOrderNow}>
                🍕 Đặt Ngay
              </Button>
              <Button
                variant="outline-light"
                size="lg"
                className="rounded-pill px-4"
                href="#menu"
              >
                Xem Thực Đơn →
              </Button>
            </div>

            {/* Stats */}
            <Row className="mt-5 g-0">
              {[
                { number: '50K+', label: 'Khách hàng' },
                { number: '4.9★', label: 'Đánh giá' },
                { number: '30 phút', label: 'Giao hàng' },
              ].map((s, i) => (
                <Col key={i} xs={4} className="stat-box">
                  {i > 0 && <div className="border-start border-secondary" style={{ position: 'absolute', height: '50%', marginTop: '10px' }} />}
                  <div className="stat-number">{s.number}</div>
                  <div className="stat-label">{s.label}</div>
                </Col>
              ))}
            </Row>
          </Col>

          <Col lg={6} className="text-center">
            <span className="hero-pizza-emoji" role="img" aria-label="pizza">🍕</span>
            <div className="d-flex justify-content-center gap-3 mt-3 flex-wrap">
              {['🍅 Cà chua tươi', '🧀 Phô mai Ý', '🌿 Nguyên liệu hữu cơ'].map((tag) => (
                <span
                  key={tag}
                  className="badge rounded-pill px-3 py-2"
                  style={{ background: 'rgba(255,255,255,0.12)', color: 'rgba(255,255,255,0.85)', fontWeight: 500, fontSize: '0.8rem' }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
}
