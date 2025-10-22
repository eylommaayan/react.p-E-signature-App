import React, { useState, useEffect } from "react";
import Title from "./components/Title";
import "./App.css";

export default function EsignatureApp() {
  const [name, setName] = useState("Your signature");
  const [date, setDate] = useState("");

  const handleNameChange = (e) => setName(e.target.value);
  const handleDateChange = (e) => setDate(e.target.value);

  const inputStyle = {
    border: "none",
    borderBottom: "2px dotted",
    outline: "none",
    padding: ".35rem 0",
  };

  // רק פעם אחת כשנטען
  useEffect(() => {
    const prev = document.body.style.background;
    document.body.style.background = "#eee";
    return () => (document.body.style.background = prev);
  }, []);

  return  (
    <div className="container text-center ">
      <Title classes="title" >{name}</Title>

      <Title classes="main-title mb-4">
        {!date ? "DoB" : date}
      </Title>

      <p>
        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Deserunt quia,
        nemo quam repudiandae molestiae dignissimos quod in tempore numquam
        voluptatibus? Similique sequi ea pariatur nisi natus? Inventore voluptate
        dolor error.
      </p>

      <footer
        className="d-flex"
        style={{
          justifyContent: "space-around",
          position: "relative",
          top: "40vh",
        }}
      >
        <input
          type="date"
          value={date}
          style={inputStyle}
          onChange={handleDateChange}
        />
        <input
          type="text"
          value={name}
          style={inputStyle}
          onChange={handleNameChange}
        />
      </footer>
    </div>
  );
}
