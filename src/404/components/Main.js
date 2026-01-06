import Header from './Header';

function Main() {
  return (
    <div className="f404-main-container">
      <div className="module-border-wrap">
        <div className="f404-main">
          <Header />
          <div className="f404-body">
            <div>
              <h1 className="f404-main-heading">404</h1>
              <p className="f404-main-para">Nao ha nada aqui</p>
              <button className="f404-main-button btn">Volter para home</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
export default Main;
