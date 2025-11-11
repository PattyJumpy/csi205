import { NavLink } from 'react-router-dom';

const Navbar = ({token, Logout}) => {

  const getNavLinkClass = ({ isActive }) => {
    return `btn ${isActive ? 'btn-success' : 'btn-outline-success'}`;
  };

  return (
    <nav className="d-flex justify-content-center gap-3 m-3">
      <NavLink to="/" className={getNavLinkClass}>
        Home
      </NavLink>
      <NavLink to="/animation" className={getNavLinkClass}>
        Animation
      </NavLink>
      <NavLink to="/calculator" className={getNavLinkClass}>
        Calculator
      </NavLink>
      <NavLink to="/component" className={getNavLinkClass}>
        Component
      </NavLink>
      <NavLink to="/todos" className={getNavLinkClass}>
        Todos
      </NavLink>
      <NavLink to="/Products" className={getNavLinkClass}>
        Products
      </NavLink>
       <NavLink to="/cart" className={getNavLinkClass}>
        Cart
      </NavLink>
      <button onClick={Logout} className='bg-red-500 hover:bg-red-950 text-white font-bold py-1 px-3 rounded transition duration-150 text-sm'>
      Logout
      </button>
      
    </nav>
  );
};

export default Navbar;