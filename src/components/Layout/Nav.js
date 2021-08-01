import { NavLink } from 'react-router-dom';
import classes from './Nav.module.css';

const Nav = props => {
  return (
    <header>
      <nav className={classes.header}>
        <h1 className={classes.title}>Dalloul Corp</h1>
        <ul className={classes.nav}>
          <div className={classes.link}>
            <li>
              <NavLink
                className={classes['nav-links']}
                to='/home'
                activeClassName={classes.active}
              >
                Home
              </NavLink>
            </li>
          </div>
          <div className={classes.link}>
            <li>
              <NavLink
                className={classes['nav-links']}
                to='/skills'
                activeClassName={classes.active}
              >
                Skills
              </NavLink>
            </li>
          </div>
          <div className={classes.link}>
            <li>
              <NavLink
                className={classes['nav-links']}
                to='/projects'
                activeClassName={classes.active}
              >
                Projects
              </NavLink>
            </li>
          </div>
          <div className={classes.link}>
            <li>
              <NavLink
                className={classes['nav-links']}
                to='/contact-me'
                activeClassName={classes.active}
              >
                Contact Me
              </NavLink>
            </li>
          </div>
        </ul>
      </nav>
    </header>
  );
};

export default Nav;
