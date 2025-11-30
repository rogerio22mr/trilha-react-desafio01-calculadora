import styled from "styled-components";

export const InputContainer = styled.div`
  width: 100%;
  height: 85px;
  background-color: #2D2A37;

  display: flex;
  align-items: center;
  justify-content: flex-end;

  font-size: 24px;
  font-family: 'Roboto';

  border-radius: 15px;
  margin-bottom: 24px;

  input {
    width: 100%;
    height: 75px;
    background-color: transparent;
    border: none;

    display: flex;
    flex-direction: column;
    align-items: flex-end;
    
    padding: 0 10px;
    font-size: 32px; /* Letra maior */
    font-weight: 700;
    font-family: 'Roboto';
    color: #FFFFFF;
    text-align: right; 
  }
`;