import '../assets/css/main.css';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
function Layout() {
  const [btnLoaded, setBtnLoaded] = useState();
  const navigate = useNavigate();

  useEffect(() => {
    const elements = document.querySelectorAll('.main-buttons-btn');
    elements.forEach((element) => {
      element.addEventListener('mouseover', () => {
        element.classList.add('main-buttons-btn-hover');
      });
      element.addEventListener('mouseleave', () => {
        element.classList.remove('main-buttons-btn-hover');
      });
    });
  }, [btnLoaded]);

  return (
    <div
      className="main-buttons"
      onLoad={() => {
        setBtnLoaded(true);
      }}
    >
      <button
        className="main-buttons-btn"
        id="buttons-btn1"
        onClick={() => {
          navigate('popup1');
        }}
      >
        Discount popup
      </button>
      <button
        className="main-buttons-btn"
        onClick={() => {
          navigate('popup3');
        }}
      >
        Recipe website popup
      </button>
      <button
        className="main-buttons-btn"
        onClick={() => {
          navigate('popup2');
        }}
      >
        Invitation popup
      </button>
      <button
        className="main-buttons-btn"
        onClick={() => {
          navigate('contact-page1');
        }}
      >
        Contact page
      </button>
      <button
        className="main-buttons-btn"
        onClick={() => {
          navigate('contact-page2');
        }}
      >
        Custom canvas image contact page
      </button>
      <button
        className="main-buttons-btn"
        onClick={() => {
          navigate('404-page1');
        }}
      >
        3d 404 page
      </button>
      <button
        className="main-buttons-btn"
        onClick={() => {
          navigate('404-page3');
        }}
      >
        Background masking 404 page
      </button>
      <button
        className="main-buttons-btn"
        id="buttons-btn8"
        onClick={() => {
          navigate('404-page2');
        }}
      >
        Galaxy spinning errors 404 page
      </button>
    </div>
  );
}
export default Layout;
