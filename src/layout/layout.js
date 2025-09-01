import styles from "./layout.module.css";
function Layout({ children }) {
  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h2>Library App</h2>
        <h2>React project</h2>
      </header>
      <div className={styles.main}>{children}</div>
      <footer className={styles.footer}>
        <h2>Developed by MrKhatibi</h2>
      </footer>
    </div>
  );
}

export default Layout;
