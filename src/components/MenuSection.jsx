import { useState } from 'react';
import { Container, Row, Col, ButtonGroup, Button } from 'react-bootstrap';
import PizzaCard from './PizzaCard';
import { pizzas, categories } from '../data/pizzas';

export default function MenuSection({ onAddToCart, onViewDetail }) {
  const [activeCategory, setActiveCategory] = useState('all');

  const filtered = activeCategory === 'all'
    ? pizzas
    : pizzas.filter(p => p.category === activeCategory);

  return (
    <section id="menu" className="py-5" style={{ background: '#f8f9fa' }}>
      <Container>
        {/* Header */}
        <div className="text-center mb-5">
          <p className="text-danger fw-semibold mb-1" style={{ textTransform: 'uppercase', letterSpacing: 2, fontSize: '0.85rem' }}>
            THỰC ĐƠN CỦA CHÚNG TÔI
          </p>
          <h2 className="section-title">Chọn Pizza Yêu Thích</h2>
          <p className="text-muted mt-3" style={{ maxWidth: 500, margin: '1rem auto 0' }}>
            Mỗi chiếc pizza đều được làm thủ công từ bột men tươi, nướng trong lò đá nung 350°C
          </p>
        </div>

        {/* Category Filter */}
        <div className="d-flex justify-content-center flex-wrap gap-2 mb-4">
          {categories.map(cat => (
            <Button
              key={cat.id}
              variant={activeCategory === cat.id ? 'danger' : 'outline-secondary'}
              className="category-btn"
              onClick={() => setActiveCategory(cat.id)}
            >
              {cat.emoji} {cat.label}
            </Button>
          ))}
        </div>

        {/* Grid */}
        <Row className="g-4">
          {filtered.map(pizza => (
            <Col key={pizza.id} xs={12} sm={6} lg={4} xl={3}>
              <PizzaCard
                pizza={pizza}
                onAddToCart={onAddToCart}
                onViewDetail={onViewDetail}
              />
            </Col>
          ))}
        </Row>

        {/* Load more */}
        <div className="text-center mt-5">
          <Button variant="outline-danger" size="lg" className="rounded-pill px-5">
            Xem Thêm 12 Loại Pizza →
          </Button>
        </div>
      </Container>
    </section>
  );
}
