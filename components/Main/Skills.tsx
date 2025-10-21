import styled from "styled-components";

const SkillsTitle = styled.div`
    text-align: center;
    font-size: calc(14px + 0.8vw);
`;

const SkillsList = styled.ul`
    margin: 20px 0;
    font-size: calc(12px + 0.6vw);
`;

export default function Skills() {
    return(
        <main>
            <SkillsTitle>
                <h1>Skills</h1>
                <p>My skills:</p>
            </SkillsTitle>
            <br />

            <h2>Mathematics Background:</h2>
            <br />

            <SkillsList>
                <li>Proof-Based Mathematics</li>
                <li>Socratic Reasoning for Mathematical Education</li>
                <li>Olympiad Style Mathematical Reasoning</li>
            </SkillsList>
            <br />

            <h2>Computer Science Background:</h2>
            
            <SkillsList>
                <li>Python</li>
                <li>Java</li>
                <li>LateX</li>
                <li>Vector Databases</li>
                <li>Ray Workers</li>
                <li>Hugging Face Products</li>
                <li>Distributed Inference for LLMS</li>
            </SkillsList>
            <br />

            <h2>Soft Skills:</h2>
            <SkillsList>
                <li>Pitching</li>
                <li>Team Management</li>
                <li>Public Speaking</li>
            </SkillsList>
            <br />

            <h2>Languages:</h2>
            <SkillsList>
                <li>English (Proficient)</li>
                <li>Urdu (Moderate)</li>
                <li>Hindi (Moderate)</li>
                <li>French (Elementary)</li>
            </SkillsList>
        </main>
    );
}