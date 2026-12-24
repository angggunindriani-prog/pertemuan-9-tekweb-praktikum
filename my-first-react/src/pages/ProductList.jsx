import { Link } from 'react-router-dom';

function ProductList() {
  const products = [
    {
      id: 1,
      name: 'Laptop Gaming',
      price: 15000000,
      category: 'Elektronik',
      image: 'https://png.pngtree.com/png-vector/20240906/ourmid/pngtree-asus-elegant-gaming-laptop-png-image_13763518.png',
    },
    {
      id: 2,
      name: 'Mechanical Keyboard',
      price: 1200000,
      category: 'Aksesoris',
      image: 'https://cdn.shopify.com/s/files/1/0059/0630/1017/t/5/assets/keychronv1custommechanicalkeyboard23-1657706139818.jpg?v=1657706159',
    },
    {
      id: 3,
      name: 'Monitor 4K',
      price: 5500000,
      category: 'Elektronik',
      image: 'https://cdn.mos.cms.futurecdn.net/UcL9HbAeeruKm53EjA3a8o.jpg',
    },
    {
      id: 4,
      name: 'Webcam HD',
      price: 750000,
      category: 'Aksesoris',
      image: 'https://down-id.img.susercontent.com/file/13153c08eb1bc2006ab55e60cac83ee8',
    },
    {
      id: 5,
      name: 'Mouse Wireless',
      price: 350000,
      category: 'Aksesoris',
      image: 'https://kkomputer.com/13068-thickbox_default/mouse-wireless-m-tech-w70-silent-click.jpg',
    },
    {
      id: 6,
      name: 'SSD 1TB',
      price: 1100000,
      category: 'Storage',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTu6ik74Fc3gCm7TKzYtLgXomQQ37xwio1U4E9Rbr0fGA&s=10',
    },
  ];

  const formatRupiah = (num) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(num);
  };

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto', padding: '2rem' }}>
      <h1 style={{ marginBottom: '1.5rem' }}>Daftar Produk</h1>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
        gap: '1.5rem'
      }}>
        {products.map(product => (
          <div key={product.id} style={{
            backgroundColor: 'white',
            borderRadius: '12px',
            overflow: 'hidden',
            boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
          }}>
            {product.image ? (
              <img
                src={product.image}
                alt={product.name}
                style={{
                  width: '100%',
                  height: '190px',
                  objectFit: 'contain',
                  backgroundColor: '#edf2f7',
                  boxSizing: 'border-box',
                }}
              />
            ) : (
              <div style={{
                height: '190px',
                backgroundColor: '#edf2f7',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#a0aec0'
              }}>
                Gambar Produk
              </div>
            )}

            <div style={{ padding: '1rem' }}>
              <span style={{
                fontSize: '0.75rem',
                backgroundColor: '#ebf8ff',
                color: '#2b6cb0',
                padding: '2px 8px',
                borderRadius: '10px'
              }}>
                {product.category}
              </span>
              <h3 style={{ margin: '8px 0 4px', fontSize: '1.1rem' }}>{product.name}</h3>
              <p style={{ color: '#38a169', fontWeight: 'bold', marginBottom: '12px' }}>
                {formatRupiah(product.price)}
              </p>
              <Link to={`/products/${product.id}`} style={{
                display: 'block',
                textAlign: 'center',
                backgroundColor: '#4299e1',
                color: 'white',
                padding: '8px',
                borderRadius: '6px',
                fontSize: '0.9rem'
              }}>
                Lihat Detail
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductList;