import '../assets/css/popup3-styles.css';
import img from '../assets/images/breakfast.jpg';
import { Cross } from '../assets/images/icons';
function Layout() {
  return (
    <div className="popup3">
      <div className="popup3-main">
        <div className="popup3-popup-container">
          <div className="popup3-popup-main">
            <div className="popup3-popup-image">
              <img className="lemons" src={img} alt="lemons" />
            </div>
            <div className="popup3-popup-content-main">
              <Cross />
              <div className="popup3-content-position">
                <h1 className="popup3-popup-content-main-heading">
                  Excited and ready to go?
                </h1>
                <p className="popup3-popup-content-main-para">
                  Subscribe to receive exclusive healthy recipes and offers!
                </p>
                <div className="subscribe-container">
                  <input
                    className="popup3-email-input"
                    type="email"
                    id="email"
                    name="email"
                    placeholder="Email address..."
                  />
                  <button className="subs-success-btn subs-buttons">
                    Subscribe
                  </button>
                </div>
                <button className="subs-buttons centralize-btn">
                  Not right now
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
export default Layout;
