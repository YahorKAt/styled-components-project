import styled, {css} from "styled-components";
import {MyAnimation} from "../styles/animations/Animations";

type StyledBtnProps = {
    fontSize?: string
    color?: string
    btnType?: "primary" | "outlined"
}

export const StyledBtn = styled.button<StyledBtnProps>`
    border: none;
    border-radius: 10px;
    background-color: ${props => props.color || "white"};
    padding: 10px 20px;
    color: #302c2c;
    font-size: ${props => props.fontSize || "2rem"};
    font-weight: bold;

    &:hover {
        animation: ${MyAnimation} 10s ease-in-out infinite;
    }

    ${props => props.btnType === "outlined" && css<StyledBtnProps>`
        border: 2px solid ${props => props.color || "#fb3f78"};
        color: ${props => props.color || "#fb3f78"};
        background-color: transparent;

        &:hover {
            border-color: #4053cc;
            color: #4053cc;
            background-color: transparent;
        }
    `}

    ${props => props.btnType === "primary" && css<StyledBtnProps>`
        background-color: ${props => props.color || "#fb3f78"};
        color: white;

        &:hover {
            background-color: #4053cc;
            animation: ${MyAnimation} 10s ease-in-out infinite;
        }
    `}
`