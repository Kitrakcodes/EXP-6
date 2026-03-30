import { useState } from "react";

function RegistrationForm() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    
  });

  const [submitted, setSubmitted] = useState(false);

  const states = ["Maharashtra", "Karnataka", "Delhi", "Tamil Nadu", "Gujarat"];
  const skillOptions = ["HTML", "CSS", "JavaScript", "React"];

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "dob") {
      const birthDate = new Date(value);
      const now = new Date();

      // ❌ Prevent future DOB
      if (birthDate > now) {
        alert("Date of birth cannot be in the future!");
        return;
      }

      let years = now.getFullYear() - birthDate.getFullYear();
      let months = now.getMonth() - birthDate.getMonth();
      let days = now.getDate() - birthDate.getDate();
      let hours = now.getHours() - birthDate.getHours();
      let minutes = now.getMinutes() - birthDate.getMinutes();

      if (minutes < 0) {
        minutes += 60;
        hours--;
      }

      if (hours < 0) {
        hours += 24;
        days--;
      }

      if (days < 0) {
        const prevMonth = new Date(now.getFullYear(), now.getMonth(), 0);
        days += prevMonth.getDate();
        months--;
      }

      if (months < 0) {
        months += 12;
        years--;
      }

      const detailedAge = `${years} years, ${months} months, ${days} days, ${hours} hours, ${minutes} minutes`;

      setFormData({
        ...formData,
        dob: value,
        age: detailedAge,
      });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSkillChange = (e) => {
    const { value, checked } = e.target;
    if (checked) {
      setFormData({ ...formData, skills: [...formData.skills, value] });
    } else {
      setFormData({
        ...formData,
        skills: formData.skills.filter((s) => s !== value),
      });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    alert(`
Registration Details:

First Name: ${formData.firstName}
Last Name: ${formData.lastName}
Gender: ${formData.gender}
DOB: ${formData.dob}
Age: ${formData.age}
Skills: ${formData.skills.join(", ")}
Address: ${formData.address}
State: ${formData.state}
    `);

    setSubmitted(true);
  };

  const handleCancel = () => {
    setFormData({
      firstName: "",
      lastName: "",
      gender: "",
      dob: "",
      age: "",
      skills: [],
      address: "",
      state: "",
    });
  };

  // ✅ Confirmation Page
  if (submitted) {
    return (
      <div style={{ textAlign: "center", marginTop: "100px" }}>
        <h1>✅ Registration Done</h1>
        <p>Thank you for registering!</p>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: "500px", margin: "auto" }}>
      <h2>Registration Form</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="firstName"
          placeholder="First Name"
          value={formData.firstName}
          onChange={handleChange}
        />
        <br /><br />

        <input
          type="text"
          name="lastName"
          placeholder="Last Name"
          value={formData.lastName}
          onChange={handleChange}
        />
        <br /><br />

        <label>
          <input
            type="radio"
            name="gender"
            value="Male"
            checked={formData.gender === "Male"}
            onChange={handleChange}
          /> Male
        </label>

        <label style={{ marginLeft: "10px" }}>
          <input
            type="radio"
            name="gender"
            value="Female"
            checked={formData.gender === "Female"}
            onChange={handleChange}
          /> Female
        </label>

        <br /><br />

        <input
          type="date"
          name="dob"
          value={formData.dob}
          max={new Date().toISOString().split("T")[0]}   // ⛔ Future date disabled
          onChange={handleChange}
        />
        <br /><br />

        <input
          type="text"
          placeholder="Age"
          value={formData.age}
          readOnly
        />
        <br /><br />

        <p>Skills:</p>
        {skillOptions.map((skill) => (
          <label key={skill} style={{ marginRight: "10px" }}>
            <input
              type="checkbox"
              value={skill}
              checked={formData.skills.includes(skill)}
              onChange={handleSkillChange}
            />
            {skill}
          </label>
        ))}

        <br /><br />

        <textarea
          name="address"
          placeholder="Address"
          value={formData.address}
          onChange={handleChange}
        />
        <br /><br />

        <select name="state" value={formData.state} onChange={handleChange}>
          <option value="">Select State</option>
          {states.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>

        <br /><br />

        <button type="submit">Submit</button>
        <button type="button" onClick={handleCancel} style={{ marginLeft: "10px" }}>
          Cancel
        </button>
      </form>
    </div>
  );
}

export default RegistrationForm;