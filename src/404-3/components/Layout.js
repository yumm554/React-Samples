import '../assets/css/404-page3-styles.css';
import { CustomShapes } from '../assets/images/icons';
import Main from './Main';
import { useState, useEffect } from 'react';
function Layout() {
  const [loaded, setLoaded] = useState();
  useEffect(() => {
    var x = window.matchMedia('(max-width: 992px)');
    let main = document.querySelector('.f404-page3-overlay');
    let circle = document.querySelector('.svg-circle');
    let smallCirle = document.querySelector('.svg-small-circle');
    let example = document.querySelector('.example');

    const position = () => {
      if (x.matches) {
        smallCirle.setAttribute('cx', '0%');
        var pos = [
          ['63%', '60%'],
          ['90%', '60%'],
          ['0%', '20%'],
          ['63%', '60%'],
        ];
        let i = 0;

        while (i < 4) {
          (function (i) {
            setTimeout(() => {
              circle.setAttribute('cx', pos[i][0]);
              circle.setAttribute('cy', pos[i][1]);
            }, 2000 * i);
          })(i++);
        }
      }
    };
    position();
    window.addEventListener('resize', position);

    main.addEventListener('mousemove', (e) => {
      let mouseX = e.offsetX;
      let mouseY = e.offsetY;

      let percX = (mouseX / example.clientWidth) * 100 + '%';
      let percY = (mouseY / example.clientHeight) * 100 + '%';

      circle.setAttribute('cx', percX);
      circle.setAttribute('cy', percY);
    });
  }, [loaded]);

  return (
    <div>
      <div className="f404-page3">
        <div className="f404-page3-overlay"></div>

        <div
          onLoad={() => {
            setLoaded(true);
          }}
          className="custom-background"
        >
          <CustomShapes />
        </div>
        <div className="f404-page3-main-container">
          <Main />
        </div>
      </div>
    </div>
  );
}
export default Layout;
