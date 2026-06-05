import { Container, Row, Col } from 'react-bootstrap';

export default function Footer() {
  return (
    <footer className="footer-dark pt-5 pb-3" id="contact">
      <Container>
        <Row className="g-4 mb-4">
          <Col md={4}>
            <h5 style={{ color: '#f39c12', fontFamily: 'Playfair Display, serif', fontSize: '1.5rem' }}>
              🍕 PizzaHouse
            </h5>
            <p style={{ fontSize: '0.88rem', lineHeight: 1.7 }}>
              Mang đến những chiếc pizza thủ công ngon nhất, được làm từ nguyên liệu cao cấp và tình yêu nấu nướng.
            </p>
            <div className="d-flex gap-3 mt-3">
              {['Facebook', 'Instagram', 'TikTok'].map(s => (
                <span key={s} className="badge rounded-pill border" style={{ cursor: 'pointer', fontSize: '0.78rem' }}>{s}</span>
              ))}
            </div>
          </Col>
          <Col md={2}>
            <h6 className="text-white fw-bold mb-3">Menu</h6>
            {['Pizza Classic', 'Pizza Thịt', 'Pizza Hải Sản', 'Pizza Rau Củ', 'Combo Gia Đình'].map(item => (
              <div key={item} style={{ marginBottom: '0.4rem' }}>
                <a href="#menu" style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.6)', textDecoration: 'none' }}>{item}</a>
              </div>
            ))}
          </Col>
          <Col md={2}>
            <h6 className="text-white fw-bold mb-3">Thông Tin</h6>
            {['Về Chúng Tôi', 'Blog Ẩm Thực', 'Tuyển Dụng', 'Nhượng Quyền', 'Chính Sách'].map(item => (
              <div key={item} style={{ marginBottom: '0.4rem' }}>
                <a href="#" style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.6)', textDecoration: 'none' }}>{item}</a>
              </div>
            ))}
          </Col>
          <Col md={4}>
            <h6 className="text-white fw-bold mb-3">Liên Hệ & Đặt Bàn</h6>
            <div className="d-flex flex-column gap-2">
              <span style={{ fontSize: '0.85rem' }}>📞 <strong className="text-white">1800 6868</strong> (Miễn phí)</span>
              <span style={{ fontSize: '0.85rem' }}>📧 hello@pizzahouse.vn</span>
              <span style={{ fontSize: '0.85rem' }}>📍 123 Đường Pizza, Q.1, TP.HCM</span>
              <span style={{ fontSize: '0.85rem' }}>⏰ 10:00 – 23:00 (Mỗi ngày)</span>
            </div>
          </Col>
        </Row>

        <hr style={{ borderColor: 'rgba(255,255,255,0.1)' }} />
        <div className="d-flex justify-content-between align-items-center flex-wrap gap-2">
          <p className="mb-0" style={{ fontSize: '0.8rem' }}>
            © 2024 PizzaHouse. Made with ❤️ & 🍕 in Vietnam
          </p>
          <p className="mb-0" style={{ fontSize: '0.8rem' }}>
            Built with React + Bootstrap + Vite
          </p>
        </div>
      </Container>
    </footer>
  );
}
