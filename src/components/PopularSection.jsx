import "./PopularSection.css"
import { ShoppingCart, Star } from "lucide-react";

import latteVanilla from "../assets/latteVanilla.png"
import espresso from "../assets/espresso.png"
import hazelnutLatte from "../assets/hazelnut-latte.png"

const PopularSection = () => {
  const popularDrinks = [
    { id: 1, title: "Ванильный латте", price: "21 K", rating: "4.8", img: latteVanilla },
    { id: 2, title: "Эспрессо", price: "12 K", rating: "4.8", img: espresso },
    { id: 3, title: "Ореховый латте", price: "23 K", rating: "4.8", img: hazelnutLatte },
  ];

  return (
    <section className="popular-section" aria-labelledby="popular-title">
      <div className="container">
        <h1>Popular <span style={{textDecoration: "underline", textDecorationColor: '#FF902B'}}>Now</span></h1>
      </div>

      <div className="popular-grid">
        {popularDrinks.map((drink) => (
          <article className="drink-card" key={drink.id}>
              <div className="drink-card__media">
                <img src={drink.img} alt={drink.title} draggable={false} />
                <span className="drink-card__rating">
                  {drink.rating} <Star size={12} fill="#FF902B" color="#FF902B" />
                </span>
              </div>

              <div className="drink-card__body">
                <div className="drink-card__top">
                  <h3>{drink.title}</h3>
                  <strong>{drink.price}</strong>
                </div>

                <div className="drink-card__bottom">
                  <div className="drink-card__temps">
                    <button type="button" className="temp-btn">Hot</button>
                    <button type="button" className="temp-btn">Cold</button>
                  </div>

                  <button type="button" className="cart-btn" aria-label={`Добавить ${drink.title} в корзину`}>
                    <ShoppingCart size={16} />
                  </button>
                </div>
              </div>
            </article>
        ))}
      </div>

      <div className="popular-backdrop" aria-hidden="true" />
    </section>
  )
}

export default PopularSection;