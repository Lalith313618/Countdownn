import React, { useState, useEffect } from "react";
import "./App.css";

function App() {

  const [time, setTime] = useState(0);
  const [start, setStart] = useState(false);

  const [hoursInput, setHoursInput] = useState("");
  const [minutesInput, setMinutesInput] = useState("");
  const [secondsInput, setSecondsInput] = useState("");

  useEffect(() => {
    let timer;

    if (start && time > 0) {
      timer = setInterval(() => {
        setTime((prevTime) => prevTime - 1);
      }, 1000);
    }

    return () => clearInterval(timer);
  }, [start, time]);

  const startTimer = () => {
    if (!start) {
      const totalTime =
        Number(hoursInput) * 3600 +
        Number(minutesInput) * 60 +
        Number(secondsInput);

      setTime(totalTime);
    }

    setStart(true);
  };
  const stopTimer = () => {
    setStart(false);
  };

  const hours = Math.floor(time / 3600);
  const minutes = Math.floor((time % 3600) / 60);
  const seconds = time % 60;

  return (
    <div className="container">
      <div className="timer-box">
        <h1>Countdown Timer</h1>

        <h2 className="time">
          {String(hours).padStart(2, "0")}:
          {String(minutes).padStart(2, "0")}:
          {String(seconds).padStart(2, "0")}
        </h2>

        <div className="input-group">
          <input type="number" placeholder="HR" value={hoursInput} onChange={(e) => setHoursInput(e.target.value)} /><br></br>
          <input type="number" placeholder="MIN" value={minutesInput} onChange={(e) => setMinutesInput(e.target.value)} /><br></br>
          <input type="number" placeholder="SEC" value={secondsInput} onChange={(e) => setSecondsInput(e.target.value)} /><br></br>
        </div><br></br>

        <div className="buttons">
          <button className="start-btn" onClick={startTimer}>Start</button><br></br>
          <button className="stop-btn" onClick={stopTimer}> Stop</button><br></br>
        </div>
      </div>
    </div>
  );
}

export default App;