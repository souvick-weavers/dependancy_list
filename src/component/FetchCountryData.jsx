import { useEffect, useState } from "react";
import api from "../config/axios";
import CountryFetcher from "./CountryFetcher";
import StateFetcher from "./StateFetcher";
import CityFetcher from "./CityFetcher";

const FetchCountryData = () => {
  const [data, setData] = useState();
  const [country, setCountry] = useState();

  const [stateData, setStateData] = useState();
  const [state, setState] = useState();

  const [cityData, setCityData] = useState();
  const [city, setCity] = useState();

  // * =============== Country Data Fetch =============== *
  const getCountryData = async () => {
    const response = await api.get("/allcountries", {
      headers: {
        Accept: "application/json",
      },
    });

    setData(response.data);
  };

  useEffect(() => {
    getCountryData();
  }, []);

  // * =============== State Data Fetch =============== *
  const getStateData = async () => {
    const response = await api.get("/states-by-countrycode", {
      params: { countrycode: country },
      headers: {
        Accept: "application/json",
      },
    });

    setStateData(response.data);
  };

  useEffect(() => {
    if (country) {
      getStateData();
    }
  }, [country]);

  // * =============== City Data Fetch =============== *
  const getCityData = async () => {
    const response = await api.get("/cities-by-countrycode-and-statecode", {
      params: {
        countrycode: country,
        statecode: state,
      },
      headers: {
        Accept: "application/json",
      },
    });

    setCityData(response.data);
  };

  useEffect(() => {
    if (country && state) {
      getCityData();
    }
  }, [state]);

  // * =============== Handle Country Change =============== *
  const handleCountryChange = (e) => {
    setCountry(e.target.value);
  };

  // * =============== Handle State Change =============== *
  const handleStateChange = (e) => {
    setState(e.target.value);
  };

  // * =============== Handle City Change =============== *
  const handleCityChange = (e) => {
    setCity(e.target.value);
  };

  return (
    <div>
      <h1>Dependency List</h1>

      <CountryFetcher
        country={country}
        data={data}
        handleCountryChange={handleCountryChange}
      />

      <StateFetcher
        state={state}
        stateData={stateData}
        handleStateChange={handleStateChange}
      />

      <CityFetcher
        city={city}
        cityData={cityData}
        handleCityChange={handleCityChange}
      />
    </div>
  );
};

export default FetchCountryData;
