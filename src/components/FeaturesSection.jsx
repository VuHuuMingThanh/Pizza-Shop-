import { Container, Row, Col } from 'react-bootstrap';

const features = [
  { icon: '🏍️', title: 'Giao hàng 30 phút', desc: 'Đảm bảo pizza đến tay bạn còn nóng hổi, hoặc chúng tôi hoàn tiền 100%' },
  { icon: '🧑‍🍳', title: 'Đầu bếp chuyên nghiệp', desc: 'Đội ngũ bếp trưởng 5 sao với hơn 10 năm kinh nghiệm làm pizza Ý chính hiệu' },
  { icon: '🌿', title: 'Nguyên liệu tươi sạch', desc: 'Rau củ hữu cơ, phô mai nhập từ Ý, sốt cà chua San Marzano chính gốc' },
  { icon: '💳', title: 'Thanh toán dễ dàng', desc: 'Hỗ trợ tiền mặt, thẻ, ví điện tử MoMo, ZaloPay, VNPay' },
];

export default function FeaturesSection() {
  return (
    <section id="features" className="features-section py-5">
      <Container className="py-3">
        <div className="text-center mb-5">
          <p className="text-warning fw-semibold mb-1" style={{ textTransform: 'uppercase', letterSpacing: 2, fontSize: '0.85rem' }}>
            TẠI SAO CHỌN CHÚNG TÔI
          </p>
          <h2 className="section-title text-white">Cam Kết Của PizzaHouse</h2>
        </div>
        <Row className="g-4">
          {features.map((f, i) => (
            <Col key={i} xs={12} sm={6} lg={3}>
              <div className="feature-card">
                <span className="feature-icon">{f.icon}</span>
                <h5 className="feature-title mb-2">{f.title}</h5>
                <p className="feature-desc mb-0">{f.desc}</p>
              </div>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}
