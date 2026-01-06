import { Search } from '../assets/images/icons';
import Header from './Header';

function Main() {
  setTimeout(() => {
    document.getElementById('special-error').scrollTop = 5000;
  }, 100);

  return (
    <div className="f404-page2-main">
      <div className="f404-page2-header-main-container">
        <Header />
      </div>
      <div className="f404-page2-body">
        <ul className="error-list" id="special-error">
          <li>100 Continue</li>
          <li>101 Switching protocols</li>
          <li>102 Processing</li>
          <li>103 Early Hints</li>
          <li>200 OK</li>
          <li>201 Created</li>
          <li>202 Accepted</li>
          <li>203 Non-Authoritative Information</li>
          <li>204 No Content</li>
          <li>205 Reset Content</li>
          <li>206 Partial Content</li>
          <li>207 Multi-Status</li>
          <li>208 Already Reported</li>
          <li>209 IM Used</li>
          <li>300 Multiple Choices</li>
          <li>301 Moved Permanently</li>
          <li>302 Found (Previously "Moved Temporarily")</li>
          <li>303 See Other</li>
          <li>304 Not Modified</li>
          <li>305 Use Proxy</li>
          <li>306 Switch Proxy</li>
          <li>307 Temporary Redirect</li>
          <li>308 Permanent Redirect</li>
          <li>400 Bad Request</li>
          <li>401 Unauthorized</li>
          <li>402 Payment Required</li>
          <li>403 Forbidden</li>
          <li className="special">
            404 Not Found <Search />
          </li>
          <li>405 Method Not Allowed</li>
          <li>406 Not Acceptable</li>
        </ul>
        <div className="btn-container">
          <button className="logo-btn lay">RETRY</button>
          <button className="logo-btn lay">BACK</button>
        </div>
        <div className="curves">{/* <Curves /> */}</div>
      </div>
    </div>
  );
}
export default Main;
