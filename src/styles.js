import styled from "styled-components";

export const Container = styled.div`
  width: 100%;
  height: 100vh;
  background-color: #F0F2F5;

  display: flex;
  justify-content: center;
  align-items: center;
`;

export const Content = styled.div`
  width: 350px;
  min-height: 350px;
  background-color: #FFF;

  padding: 20px;
  border-radius: 24px;
  box-shadow: 0px 10px 40px rgba(0, 0, 0, 0.1);
`;

export const Row = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
  gap: 12px;
`;

export const Column = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: center;
`;