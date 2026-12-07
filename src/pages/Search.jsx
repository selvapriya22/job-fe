import axios from "axios";
import React, { use, useEffect, useState } from "react";

const Search = () => {
  const [joData, setJoData] = useState([]);
  const [dummyData, setDummyData] = useState([]);

  useEffect(() => {
    getData();
  }, []);

  const getData = async () => {
    try {
      let apiResponse = await axios.get("https://job-be-st3w.onrender.com/jobDatas");
      if (apiResponse.status == 200) {
        setJoData(apiResponse.data);
        setDummyData(apiResponse.data);
      } else {
        alert("API call failed, failed to fetch data");
      }
    } catch (error) {
      console.log(error);
      alert("API call failed");
    }
  };

  const onSearch = (value) => {
    let filteredData = dummyData.filter((eachData) =>
      eachData.jobTitle.toLowerCase().includes(value.toLowerCase()),
    );

    setJoData(filteredData);
  };

  return (
    <>
      <div className="min-h-screen bg-linear-to-br from-blue-100 via-blue-300 to-blue-500 py-20">
        <div className="text-2xl px-120 text-blue-700 flex gap-10">
          <label htmlFor="">SEARCH JOB</label>
          <input
            onChange={(e) => onSearch(e.target.value)}
            className="border border-white bg-white/20"
            type="text"
          />
        </div>

        <div className="grid grid-cols-3 gap-5 mt-10">
          {joData.map((eachData, index) => (
            <div
              className="border border-white bg-white/20 rounded-lg p-5 text-center"
              key={index}
            >
              <h1>JOB TITLE: {eachData.jobTitle} </h1>
              <h1>COMPANY: {eachData.company}</h1>
              <h1>LOCATION: {eachData.location}</h1>
              <h1>SALARY: {eachData.salary}</h1>
              <h1>JOB TYPE: {eachData.jobType} </h1>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Search;
