
import "./Navbar.css";
export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-left">
        <h2 className="logo">YouTube Clone</h2>
      </div>
      <div className="navbar-center">
        <input type="text" placeholder="Search" className="search-bar" />
        <button className="search-btn">🔍</button>
      </div>
      <div className="navbar-right">
        <button className="profile-btn">🙂</button>
      </div>
    </nav>
  );
}
