import { Link } from "react-router-dom";
const Footer = () => {
  return (
    <footer className="site-footer wrap">
      <Link className="wordmark" to="/">
        ZLT
      </Link>
      <span>© {new Date().getFullYear()} Zaw Lin Than</span>
      <a href="https://github.com/ZawLinThan" target="_blank" rel="noreferrer">
        GitHub
      </a>
      <a href="mailto:zthan3@gatech.edu?cc=zawlinthan2005@gmail.com">Email</a>
    </footer>
  );
};

export default Footer;
