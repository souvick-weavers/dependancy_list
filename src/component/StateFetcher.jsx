import { memo } from "react";

const StateFetcher = ({ state, stateData, handleStateChange }) => {
  return (
    <div>
      <select name="state" id="state" onChange={handleStateChange}>
        <option value="">Select the state</option>
        {stateData &&
          stateData.length &&
          stateData.map((state, index) => {
            return (
              <option key={index} value={state?.isoCode}>
                {state?.name}
              </option>
            );
          })}
      </select>

      <p>State: {state}</p>
    </div>
  );
};

export default memo(StateFetcher);
