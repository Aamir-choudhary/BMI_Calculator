import styled from "styled-components";

export const Button = styled.button`
  width: 200px;
  height: 35px;
  font-size: 20px;
  background: linear-gradient(135deg, #000000, #2c0040, #7a005c, #d1002b);
  color: white;
  border: 1px solid transparent;
  border-radius: 5px;
  cursor: pointer;
  transition: 0.5s ease-in;

  &:hover {
    background: white;
    color: black;
    border: 1px solid black;
  }
`;

export const Outline_btn = styled(Button)`
  background: white;
  color: black;
  border: 1px solid black;

  &:hover {
    background: linear-gradient(135deg, #d1002b, #7a005c, #2c0040, #000000);
    color: white;
    border: 1px solid transparent;
  }
`;
