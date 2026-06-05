import { Card, Button, Badge } from 'react-bootstrap';

const formatPrice = (p) => p.toLocaleString('vi-VN') + 'đ';

const Stars = ({ rating }) => (
  <span className="star-rating">
    {'★'.repeat(Math.floor(rating))}{'☆'.repeat(5 - Math.floor(rating))}
  </span>
);

export default function PizzaCard({ pizza, onAddToCart, onViewDetail }) {
  return (
    <Card className="pizza-card h-100">
      <div className="pizza-emoji-bg" onClick={() => onViewDetail(pizza)} style={{ cursor: 'pointer' }}>
        <span style={{ fontSize: '5rem' }} role="img">{pizza.emoji}</span>
        {pizza.popular && <span className="badge-popular">🔥 Phổ biến</span>}
        {pizza.isNew && <span className="badge-new">✨ Mới</span>}
      </div>
      <Card.Body className="d-flex flex-column p-3">
        <div className="mb-1 d-flex align-items-center gap-2">
          <Stars rating={pizza.rating} />
          <small className="text-muted">({pizza.reviews})</small>
        </div>
        <h5 className="pizza-name mb-1">{pizza.name}</h5>
        <p className="pizza-desc flex-grow-1 mb-3">{pizza.desc}</p>
        <div className="d-flex align-items-center justify-content-between mt-auto">
          <span className="pizza-price">{formatPrice(pizza.price)}</span>
          <Button
            className="btn-add-cart"
            onClick={() => onAddToCart(pizza)}
          >
            + Thêm
          </Button>
        </div>
      </Card.Body>
    </Card>
  );
}
