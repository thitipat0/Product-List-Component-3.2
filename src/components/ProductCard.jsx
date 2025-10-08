import React from 'react';
import PropTypes from 'prop-types';
import './ProductList.css';

function ProductCard({ product, onAddToCart, onViewDetails }) {
    if (!product) return null;

    const {
        name,
        price,
        originalPrice,
        discount = 0,
        image,
        description,
        rating,
        stockStatus,
        isNew,
        discountLabel,
    } = product;

    // 🧮 คำนวณราคาสุทธิ
    const computedPrice = (() => {
        if (typeof originalPrice === 'number' && discount > 0) {
            return Math.round((originalPrice * (100 - discount)) / 100);
        }
        if (typeof price === 'number') return Math.round(price);
        return undefined;
    })();

    // 🎯 ป้ายสถานะสต็อก
    const badgeClass =
        stockStatus === 'out-of-stock' ? 'badge out-of-stock' :
            stockStatus === 'low-stock' ? 'badge low-stock' :
                stockStatus === 'preorder' ? 'badge preorder' :
                    stockStatus ? 'badge in-stock' : null;

    const badgeText =
        stockStatus === 'out-of-stock' ? 'หมดสต็อก' :
            stockStatus === 'low-stock' ? 'เหลือน้อย' :
                stockStatus === 'preorder' ? 'พรีออเดอร์' :
                    'พร้อมส่ง';

    const cardClass = `product-card ${stockStatus === 'out-of-stock' ? 'is-out' : ''}`;

    // ⭐ ฟังก์ชันสร้างดาว (เต็ม/ครึ่ง/ว่าง)
    const renderStars = (val) => {
        const full = Math.floor(val);
        const hasHalf = val % 1 !== 0;
        const empty = 5 - full - (hasHalf ? 1 : 0);

        const stars = [];
        for (let i = 0; i < full; i++) {
            stars.push(<span key={`f-${i}`} style={{ color: '#FFD700' }}>★</span>);
        }
        if (hasHalf) {
            stars.push(
                <span key="half" style={{ position: 'relative', display: 'inline-block', width: '1em' }}>
                    <span style={{ color: '#ccc' }}>★</span>
                    <span style={{
                        position: 'absolute', left: 0, top: 0, width: '50%', overflow: 'hidden',
                        color: '#FFD700'
                    }}>★</span>
                </span>
            );
        }
        for (let i = 0; i < empty; i++) {
            stars.push(<span key={`e-${i}`} style={{ color: '#ccc' }}>★</span>);
        }

        return (
            <span style={{ display: 'inline-flex', gap: 2, alignItems: 'center' }}>
                {stars}
                <span style={{ marginLeft: 6, color: '#555' }}>({val.toFixed(1)})</span>
            </span>
        );
    };

    return (
        <div className={cardClass}>
            {/* 🔥 ป้ายลดราคา */}
            {discount > 0 && <span className="promo-tag">🔥 ลด {discount}%</span>}

            {/* 🟡 ป้ายสถานะสต็อก */}
            {badgeClass && <span className={badgeClass}>{badgeText}</span>}

            {/* 🆕 ป้ายสินค้าใหม่ */}
            {isNew && <span className="new-tag">ใหม่</span>}

            <div className="product-image">
                <img
                    src={image || 'https://via.placeholder.com/600x400?text=Product'}
                    alt={name}
                    loading="lazy"
                />
            </div>

            <div className="product-info">
                <div className="product-name">{name}</div>
                <div className="product-meta">{description || '—'}</div>

                {/* 💰 ราคา */}
                <div className="price-row">
                    <span className="price-new">
                        {typeof computedPrice === 'number'
                            ? `฿${computedPrice.toLocaleString()}`
                            : 'สอบถามราคา'}
                    </span>
                    {typeof originalPrice === 'number' && discount > 0 && (
                        <span className="price-old">฿{originalPrice.toLocaleString()}</span>
                    )}
                </div>

                {/* ⭐ เรตติ้ง */}
                {typeof rating === 'number' && (
                    <div className="product-meta" aria-label={`rating ${rating} of 5`}>
                        {renderStars(rating)}
                    </div>
                )}

                {/* ⚙️ ปุ่ม */}
                <div className="product-actions">
                    <button
                        className="btn btn-primary"
                        onClick={() => onAddToCart(product)}
                        disabled={stockStatus === 'out-of-stock'}
                    >
                        เพิ่มลงตะกร้า
                    </button>
                    <button className="btn btn-secondary" onClick={() => onViewDetails(product)}>
                        รายละเอียด
                    </button>
                </div>
            </div>
        </div>
    );
}

ProductCard.propTypes = {
    product: PropTypes.shape({
        id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
        name: PropTypes.string.isRequired,
        price: PropTypes.number,
        originalPrice: PropTypes.number,
        discount: PropTypes.number,
        image: PropTypes.string,
        description: PropTypes.string,
        rating: PropTypes.number,
        stockStatus: PropTypes.oneOf(['in-stock', 'low-stock', 'out-of-stock', 'preorder']),
        isNew: PropTypes.bool,
        discountLabel: PropTypes.string,
        category: PropTypes.string,
    }).isRequired,
    onAddToCart: PropTypes.func.isRequired,
    onViewDetails: PropTypes.func.isRequired,
};

export default ProductCard;