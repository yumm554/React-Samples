import img from '../assets/images/img.png';
import Form from './Form';
function Main() {
  return (
    <div className="main-container">
      <div className="popup-form-main-container">
        <h1 className="main-container-heading">Get your discount %</h1>
        <p className="main-container-para">
          Lorem Ipsum is simply dummy text of the printing and typesetting
          industry. Lorem Ipsum has been the industry's standard dummy text
        </p>
        <div>
          <Form />
        </div>
      </div>
      <div className="image-container">
        <div className="popup-image-container">
          <img src={img} alt="popup-img" className="popup-img" />
        </div>
      </div>
    </div>
  );
}
export default Main;
