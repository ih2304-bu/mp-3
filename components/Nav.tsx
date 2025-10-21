import {Link} from 'react-router';
import styled from "styled-components";

const StyledNav = styled.nav`
    background-color: rgb(48, 213, 200);
    width: 30%;
    @media (max-width: 750px) {
        width: 100%;
    }
`;

const StyledUl = styled.ul`
    padding-left: 0;
    list-style: none;
    display: flex;
    flex-direction: column;

    @media (max-width: 750px) {
        flex-direction: row;
    }
`;

const StyledLi = styled.li`
    background-color: white;
    border: 3px solid black;
    border-radius: 0%;
    width: 80%;
    margin: 2% auto;
    padding: 1%;
`;

const Button = styled(Link)`
    display: block;
    width: 100%;
    text-align: center;
    color: beige;
    background: #8B4513;
    padding: 5%;
    font-size: calc(1px + 1.5vw);
    text-decoration: none;

    @media (max-width: 750px) {
        display: block;
        background: #8B4513;
    }
`;

export default function Nav() {
    return(
        <StyledNav>
            <StyledUl>
                <StyledLi><Button to ={"/"}> Home</Button></StyledLi>
                <StyledLi><Button to ={"/education"}> Education</Button></StyledLi>
                <StyledLi><Button to ={"/work"}> Work Experience</Button></StyledLi>
                <StyledLi><Button to ={"/leadership"}> Leadership Experience and Activities</Button></StyledLi>
                <StyledLi><Button to ={"/projects"}> Projects</Button></StyledLi>
                <StyledLi><Button to ={"/skills"}> Skills</Button></StyledLi>
            </StyledUl>
        </StyledNav>
    );
}