import '../assets/css/contact-page1-styles.css';
import Main from './Main';
function Layout() {
  return (
    <div style={{ display: 'grid', height: '100vh' }}>
      <div className="contact-page1">
        <div className="contact-page-main-container">
          <Main />
        </div>
      </div>
    </div>
  );
}
export default Layout;
