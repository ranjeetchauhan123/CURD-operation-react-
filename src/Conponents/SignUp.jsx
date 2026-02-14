import React, { useState } from "react";

const SignUp = () => {
  const [formData, setFormData] = useState({
    userName: "",
    password: "",
    address: "",
  });

  const [state, setState] = useState("");
  const [gender, setGender] = useState("");
  const [check, setCheck] = useState([]);

  // input handler
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({...formData, [name]: value,
    });
  };

  // checkbox handler
  const handleCheckbox = (e) => {
    const { value, checked } = e.target;

    if (checked) {
      setCheck([...check, value]);
    } else {
      setCheck(check.filter((item) => item !== value));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log({...formData, state, gender, course: check, });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="w-full max-w-md bg-white p-8 rounded-xl shadow-lg">
        <form onSubmit={handleSubmit}>
          <h1 className="text-2xl font-bold text-center mb-6">
            Signup Form
          </h1>

          {/* Username */}
          <input
            type="text"
            name="userName"
            placeholder="Enter username"
            onChange={handleChange}
            className="w-full mb-3 px-4 py-2 border rounded-lg"
          />

          {/* Password */}
          <input
            type="password"
            name="password"
            placeholder="Enter password"
            onChange={handleChange}
            className="w-full mb-3 px-4 py-2 border rounded-lg"
          />

          {/* Address */}
          <input
            type="text"
            name="address"
            placeholder="Enter address"
            onChange={handleChange}
            className="w-full mb-3 px-4 py-2 border rounded-lg"
          />

          {/* State */}
          <select
            onChange={(e) => setState(e.target.value)}
            className="w-full mb-3 px-4 py-2 border rounded-lg"
          >
            <option value="">Select State</option>
            <option value="UP">UP</option>
            <option value="Bihar">Bihar</option>
            <option value="Prayagraj">Prayagraj</option>
          </select>

          {/* Gender */}
          <div className="mb-3">
            <input
              type="radio"
              name="gender"
              value="Male"
              onChange={(e) => setGender(e.target.value)}
            /> Male
            <input
              type="radio"
              name="gender"
              value="Female"
              onChange={(e) => setGender(e.target.value)}
              className="ml-4"
            /> Female
          </div>

          {/* Course */}
          <div className="mb-4">
            <input type="checkbox" value="Full Stack" onChange={handleCheckbox} /> Full Stack
            <br />
            <input type="checkbox" value="Java" onChange={handleCheckbox} /> Java
            <br />
            <input type="checkbox" value="Python" onChange={handleCheckbox} /> Python
          </div>

          <button className="w-full bg-green-500 text-white py-2 rounded-lg">
            Submit
          </button>
        </form>
      </div>
    </div>
  );
};

export default SignUp;
