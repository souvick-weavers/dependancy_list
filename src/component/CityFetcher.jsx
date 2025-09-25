import { memo } from "react";

const CityFetcher = ({ city, cityData, handleCityChange }) => {
  return (
    <div>
      <select name="city" id="city" onChange={handleCityChange}>
        <option value="">Select the city</option>
        {cityData &&
          cityData.length &&
          cityData.map((city, index) => {
            return (
              <option key={index} value={city?.name}>
                {city?.name}
              </option>
            );
          })}
      </select>

      <p>City: {city}</p>
    </div>
  );
};

export default memo(CityFetcher);
