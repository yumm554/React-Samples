import Header from './Header';

function Main() {
  return (
    <div className="f404-page3-main-container">
      <div className="f404-page3-main">
        <Header />
        <div className="f404-page3-body">
          <div className="f404-page3-body-mainy">
            <p className="f404-page3-error">ERROR</p>
            <h1 className="f404-page3-main-heading">
              Ups... looks like this page doesn't seem to exist
            </h1>
            <p className="f404-page3-main-para">
              Accidents happen, but feel free to use the navigation menu to find
              out more exciting benefits that can help you grow.
            </p>
            <button className="f404-page3-main-button">Go back home</button>
          </div>
        </div>
      </div>
    </div>
  );
}
export default Main;
