function Form() {
  return (
    <div className="form-container">
      <form className="contact-page1-form">
        <div>
          <label htmlFor="name" className="contact-page1-labels">
            Name
          </label>
          <br />
          <input
            className="cont-1"
            type="text"
            name="name"
            id="name"
            placeholder="Rachel Joe"
          />
        </div>
        <div>
          <label htmlFor="email" className="contact-page1-labels">
            Email
          </label>
          <br />
          <input
            className="cont-1"
            type="email"
            name="email"
            id="email"
            placeholder="Rachel@domain.com"
          />
        </div>
        <div>
          <label htmlFor="message" className="contact-page1-labels">
            Message
          </label>
          <br />
          <textarea
            className="cont-1"
            type="textarea"
            name="message"
            id="message"
            placeholder="Type your query here..."
          />
        </div>
        <div>
          <button className="form-submit-btn" type="submit">
            Send my message
          </button>
        </div>
      </form>
    </div>
  );
}
export default Form;
