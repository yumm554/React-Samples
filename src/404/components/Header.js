import { Menu } from '../assets/images/icons';

function Header() {
  return (
    <div className="f04-page1-header-container">
      <div className="menu-icon">
        <Menu />
      </div>
      <div className="logo">
        <h1 className="f04-page1-logo-heading">
          BONUS
          <span className="f04-page1-logo-heading-span">
            /<span className="logo-heading-span-span">BANK</span>
          </span>
        </h1>
      </div>
      <div className="f04-page1-logo-btn-div">
        <button className="f04-page1-logo-btn btn">Volter para home</button>
      </div>
    </div>
  );
}
export default Header;
