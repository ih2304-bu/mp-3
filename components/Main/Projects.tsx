import { useState, useEffect } from "react";
import styled from "styled-components";

const CalcMainStyled = styled.main`
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    background-color: grey;
    font-family: Arial, Helvetica, sans-serif;
`;

const SectionStyled = styled.section`
    background: white;
    border: 2px solid black;
    border-radius: 10px;
    padding: 2px;
    max-width: 400px;
    text-align: center;
`

const Title = styled.h2`
  color: #333;
  font-size: 26px;
  margin-bottom: 10px;
`;

const Subtitle = styled.h4`
  color: #666;
  font-size: 16px;
  margin: 0 0 20px 0;
`;

const Input = styled.input`
  display: block;
  width: 80%;
  margin: 8px auto;
  padding: 10px;
  font-size: 18px;
  border: 1px solid #aaa;
  border-radius: 6px;
  text-align: center;
`;

const ButtonRow = styled.div`
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 18px;
`;

const Button = styled.button`
  background: #007bff;
  color: white;
  border: none;
  padding: 10px 18px;
  font-size: 18px;
  border-radius: 6px;
  cursor: pointer;
  transition: background 0.2s ease;

  &:hover {
    background: #005fc9;
  }
`;

const ClearButton = styled(Button)`
  background: #ff4d4d;
  &:hover {
    background: #d63b3b;
  }
`;

const Output = styled.h3<{ color: string }>`
  margin-top: 24px;
  padding: 12px;
  border-radius: 6px;
  border: 1px solid #ccc;
  background: #fafafa;
  color: ${(props) => props.color};
  font-size: 22px;
  min-height: 40px;
`;

export default function Projects() {
    const [first, setFirst] = useState<string>("");
    const [second, setSecond] = useState<string>("");
    const [result, setResult] = useState<string>("");
    const [operation, setOperation] = useState<string>("");

    useEffect(() => {
        if (first === "" || second === "" || operation === "") {
            setResult("");
            return;
        }

        const firstNum = Number(first);
        const secondNum = Number(second);
        let value: number | string;

        switch (operation) {
            case "add":
                value = firstNum + secondNum;
                break;
            case "subtract":
                value = firstNum - secondNum;
                break;
            case "multiply":
                value = firstNum * secondNum;
                break;
            case "divide":
                value = secondNum === 0 ? "Undefined" : firstNum / secondNum;
                break;
            case "power":
                let result = 1;
                for (let i = 0; i < secondNum; i++) {
                    result *= firstNum;
                }
                value = result;
                break;
            default:
                return;
        }

        setResult(String(value));
    }, [first, second, operation]);

    const doAdd = () => setOperation("add");
    const doSubtract = () => setOperation("subtract");
    const doMultiply = () => setOperation("multiply");
    const doDivision = () => setOperation("divide");
    const doExponentiation = () => setOperation("power");

    const doClear = () => {
        setFirst("");
        setSecond("");
        setResult("");
        setOperation("");
    };
    
    // Determine output color based on result
    const outputColor = result === "" ? "black" : (Number(result) < 0 ? "red" : "black");
  
    return (
      <main>
        <h2><a href="https://github.com/ihussain2323?tab=repositories">Github</a></h2>          
        <br />
        <CalcMainStyled>
          <SectionStyled>
            <Title>Calculator</Title>
            <Subtitle>Basic Operations</Subtitle>
    
            <Input
              placeholder="First number"
              value={first}
              onChange={(e) => setFirst(e.target.value)}
              inputMode="decimal"
            />
            <Input
              placeholder="Second number"
              value={second}
              onChange={(e) => setSecond(e.target.value)}
              inputMode="decimal"
            />
    
            <ButtonRow>
              <Button onClick={doAdd}>+</Button>
              <Button onClick={doSubtract}>-</Button>
              <Button onClick={doMultiply}>x</Button>
              <Button onClick={doDivision}>÷</Button>
              <Button onClick={doExponentiation}>^</Button>
              <ClearButton onClick={doClear}>Clear</ClearButton>
            </ButtonRow>
    
            <Output color={outputColor}>{result === "" ? "—" : result}</Output>
          </SectionStyled>
        </CalcMainStyled>
      </main>
    );
  }
  
  
  
  
  
  
  