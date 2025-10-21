import styled from "styled-components";
import buLogo from "../../src/assets/Boston-University-Emblem.png";

const EducationTitle = styled.div`
    text-align: center;
`;

const StyledImg = styled.img`
    max-width: 50%;
    height: auto;
    display: block;
    margin: 0 auto;
`;

const DatesAndGPA = styled.h4`
    text-align: right;
`;

const CourseworkList = styled.ul`
    margin: 20px 0;
`;

export default function Education() {
    return(
        <main>
            <EducationTitle>
                <h1>Education</h1>
                <p>My education is as follows:</p>
                <StyledImg src={buLogo} alt="A picture of Boston University's logo"/>
            </EducationTitle>

            <h2>Boston University</h2>
            <h3>Bachelor of Arts in Mathematics, Computer Science</h3>
            <DatesAndGPA>September 2024 - August 2027 (Expected)</DatesAndGPA>
            <DatesAndGPA>Cumulative Undergraduate GPA: 3.65</DatesAndGPA>
            <br />
            <br />

            <h4>Relevant Coursework:</h4>
            <CourseworkList>
                <li>Calculus I, II, III</li>
                <li>Linear Algebra</li>
                <li>Differential Equations</li>
                <li>Modern Algebra</li>
                <li>Real Analysis</li>
                <li>Number Theory</li>
                <li>History of Mathematics</li>
                <li>Introduction to Computer Science I and II</li>
                <li>Combinatorics Structures</li>
                <li>Probability and Computing</li>
                <li>Web-App Development</li>
            </CourseworkList>
        </main>
    );
}
