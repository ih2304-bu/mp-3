import Nav from "./Nav.tsx";
import Header from "./Header.tsx";
import Footer from "./Footer.tsx";
import styled from "styled-components";
import {Routes, Route} from "react-router";
import Home from "./Main/Home.tsx";
import Education from "./Main/Education.tsx";
import Work from "./Main/Work.tsx";
import Leadership from "./Main/Leadership.tsx";
import Projects from "./Main/Projects.tsx";
import Skills from "./Main/Skills.tsx";

const DivStyled = styled.div`
    width: 80vw;
    margin: 0 auto;
    min-height: 100vh;
    display: flex;
    flex-direction: column;
`

const FRow = styled.div`
    display: flex;
    flex-direction: row;
    width: 100%;
    flex: 1;
    
    @media (max-width:750px){
        flex-direction: column;
    }
`;

const StyledMain = styled.main`
    text-align: left;
    background-color: rgb(253, 238, 186);
    flex: 1;
    width: 70%;
    padding: 5px 10px;
    min-height: calc(100vh - 120px);

    @media (max-width: 750px) {
    width: 100%;
    min-height: calc(100vh - 200px);
    }
    `;

export default function Root() {
    return(
        <DivStyled>
            <Header/>
            <FRow>
                <Nav/>
                <StyledMain>
                    <Routes>
                        <Route path="/" element={<Home/>} />
                        <Route path="/education" element={<Education/>} />
                        <Route path="/work" element={<Work/>} />
                        <Route path="/leadership" element={<Leadership/>} />
                        <Route path="/projects" element={<Projects/>} />
                        <Route path="/skills" element={<Skills/>} />
                    </Routes>
                </StyledMain>
            </FRow>
            <Footer/>
        </DivStyled>
    );
}