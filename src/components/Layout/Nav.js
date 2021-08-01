import NavButton from './NavButton';
import classes from './Nav.module.css';

const Nav = props => {
  return (
    <header>
      <nav className={classes.header}>
        <h1 className={classes.title}>Dalloul Corp</h1>
        <ul className={classes.nav}>
          <NavButton route='/home' content='Home' />
          <NavButton route='/skills' content='Skills' />
          <NavButton route='/projects' content='Projects' />
          <NavButton route='/contact-me' content='Contact Me' />
        </ul>
      </nav>
    </header>
  );
};

export default Nav;
