import { useEffect, useRef, useState } from 'react';
import Input, {
  getCountries,
  getCountryCallingCode,
} from 'react-phone-number-input/input';
import en from 'react-phone-number-input/locale/en.json';
import flags from 'react-phone-number-input/flags';
import 'react-phone-number-input/style.css';
import { ArrowDown, User, Users } from '../assets/images/icons';

function Form() {
  const [country, setCountry] = useState();
  const [phoneNumber, setPhoneNumber] = useState();
  const [flag, setFlag] = useState(flags['US']('US'));
  const [isActive, setIsActive] = useState(false);
  const [isTeamActive, setIsTeamActive] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const phoneRef = useRef();

  const CountrySelect = ({ value, onChange, labels, ...rest }) => (
    <select
      {...rest}
      value={country}
      onChange={(event) => {
        onChange(event.target.value || undefined);
      }}
    >
      {getCountries().map((country) => {
        return (
          <option key={country} value={country}>
            {country}
          </option>
        );
      })}
    </select>
  );

  useEffect(() => {
    if (country) setFlag(flags[`${country}`](`${country}`));
  }, [country]);

  return (
    <div className="form-2-container">
      <form
        className="contact-page2-form"
        onClick={() => {
          phoneRef.current === document.activeElement
            ? setIsFocused(true)
            : setIsFocused(false);
        }}
      >
        <div className="form-name-input">
          <div>
            <input
              className="cont-2"
              type="text"
              name="name"
              id="name"
              placeholder="First name"
            />
          </div>
          <div>
            <input
              className="cont-2"
              type="text"
              name="name"
              id="name"
              placeholder="Last name"
            />
          </div>
        </div>
        <div>
          <input
            className="cont-2"
            type="text"
            name="name"
            id="name"
            placeholder="Job title"
          />
        </div>
        <div>
          <input
            className="cont-2"
            type="email"
            name="email"
            id="email"
            placeholder="Work email"
          />
        </div>
        <div
          className="custom-phone-input"
          style={{
            borderBottom: isFocused
              ? '1px solid grey'
              : '1px solid rgb(210, 210, 210)',
          }}
        >
          <div className="selector-container">
            <CountrySelect
              className="country-selector"
              id="country-selector-id"
              labels={en}
              value={country ? country : setCountry('US')}
              onChange={setCountry}
              name="countrySelect"
            />
            <div className="arrow-and-flag">
              <i className="flag-container">{flag}</i>
              <i className="arrow-container">
                <ArrowDown />
              </i>
            </div>
          </div>
          <Input
            className="phone-container"
            value={
              country
                ? '+' + getCountryCallingCode(country)
                : '+1' + phoneNumber
            }
            ref={phoneRef}
            onChange={() => setPhoneNumber}
            placeholder={country ? '+' + getCountryCallingCode(country) : '+1'}
            name="phoneNumber"
          />
        </div>
        <div className="prefernce-selector-main">
          <label htmlFor="preference" className="preference-label">
            Number of employees
          </label>
          <div id="preference" size="2" className="custom-select-preference">
            <button
              className="preference-option"
              style={{
                border: isActive ? '2px solid #111926' : '1px solid #d2d2d2',
              }}
              onClick={(e) => {
                e.preventDefault();
                setIsTeamActive(false);
                setIsActive(true);
              }}
            >
              <div className="preference-selector-container">
                <User />
                <div className="preference-selector-content">
                  <p className="solo-h1">I'm a solo creater</p>
                  <p className="solo-p">
                    I need to set up an account for myself
                  </p>
                </div>
              </div>
            </button>
            <button
              className="preference-option"
              style={{
                border: isTeamActive
                  ? '2px solid #111926'
                  : '1px solid #d2d2d2',
              }}
              onClick={(e) => {
                e.preventDefault();
                setIsActive(false);
                setIsTeamActive(true);
              }}
            >
              <div className="preference-selector-container">
                <Users />
                <div className="preference-selector-content">
                  <p className="solo-h1">I'm part of a team</p>
                  <p className="solo-p">
                    {' '}
                    I need to set up an account for a team
                  </p>
                </div>
              </div>
            </button>
          </div>
        </div>
        <div>
          <button className="form-2-submit-btn" type="submit">
            Get in touch
          </button>
        </div>
      </form>
    </div>
  );
}
export default Form;
