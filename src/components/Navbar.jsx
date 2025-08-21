import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

const Navbar = () => {
  const cartItems = useSelector((state) => state.cart.items);
  return (
    <nav>
      <h1>Shopping Cart</h1>
      <div>
        <Link to="/">Home</Link>
        <Link to="/cart">
          Cart <sup className="sup">{cartItems.length}</sup>
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
