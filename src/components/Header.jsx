import LogoCoffee from "../assets/Logo.svg"
import {Search, ShoppingCart} from "lucide-react"
import "./Header.css"

const Header = () => {
  return (
    <header>
      <nav>

        <span className="logo-header"> 
          <img src={LogoCoffee} alt="logo-coffee" /> 
        </span>

        <ul>
          <li>
            <a href="#">О нас</a>
          </li>
          <li>
            <a href="#">Наш продукт</a>
            </li>
          <li>
            <a href="#">Доставка</a>
          </li>
        </ul>

        <div className="right-wrap">
          <div className="search-bar">
            <Search size={19}/>
            <input type="text" placeholder="Американо"/>
          </div>

          <button className="button-cart">
            <ShoppingCart size={32}/>
          </button>
        </div>

      </nav>
    </header>
  )
}

export default Header;