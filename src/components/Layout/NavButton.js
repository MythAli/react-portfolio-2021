import { NavLink } from 'react-router-dom';

import classes from './NavButton.module.css';

const NavButton = props => {
  return (
    <div className={classes.link}>
      <li>
        <NavLink
          className={classes['nav-links']}
          to={props.route}
          activeClassName={classes.active}
        >
          {props.content}
        </NavLink>
      </li>
    </div>
  );
};

export default NavButton;
