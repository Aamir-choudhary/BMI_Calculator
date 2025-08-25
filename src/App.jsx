import "./App.css";
import styled from "styled-components";
import { Button, Outline_btn } from "./Button";
import { useState } from "react";

function App() {
  const percentiles = {
    male: {
      5: [13.8, 16.6, 18.0],
      10: [14.2, 19.6, 22.2],
      15: [16.6, 23.6, 26.9],
      19: [18.5, 25.0, 30.0],
    },
    female: {
      5: [13.6, 16.2, 18.0],
      10: [14.0, 19.0, 21.8],
      15: [16.4, 23.0, 26.5],
      19: [18.0, 24.0, 29.0],
    },
  };

  const [Height, setHeight] = useState();
  const [Weight, setWeight] = useState();
  const [Bmi, setBmi] = useState();
  const [Age, setAge] = useState();
  const [Halth, setHalth] = useState();
  const [Gender, setGender] = useState();
  const [Halthcolor, setHaltcolor] = useState("black");

  const Result = (e) => {
    e.preventDefault();
    let h = Number(Height) * 0.3048;
    let w = Number(Weight);
    let A = Number(Age);
    let G = Gender;
    let bmiValue;

    if (h > 0 && w > 0 && A >= 2 && A <= 120) {
      bmiValue = w / (h * h);
      setBmi(bmiValue.toFixed(1));
    } else {
      setBmi("Invalid Input");
      return;
    }

    if (A >= 2 && A <= 19) {
      let table = percentiles[G];
      let nearestAge = Object.keys(table)
        .map(Number)
        .reduce((prev, curr) =>
          Math.abs(curr - A) < Math.abs(prev - A) ? curr : prev
        );
      let [p5, p85, p95] = table[nearestAge];
      if (bmiValue < p5) {
        setHalth("Underweight ⚠️");
        setHaltcolor("#e8960f");
      } else if (bmiValue < p85) {
        setHalth("Normal ✅");
        setHaltcolor("green");
      } else if (bmiValue < p95) {
        setHalth("Overweight ⚡");
        setHaltcolor("red");
      } else {
        setHalth("Obese ❌");
        setHaltcolor("darkred");
      }
    }

    if (A >= 20) {
      if (bmiValue < 18.5) {
        setHalth("Underweight ⚠️");
        setHaltcolor("#e8960f");
      }
      if (bmiValue >= 18.5 && bmiValue <= 24.9) {
        setHalth("Normal ✅");
        setHaltcolor("green");
      }
      if (bmiValue >= 25 && bmiValue <= 29.9) {
        setHalth("Overweight ⚡");
        setHaltcolor("red");
      }
      if (bmiValue >= 30) {
        setHalth("obesity ❌");
        setHaltcolor("darkred");
      }
    }
  };
  const reload = () => {
    setHeight("");
    setWeight("");
    setAge("");
    setBmi(null);
    setGender("");
    setHalth("");
  };

  return (
    <Wrapper>
      <BMI>
        <form className="Form" onSubmit={Result}>
          <h1>BMI Calculator</h1>
          <div className="controle">
            <label htmlFor="gender">Gender </label>
            <input
              type="text"
              id="gender"
              value={Gender || ""}
              name="gender"
              placeholder="Enter Gender"
              onChange={(e) => setGender(e.target.value)}
            />
          </div>
          <div className="controle">
            <label htmlFor="Age">Age (y)</label>
            <input
              type="text"
              id="Age"
              value={Age || ""}
              name="Age"
              placeholder="Enter Age value"
              onChange={(e) => setAge(e.target.value)}
            />
          </div>
          <div className="controle">
            <label htmlFor="Weight">Weight (kg)</label>
            <input
              type="text"
              id="Weight"
              name="Weight"
              value={Weight || ""}
              placeholder="Enter Weight value"
              onChange={(e) => setWeight(e.target.value)}
            />
          </div>
          <div className="controle">
            <label htmlFor="Height">Height (foot)</label>
            <input
              type="text"
              id="Height"
              name="Height"
              value={Height || ""}
              placeholder="Enter Height value"
              onChange={(e) => setHeight(e.target.value)}
            />
          </div>
          <Button className="btn" type="Submit">
            Submit
          </Button>
          <Outline_btn className="btn" type="button" onClick={() => reload()}>
            Reload
          </Outline_btn>
          <h3>Your BMI is : {Bmi} </h3>
          <p
            style={{ color: Halthcolor, fontWeight: "bold", fontSize: "18px" }}
          >
            {Halth}
          </p>
        </form>
      </BMI>
    </Wrapper>
  );
}

export default App;

const Wrapper = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  width: 100vw;
  background: linear-gradient(135deg, #000000, #2c0040, #7a005c, #d1002b);
`;

const BMI = styled.div`
  .Form {
    display: flex;
    flex-direction: column;
    gap: 15px;
    background: white;
    padding: 30px;
    border-radius: 12px;
    box-shadow: 0 6px 12px rgba(0, 0, 0, 0.1);
    width: 300px;
    align-items: center;
    padding: 50px 30px;
  }

  .Form h1 {
    font-size: 35px;
    padding-bottom: 20px;
    font-weight: bold;
  }

  .controle label {
    position: absolute;
    top: -8px;
    left: 20px;
    background-color: white;
    padding: 0 6px;
    font-size: 14px;
    color: #333;
    pointer-events: none;
  }
  .controle input {
    height: 35px;
    width: 280px;
    border: 2px solid black;
    border-radius: 5px;
    padding-left: 10px;
  }

  .controle {
    position: relative;
    width: 100%;
    display: flex;
    flex-direction: column;
    margin-bottom: 10px; /* हर field के बीच gap */
  }
`;
