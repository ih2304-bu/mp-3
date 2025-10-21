import styled from "styled-components";

const FooterStyled = styled.footer`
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




export default function Footer() {
    return(
        <FooterStyled>
            <p>All rights reserved to ibrahim &#169;</p>
        </FooterStyled>
    );
}