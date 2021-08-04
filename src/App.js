import { Fragment } from 'react';
import { Provider } from 'react-redux';
import { Route, Switch, Redirect } from 'react-router-dom';

import store from './store';
import Home from './pages/Home';
import Projects from './pages/Projects';
import Skills from './pages/Skills';
import ContactMe from './pages/ContactMe';
import NotFound from './pages/NotFound';
import Layout from './components/Layout/Layout';

function App() {
  return (
    <Provider store={store}>
      <Fragment>
        <Layout>
          <Switch>
            <Route path='/' exact>
              <Redirect to='/Home' />
            </Route>
            <Route path='/home'>
              <Home />
            </Route>
            <Route path='/skills'>
              <Skills />
            </Route>
            <Route path='/projects'>
              <Projects />
            </Route>
            <Route path='/contact-me'>
              <ContactMe />
            </Route>
            <Route path='*'>
              <NotFound />
            </Route>
          </Switch>
        </Layout>
      </Fragment>
    </Provider>
  );
}

export default App;
