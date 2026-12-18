import coffeeBeans from "../assets/bg_img_hero.svg"
import imgHero from "../assets/img-hero.png"
import {ShoppingCart} from "lucide-react"

import "./Hero.css"

const HeroSection = () => {
  return (
    <>
      <div className="img-hero">
        <img src={imgHero} alt="img-hero-decor" />
      </div>
       <div className="bg-img-coffee-beans">
          <img src={coffeeBeans} alt="coffee-beans" />
       </div>

       <div className="hero-content">
          <h1>Насладитесь <span style={{color: "#FF902B"}}>кофе</span> перед тем, как приступить к своим делам</h1>

          <p style={{marginTop: 24, color: "#7E7D7A", fontSize: 18}}>Повысьте свою продуктивность и улучшите настроение с помощью чашки кофе по утрам</p>

          <div className="order-btns">
            <button className="order-btn">
                Заказать сейчас 
                <span><ShoppingCart size={12}/></span>
            </button>
            <button className="more-menu-btn">Ещё в меню</button>
          </div>
       </div>

       
    </>
  )
}

export default HeroSection;