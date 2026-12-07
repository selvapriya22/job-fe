import axios from "axios";
import React, { useEffect, useState } from "react";

const Display = () => {
  const [jData, setJData] = useState([]);

  useEffect(() => {
    getJobData();
  }, []);

  const getJobData = async () => {
    try {
      let apiResponse = await axios.get(" https://job-be-st3w.onrender.com/jobDatas");
      if (apiResponse.status == 200) {
        setJData(apiResponse.data);
      } else {
        alert("API call failed, failed to edit data");
      }
    } catch (error) {
      console.log(error);
      alert("API call failed");
    }
  };

  const onDeleteClick = async (id) => {
    try {
      let apiResponse = await axios.delete(
        `https://job-be-st3w.onrender.com/jobDatas/${id}`,
      );
      if (apiResponse.status == 200) {
        alert("Successfully Deleted");
        getJobData();
      } else {
        alert("API call failed, failed to delete");
      }
      {
      }
    } catch (error) {
      console.log(error);
      alert("API call failed");
    }
  };

  return (
    <>
      <div className="min-h-screen bg-linear-to-br from-blue-100 via-blue-300 to-blue-500 py-20">
        <table className="mx-auto">
          <thead className="bg-blue-400 border-separate border border-white">
            <tr>
              <th className="px-15 py-5">JOB TITLE</th>
              <th className="px-15">COMPANY</th>
              <th className="px-15">LOCATION</th>
              <th className="px-15">SALARY</th>
              <th className="px-15">JOB TYPE</th>
              <th className="px-20">ACTION</th>
            </tr>
          </thead>
          <tbody className="text-center">
            {jData.map((eachData, index) => (
              <tr key={index}>
                <td>{eachData.jobTitle}</td>
                <td>{eachData.company}</td>
                <td>{eachData.location}</td>
                <td>{eachData.salary}</td>
                <td>{eachData.jobType}</td>
                <td>
                  <div className="flex justify-evenly">
                    <button>EDIT</button>
                    <button onClick={() => onDeleteClick(eachData.id)}>
                      DELETE
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
};

export default Display;
