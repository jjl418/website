import React, { useState } from 'react';
import './Navbar.css';
import { Link, NavLink } from 'react-router-dom';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import pixelheart from '../images/decor/pixelheart.png';

const LINKS = [
  { to: '/', label: 'Home', end: true },
  { to: '/projects', label: 'Projects' },
  { to: '/art', label: 'Art' },
  { to: '/arcade', label: 'Arcade' },
  { to: '/about-me', label: 'About' },
];

function Navbar() {
  const [open, setOpen] = useState(false);
  const close = () => {
    setOpen(false);
    window.scrollTo(0, 0);
  };

  return (
    <nav className="navbar">
      <div className="navbar-box">
        <Link to="/" className="navbar-brand" onClick={close}>
          <span>Julianne Lee</span>
          <img src={pixelheart} className="navbar-heart" alt="" />
        </Link>

        <button
          className="menu-icon btn"
          onClick={() => setOpen(!open)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          {open ? <CloseIcon fontSize="small" /> : <MenuIcon fontSize="small" />}
        </button>

        <ul className={open ? 'nav-menu open' : 'nav-menu'}>
          {LINKS.map(({ to, label, end }) => (
            <li key={to}>
              <NavLink
                to={to}
                end={end}
                onClick={close}
                className={({ isActive }) => 'btn nav-link' + (isActive ? ' active' : '')}
              >
                {label}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
