import classes from './intro.module.css';

const Intro = props => {
  return (
    <div className={classes.intro}>
      <h3 className={classes.slide} style={{'--order': 7}}>My Name Is</h3>

      <h1 className ={classes.name}>
        <span>A</span>
        <span>l</span>
        <span>i</span>
      </h1>
      <h1 className ={classes.name}>
        <span>D</span>
        <span>a</span>
        <span>l</span>
        <span>l</span>
        <span>o</span>
        <span>u</span>
        <span>l</span>
      </h1>

      <p className={classes.profession}>
        A React
        <br />
        Web developer
      </p>
    </div>
  );
};

export default Intro;
