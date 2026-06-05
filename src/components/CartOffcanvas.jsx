import { Offcanvas, Button, Badge } from 'react-bootstrap';

const formatPrice = (p) => p.toLocaleString('vi-VN') + 'đ';

export default function CartOffcanvas({ show, onHide, items, onIncrease, onDecrease, onRemove, onCheckout }) {
  const subtotal = items.reduce((sum, i) => sum + i.price * i.qty, 0);
  const delivery = subtotal > 200000 ? 0 : 15000;
  const total = subtotal + delivery;

  return (
    <Offcanvas show={show} onHide={onHide} placement="end" style={{ width: '380px' }}>
      <Offcanvas.Header closeButton className="border-bottom">
        <Offcanvas.Title className="fw-bold">
          🛒 Giỏ Hàng
          {items.length > 0 && (
            <Badge bg="danger" className="ms-2 rounded-pill">{items.length}</Badge>
          )}
        </Offcanvas.Title>
      </Offcanvas.Header>
      <Offcanvas.Body className="d-flex flex-column">
        {items.length === 0 ? (
          <div className="text-center py-5 my-auto">
            <div style={{ fontSize: '5rem' }}>🛒</div>
            <h5 className="mt-3 fw-bold">Giỏ hàng trống</h5>
            <p className="text-muted small">Hãy thêm pizza ngon vào giỏ hàng!</p>
            <Button variant="danger" className="rounded-pill px-4 mt-2" onClick={onHide}>
              Xem Thực Đơn
            </Button>
          </div>
        ) : (
          <>
            {/* Items */}
            <div className="flex-grow-1 overflow-auto" style={{ maxHeight: 'calc(100vh - 320px)' }}>
              {items.map(item => (
                <div key={item.id} className="d-flex align-items-center gap-3 py-3 border-bottom">
                  <div className="cart-item-img">{item.emoji}</div>
                  <div className="flex-grow-1">
                    <div className="cart-item-name">{item.name}</div>
                    <div className="cart-item-price">{formatPrice(item.price)}</div>
                  </div>
                  <div className="d-flex align-items-center gap-2">
                    <Button variant="outline-secondary" className="qty-btn" size="sm" onClick={() => onDecrease(item.id)}>−</Button>
                    <span className="fw-bold" style={{ minWidth: 20, textAlign: 'center' }}>{item.qty}</span>
                    <Button variant="danger" className="qty-btn" size="sm" onClick={() => onIncrease(item.id)}>+</Button>
                  </div>
                  <Button variant="link" className="text-danger p-0 ms-1" onClick={() => onRemove(item.id)} title="Xóa">
                    🗑️
                  </Button>
                </div>
              ))}
            </div>

            {/* Summary */}
            <div className="mt-3">
              <div className="cart-total-box">
                <div className="d-flex justify-content-between mb-2 small">
                  <span className="text-muted">Tạm tính:</span>
                  <span className="fw-semibold">{formatPrice(subtotal)}</span>
                </div>
                <div className="d-flex justify-content-between mb-2 small">
                  <span className="text-muted">Phí giao hàng:</span>
                  <span className={delivery === 0 ? 'text-success fw-semibold' : 'fw-semibold'}>
                    {delivery === 0 ? 'Miễn phí 🎉' : formatPrice(delivery)}
                  </span>
                </div>
                {delivery > 0 && (
                  <p className="text-muted" style={{ fontSize: '0.75rem' }}>
                    Đặt thêm {formatPrice(200000 - subtotal)} để được miễn phí giao hàng
                  </p>
                )}
                <hr className="my-2" />
                <div className="d-flex justify-content-between">
                  <span className="fw-bold">Tổng cộng:</span>
                  <span className="fw-bold text-danger fs-5">{formatPrice(total)}</span>
                </div>
              </div>
              <Button
                variant="danger"
                size="lg"
                className="w-100 mt-3 rounded-pill fw-bold"
                onClick={onCheckout}
              >
                Đặt Hàng Ngay 🍕
              </Button>
              <p className="text-center text-muted mt-2" style={{ fontSize: '0.78rem' }}>
                🔒 Thanh toán an toàn & bảo mật
              </p>
            </div>
          </>
        )}
      </Offcanvas.Body>
    </Offcanvas>
  );
}
