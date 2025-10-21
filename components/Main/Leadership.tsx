import styled from "styled-components";

const WorkTitle = styled.div`
    text-align: center;
`;

const DatesAndLoc = styled.h4`
    text-align: right;
`;

const ExperienceList = styled.ul`
    margin: 20px 0;
`;

export default function Leadership() {
    return(
        <main>
            <WorkTitle>
                <h1>Leadership Experience and Activities</h1>
                <p>My leadership experience and Activities are as follows:</p>
            </WorkTitle>
            <br />

            <h2>Boston University South Asian Muslim Initiative</h2>
            <h3>Advisor and Charter Member</h3>
            <DatesAndLoc>Febuary 2025 -</DatesAndLoc>
            <DatesAndLoc>Boston, MA</DatesAndLoc>
            <br />

            <ExperienceList>
                <li>Leading advisoral responsiilities for the BU South Asian Muslim Initiative (SAMI) which aims to shed light on humanitarian issues facing the South Asian subcontinent.</li>
                <li>Collaborating with local Boston businesses such as Luxor Cafe to come on campus and conduct operations at SAMI's events.</li>
                <li>Organizing brand deals with South Asian influencers such as Gym Jao, a New York based fitness and fashion enterprise.</li>
            </ExperienceList>
            <br />
            <br />

            <h2>Boston University Finance & Investment Club</h2>
            <h3>Quantitative Junior & Mentee</h3>
            <DatesAndLoc>October 2024-</DatesAndLoc>
            <DatesAndLoc>Boston, MA</DatesAndLoc>
            <br />
            
            <ExperienceList>
                <li>Developing expertise in quantitative finance with the BUAlpha subdivision by using Python for data analysis, statistical modeling,
                    and algorithmic ML strategies through hands-on projects and discussions.</li>
                <li>Participating in biweekly sessions exploring equity research, fintech, and the intersection of AI and investing.</li>
            </ExperienceList>
        </main>
    );
}