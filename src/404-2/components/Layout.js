import '../assets/css/404-page2-styles.css';
import Main from './Main';
function Layout() {
  return (
    <div>
      <div className="f404-page2">
        <div className="side-overlay"></div>
        <div className="overlay">
          <div className="f404-page2-main-container">
            <Main />
          </div>
        </div>
      </div>
    </div>
  );
}
export default Layout;
