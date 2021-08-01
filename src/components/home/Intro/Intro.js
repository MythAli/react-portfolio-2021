import { useState } from 'react';
import { Fragment } from 'react-is';
import classes from './intro.module.css';

const Intro = props => {
  const [initiation, setInitiation] = useState(false);
  const [letter1, setLetter1] = useState(false);
  const [letter2, setLetter2] = useState(false);
  const [letter3, setLetter3] = useState(false);
  const [letter4, setLetter4] = useState(false);
  const [letter5, setLetter5] = useState(false);
  const [letter6, setLetter6] = useState(false);
  const [letter7, setLetter7] = useState(false);
  const [letter8, setLetter8] = useState(false);
  const [letter9, setLetter9] = useState(false);
  const [letter10, setLetter10] = useState(false);
  const [profession, setProfession] = useState(false);

  setTimeout(() => {
    setInitiation(true);
  }, 300);
  setTimeout(() => {
    setLetter1(true);
  }, 1300);
  setTimeout(() => {
    setLetter2(true);
  }, 1400);
  setTimeout(() => {
    setLetter3(true);
  }, 1500);
  setTimeout(() => {
    setLetter4(true);
  }, 1600);
  setTimeout(() => {
    setLetter5(true);
  }, 1700);
  setTimeout(() => {
    setLetter6(true);
  }, 1800);
  setTimeout(() => {
    setLetter7(true);
  }, 1900);
  setTimeout(() => {
    setLetter8(true);
  }, 2000);
  setTimeout(() => {
    setLetter9(true);
  }, 2100);
  setTimeout(() => {
    setLetter10(true);
  }, 2200);
  setTimeout(() => {
    setProfession(true);
  }, 3200);

  return (
    <Fragment>
      {initiation && <h3 className={classes.initiation}>My Name Is</h3>}
      <div className={classes.name}>
        {letter1 && <span className={classes.letter}>A</span>}
        {letter2 && <span className={classes.letter}>l</span>}
        {letter3 && <span className={classes.letter}>i</span>}
        {letter4 && <span className={classes.letter}>D</span>}
        {letter5 && <span className={classes.letter}>a</span>}
        {letter6 && <span className={classes.letter}>l</span>}
        {letter7 && <span className={classes.letter}>l</span>}
        {letter8 && <span className={classes.letter}>o</span>}
        {letter9 && <span className={classes.letter}>u</span>}
        {letter10 && <span className={classes.letter}>l</span>}
      </div>
      {profession && (
        <p className={classes.profession}>
          A React
          <br />
          Web developer
        </p>
      )}
    </Fragment>
  );
};

export default Intro;
