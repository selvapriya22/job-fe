import axios from "axios";
import React, { useEffect, useState } from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Modal from "@mui/material/Modal";
import { TextField } from "@mui/material";

const Display = () => {
  const [jData, setJData] = useState([]);

  const [open, setOpen] = useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const [singleData, setSingleData] = useState({
    jobTitle: "",
    company: "",
    location: "",
    salary: "",
    jobType: "",
  });

  useEffect(() => {
    getJobData();
  }, []);

  const getJobData = async () => {
    try {
      let apiResponse = await axios.get(
        "https://job-be-st3w.onrender.com/jobDatas",
      );
      if (apiResponse.status == 200) {
        setJData(apiResponse.data);
      } else {
        alert("API call failed, failed to get data");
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

  const getSingleData = async (id) => {
    try {
      let apiResponse = await axios(
        `https://job-be-st3w.onrender.com/jobDatas/${id}`,
      );
      if (apiResponse.status == 200) {
        setSingleData(apiResponse.data);
      } else {
        alert("API call failed, failed to fetch data");
      }
    } catch (error) {
      console.log(error);
      alert("API call failed");
    }
  };

  const onEditClick = async () => {
    try {
      let apiResponse = await axios.put(
        `https://job-be-st3w.onrender.com/jobDatas/${singleData.id}`,
        singleData,
      );
      if (apiResponse.status) {
        getJobData();
        setOpen(false);
      } else {
        alert("API call failed, failed to edit data");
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
                    <button
                      onClick={() => {
                        getSingleData(eachData.id);
                        handleOpen();
                      }}
                    >
                      EDIT
                    </button>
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

      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box
          sx={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: 800,
            bgcolor: "background.paper",
            border: "2px solid #000",
            boxShadow: 24,
            p: 4,
            overflow: "auto",
          }}
        >
          <Typography
            sx={{ textAlign: "center" }}
            id="modal-modal-title"
            variant="h6"
            component="h2"
          >
            EDIT
          </Typography>

          <Box sx={{ display: "flex", justifyContent: "space-evenly", mb: 5 }}>
            <Typography sx={{ mt: 2 }}>JOB TITLE: </Typography>
            <TextField
              sx={{ width: "65%" }}
              label="Job Title"
              variant="outlined"
              value={singleData.jobTitle}
              onChange={(e) =>
                setSingleData({ ...singleData, jobTitle: e.target.value })
              }
            />
          </Box>

          <Box sx={{ display: "flex", justifyContent: "space-evenly", mb: 5 }}>
            <Typography sx={{ mt: 2 }}>COMPANY: </Typography>
            <TextField
              sx={{ width: "65%" }}
              label="Company"
              variant="outlined"
              value={singleData.company}
              onChange={(e) =>
                setSingleData({ ...singleData, company: e.target.value })
              }
            />
          </Box>

          <Box sx={{ display: "flex", justifyContent: "space-evenly", mb: 5 }}>
            <Typography sx={{ mt: 2 }}>LOCATION: </Typography>
            <TextField
              sx={{ width: "65%" }}
              label="Location"
              variant="outlined"
              value={singleData.location}
              onChange={(e) =>
                setSingleData({ ...singleData, location: e.target.value })
              }
            />
          </Box>
          <Box sx={{ display: "flex", justifyContent: "space-evenly", mb: 5 }}>
            <Typography sx={{ mt: 2 }}>SALARY: </Typography>
            <TextField
              sx={{ width: "65%" }}
              label="Salary"
              variant="outlined"
              value={singleData.salary}
              onChange={(e) =>
                setSingleData({ ...singleData, salary: e.target.value })
              }
            />
          </Box>
          <Box sx={{ display: "flex", justifyContent: "space-evenly", mb: 5 }}>
            <Typography sx={{ mt: 2 }}>JOB TYPE: </Typography>
            <TextField
              sx={{ width: "65%" }}
              label="Job Type"
              variant="outlined"
              value={singleData.jobType}
              onChange={(e) =>
                setSingleData({ ...singleData, jobType: e.target.value })
              }
            />
          </Box>

          <Button onClick={onEditClick}>EDIT</Button>
        </Box>
      </Modal>
    </>
  );
};

export default Display;
