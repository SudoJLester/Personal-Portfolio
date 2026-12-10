function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container">
        <p>&copy; {year} Lester Jimeno. Built with React and Vite for MOBPROG IT252.</p>
        <p>
          <a href="https://github.com/SudoJLester/MOBPROG-IT252-react-w3schools/tree/_customize_my_website">
            View the source on GitHub
          </a>
        </p>
      </div>
    </footer>
  );
}

export default Footer;
