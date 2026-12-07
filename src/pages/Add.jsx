import axios from "axios";
import React, { useState } from "react";

const Add = () => {
  const [jobData, setJobData] = useState({
    jobTitle: "",
    company: "",
    location: "",
    salary: "",
    jobType: "",
  });

  const onAddClick = async () => {
    try {
      if (
        jobData.jobTitle == "" ||
        jobData.company == "" ||
        jobData.location == "" ||
        jobData.salary == "" ||
        jobData.jobType == ""
      ) {
        alert("Please fill the data");
      } else {
        let apiResponse = await axios.post(
          "https://job-be-st3w.onrender.com/jobDatas",
          jobData,
        );
        if (apiResponse.status == 201) {
          alert("Successfully Added");
          setJobData({
            jobTitle: "",
            company: "",
            location: "",
            salary: "",
            jobType: "",
          });
        } else {
          alert("API call failed");
        }
      }
    } catch (error) {
      console.log(error);
      alert("API call failed");
    }
  };

  return (
    <>
      <div className="min-h-screen bg-linear-to-br from-blue-100 via-blue-300 to-blue-500 py-20">
        <div className="border-white bg-white/20 rounded-lg max-w-3xl mx-auto text-center p-5 text-xl text-blue-900">
          <div className="flex justify-evenly mb-10">
            <label htmlFor="">JOB TITLE: </label>
            <input
              onChange={(e) =>
                setJobData({
                  ...jobData,
                  jobTitle: e.target.value,
                })
              }
              value={jobData.jobTitle}
              className="border border-blue-900 rounded-xl"
              type="text"
            />
          </div>
          <div className="flex justify-evenly mb-10">
            <label htmlFor="">COMPANY: </label>
            <input
              onChange={(e) =>
                setJobData({
                  ...jobData,
                  company: e.target.value,
                })
              }
              value={jobData.company}
              className="border border-blue-900 rounded-xl"
              type="text"
            />
          </div>
          <div className="flex justify-evenly mb-10">
            <label htmlFor="">LOCATION: </label>
            <input
              onChange={(e) =>
                setJobData({
                  ...jobData,
                  location: e.target.value,
                })
              }
              value={jobData.location}
              className="border border-blue-900 rounded-xl"
              type="text"
            />
          </div>
          <div className="flex justify-evenly mb-10">
            <label htmlFor="">SALARY: </label>
            <input
              onChange={(e) =>
                setJobData({
                  ...jobData,
                  salary: e.target.value,
                })
              }
              value={jobData.salary}
              className="border border-blue-900 rounded-xl"
              type="text"
            />
          </div>
          <div className="flex justify-evenly mb-10">
            <label htmlFor="">JOB TYPE: </label>
            <input
              onChange={(e) =>
                setJobData({
                  ...jobData,
                  jobType: e.target.value,
                })
              }
              value={jobData.jobType}
              className="border border-blue-900 rounded-xl"
              type="text"
            />
          </div>

          <div>
            <button
              onClick={onAddClick}
              className="bg-blue-400 px-5 py-2 rounded-lg"
            >
              ADD
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Add;
