import '../assets/css/popup2-styles.css';
import img from '../assets/images/weasels.webp';
import { Cross } from '../assets/images/icons';
function Layout() {
  return (
    <div className="popup2">
      <div className="popup2-main">
        <div className="popup-container">
          <div className="popup-main">
            <div className="popup-image">
              <img className="weasels" src={img} alt="weasels" />
            </div>
            <div className="popup-content-main">
              <Cross />
              <h1 className="popup-content-main-heading">
                Invite members to chat
              </h1>
              <p className="popup-content-main-para">
                Invite friends, family, colleagues or clients to chat on the
                platform
              </p>
              <textarea
                className="invite-input"
                type="textarea"
                id="email"
                name="email"
              />
              <div className="invite-buttons-container">
                <button className="invite-success-btn invite-buttons">
                  Invite
                </button>
                <button className="invite-buttons">No, thanks</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
export default Layout;
