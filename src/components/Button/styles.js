import styled from "styled-components";

export const ButtonContainer = styled.button`
  padding: 20px;
  border: none;
  border-radius: 15px;
  
  background-color: ${({ variant }) => {
    if (variant === 'primary') return '#FF9F0A';
    if (variant === 'success') return '#34C759';
    if (variant === 'danger')  return '#FF3B30';
    return '#E0E5EC';
  }};

  color: ${({ variant }) => {
    if (['primary', 'success', 'danger'].includes(variant)) return '#FFFFFF';
    return '#444444';
  }};
  
  font-size: 24px;
  font-weight: 700;
  flex: 1;

  box-shadow: 2px 2px 5px rgba(0,0,0,0.05);

  transition: all 0.2s ease;

  &:hover {
    opacity: 0.8;
    cursor: pointer;
    filter: brightness(0.95);
    transform: translateY(-2px);
  }

  &:active {
    transform: translateY(1px);
    box-shadow: inset 2px 2px 5px rgba(0,0,0,0.1);
  }
`;