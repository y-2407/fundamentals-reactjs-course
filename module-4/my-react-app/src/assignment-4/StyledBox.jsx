import styles from './Box.module.css';

function StyledBox() {
  return (
    <div className={styles.box} style={{ color: 'purple' }}>
      Fundamentals of React JS
    </div>
  );
}

export default StyledBox;