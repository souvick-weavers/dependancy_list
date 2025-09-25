import { memo } from "react";

const CountryFetcher = ({ country, data, handleCountryChange }) => {
  return (
    <div>
      <select name="country" id="country" onChange={handleCountryChange}>
        <option value="">Select the country</option>
        {data &&
          data.length &&
          data.map((country, index) => {
            return (
              <option key={index} value={country?.isoCode}>
                {country?.name}
              </option>
            );
          })}
      </select>

      <p>Country: {country}</p>
    </div>
  );
};

export default memo(CountryFetcher);
