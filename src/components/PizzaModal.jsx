import { Modal, Button, Badge, ListGroup } from 'react-bootstrap';

const formatPrice = (p) => p.toLocaleString('vi-VN') + 'đ';

export default function PizzaModal({ pizza, show, onHide, onAddToCart }) {
  if (!pizza) return null;

  return (
    <Modal show={show} onHide={onHide} centered size="md">
      <Modal.Header closeButton className="modal-pizza-header text-white border-0">
        <Modal.Title className="fw-bold">Chi Tiết Pizza</Modal.Title>
      </Modal.Header>
      <Modal.Body className="p-0">
        {/* Big emoji */}
        <div className="text-center py-4" style={{ background: 'linear-gradient(135deg,#fdf6ec,#fdebd0)' }}>
          <span style={{ fontSize: '7rem' }} role="img">{pizza.emoji}</span>
          <div className="mt-2 d-flex justify-content-center gap-2 flex-wrap px-3">
            {pizza.popular && <Badge bg="danger" className="rounded-pill">🔥 Phổ biến</Badge>}
            {pizza.isNew && <Badge bg="success" className="rounded-pill">✨ Mới</Badge>}
            <Badge bg="secondary" className="rounded-pill text-capitalize">{pizza.category}</Badge>
          </div>
        </div>

        <div className="p-4">
          <div className="d-flex justify-content-between align-items-start mb-2">
            <h4 className="fw-bold mb-0">{pizza.name}</h4>
            <span className="fw-bold text-danger fs-4">{formatPrice(pizza.price)}</span>
          </div>

          <div className="d-flex align-items-center gap-2 mb-3">
            <span style={{ color: '#f39c12' }}>{'★'.repeat(Math.floor(pizza.rating))}</span>
            <small className="text-muted">{pizza.rating}/5 ({pizza.reviews} đánh giá)</small>
          </div>

          <p className="text-muted mb-3">{pizza.desc}</p>

          <h6 className="fw-bold mb-2">🧂 Nguyên liệu chính:</h6>
          <div className="d-flex flex-wrap gap-2 mb-4">
            {pizza.toppings.map(t => (
              <Badge key={t} bg="light" text="dark" className="border px-3 py-2 rounded-pill fw-normal">
                {t}
              </Badge>
            ))}
          </div>

          <ListGroup variant="flush" className="mb-2">
            <ListGroup.Item className="px-0 py-1 d-flex gap-2 border-0 text-muted small">
              🔥 Nướng lò đá 350°C – giòn đế, béo phô mai
            </ListGroup.Item>
            <ListGroup.Item className="px-0 py-1 d-flex gap-2 border-0 text-muted small">
              🚚 Giao trong 30 phút hoặc hoàn tiền
            </ListGroup.Item>
            <ListGroup.Item className="px-0 py-1 d-flex gap-2 border-0 text-muted small">
              🌿 Nguyên liệu tươi, nhập khẩu mỗi ngày
            </ListGroup.Item>
          </ListGroup>
        </div>
      </Modal.Body>
      <Modal.Footer className="border-0 pt-0 px-4 pb-4 gap-2">
        <Button variant="outline-secondary" className="rounded-pill px-4" onClick={onHide}>
          Đóng
        </Button>
        <Button
          variant="danger"
          className="rounded-pill px-4 fw-bold flex-grow-1"
          onClick={() => { onAddToCart(pizza); onHide(); }}
        >
          🛒 Thêm vào giỏ – {formatPrice(pizza.price)}
        </Button>
      </Modal.Footer>
    </Modal>
  );
}
