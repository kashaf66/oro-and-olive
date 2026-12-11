import './Menu.css';
const dishes = [
  {
    id: 1,
    name: 'Creamy Truffle Pasta',
    description: 'Fresh pasta with creamy sauce, parmesan and truffle.',
    price: '₹549',
    image: 'https://images.unsplash.com/photo-1473093295043-cdd812d0e601'
  },
  {
    id: 2,
    name: 'Grilled Salmon',
    description: 'Perfectly grilled salmon with fresh herbs and vegetables.',
    price: '₹799',
    image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288'
  },
  {
    id: 3,
    name: 'Chocolate Delight',
    description: 'Rich chocolate dessert with a smooth and creamy centre.',
    price: '₹399',
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c'
  }
];

function Menu() {
  return (
    <section className="menu-section" id="menu">

      <div className="menu-heading">
        <p>OUR SPECIALITIES</p>
        <h2>Our Signature <span>Dishes</span></h2>
        <p>Discover flavours made to create unforgettable moments.</p>
      </div>

      <div className="menu-container">
        {dishes.map((dish) => (
          <div className="menu-card" key={dish.id}>

            <img src={dish.image} alt={dish.name} />

            <div className="menu-card-content">
              <h3>{dish.name}</h3>
              <p>{dish.description}</p>

              <div className="menu-card-bottom">
                <span>{dish.price}</span>
                <button>Order Now</button>
              </div>
            </div>

          </div>
        ))}
      </div>

      <button className="full-menu-btn">
        View Full Menu
      </button>

    </section>
  );
}

export default Menu;