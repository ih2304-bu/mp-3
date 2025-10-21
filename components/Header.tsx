import styled from "styled-components";

const HeaderStyled = styled.header`
    background-color: cadetblue;
    padding: 25px;
    text-align: left;
    font-family: Helvetica, sans-serif;
    width: 100%;
    box-sizing: border-box;
    @media (max-width: 750px) {
    text-align: center;
    }
`;




export default function Header() {
    return(
        <HeaderStyled>
            <h1>Ibrahim Hussain's Resume</h1>
            <p>A digital place to view Ibrahim's background and achievements</p>
        </HeaderStyled>
    );
}
   