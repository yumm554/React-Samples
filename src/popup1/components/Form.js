function Form() {
  return (
    <div>
      <form className="popup-form">
        <button type="submit" className="popup-form-submit-button">
          Get your %
        </button>
        <input
          type="email"
          name="email"
          id="email"
          placeholder="example@here.com"
          className="popup-form-input"
        ></input>
      </form>
    </div>
  );
}
export default Form;
