import { Circle } from '../assets/images/icons';
import Form from './Form';
import Img from './Img';

function Main() {
  return (
    <div className="contact-2-main-container">
      <div className="form-2-main-container">
        <div>
          <h1 className="form-2-main-heading">Chat to our team</h1>
          <div className="profile-2-container">
            <p className="profile-2-para">
              Need help with something? Want a demo? Get in touch with our
              friendly team and we'll get in touch within 2 hours.
            </p>
          </div>
        </div>
        <div className="real-form-container">
          <Form />
        </div>
      </div>
      <div className="img-2-main-container">
        <Img />
        <div className="img-content">
          <div className="img-content-logo-container">
            <h1 className="img-content-logo">Untitled UI</h1>
          </div>
          <div className="img-content-info-container">
            <p className="img-content-info-para">
              Untitled software helps us manage cash flow, financial reporting
              and payroll with ease. It's a great solution for startups looking
              for an efficient way to manage their finances all-in-one.
            </p>
            <div className="img-content-info-points-container">
              <div className="img-content-info-points-designation">
                <h3 className="img-content-info-points-designation-heading">
                  Maya Rothwell
                </h3>
                <p className="img-content-info-points-designation-para">
                  Founder & CEO
                </p>
              </div>
              <div className="img-content-info-points-status">
                <Circle />
                <h3 className="img-content-info-points-status-heading">
                  Open Ventures
                </h3>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
export default Main;
