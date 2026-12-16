import LogoCoffee from "../assets/Logo.svg"
import {Search, ShoppingCart} from "lucide-react"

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
            <img src={Search} alt="magnifier" />
            <input type="text" placeholder="Американо"/>
          </div>

          <button>
            <img src={ShoppingCart} alt="cart" />
          </button>
        </div>

      </nav>
    </header>
  )
}

export default Header;