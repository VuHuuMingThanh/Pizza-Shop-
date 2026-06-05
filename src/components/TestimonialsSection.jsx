import { Container, Row, Col } from 'react-bootstrap';
import { testimonials } from '../data/pizzas';

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-5">
      <Container className="py-3">
        <div className="text-center mb-5">
          <p className="text-danger fw-semibold mb-1" style={{ textTransform: 'uppercase', letterSpacing: 2, fontSize: '0.85rem' }}>
            KHÁCH HÀNG NÓI GÌ
          </p>
          <h2 className="section-title">Đánh Giá Thực Tế</h2>
        </div>
        <Row className="g-4">
          {testimonials.map(t => (
            <Col key={t.id} md={4}>
              <div className="testimonial-card">
                <div className="d-flex align-items-center gap-3 mb-3">
                  <span className="testimonial-avatar">{t.avatar}</span>
                  <div>
                    <div className="testimonial-name">{t.name}</div>
                    <small className="text-muted">📍 {t.location}</small>
                  </div>
                </div>
                <div className="mb-2" style={{ color: '#f39c12' }}>
                  {'★'.repeat(t.rating)}
                </div>
                <p className="text-muted mb-0" style={{ fontSize: '0.92rem', lineHeight: 1.6 }}>
                  "{t.text}"
                </p>
              </div>
            </Col>
          ))}
        </Row>

        {/* Rating summary */}
        <div className="text-center mt-5 p-4" style={{ background: '#fff8f0', borderRadius: 16, border: '1px solid #ffe0b2' }}>
          <h3 className="fw-bold mb-1" style={{ fontSize: '3rem', color: '#f39c12' }}>4.9 ★</h3>
          <p className="text-muted mb-0">Dựa trên <strong>50,000+</strong> đánh giá trên Google & Facebook</p>
        </div>
      </Container>
    </section>
  );
}
