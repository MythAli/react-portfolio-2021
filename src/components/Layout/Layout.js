import { Fragment } from 'react';

import Nav from './Nav';
import classes from './Layout.module.css'

const Layout = props => {
  return (
    <div className={classes.layout}>
      <Nav />
      <main>{props.children}</main>
    </div>
  );
};

export default Layout;
