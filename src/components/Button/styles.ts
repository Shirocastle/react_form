import styled from 'styled-components';
import { IButtonProps } from './types';


export const ButtonContainer = styled.button.attrs({
  type: "button",
})<React.ButtonHTMLAttributes<HTMLButtonElement>>`
    width: 100%;
    height: 42px;
    background-color: #81259D;
    color: #FFF;

    border: 1px solid #81259D;
    border-radius: 21px;
  
    opacity: ${(props) => props.disabled? 1:0.4};

    &:hover {
        opacity: 0.6;
        cursor:pointer;
    }

`