import Form from './Form';
import Map from './Map';

import img from '../assets/images/amanda-profile.avif';
function Main() {
  return (
    <div className="contact-main-container">
      <div className="form-main-container">
        <div>
          <h1 className="form-main-heading">Get in touch with us</h1>
          <div className="profile-container">
            <img
              src={img}
              alt="Amanda-profile"
              className="amanda-profile"
            ></img>
            <p className="profile-para">
              Hi, I’m Amanda. Need help? Use the form below or email me at
              hello@california_golfclub.org.
            </p>
          </div>
        </div>
        <div>
          <Form />
        </div>
      </div>
      <div className="map-container">
        <Map />
      </div>
    </div>
  );
}
export default Main;
