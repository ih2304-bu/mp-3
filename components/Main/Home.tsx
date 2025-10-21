import photo from "../../src/assets/Profile.png";
import styled from "styled-components";

const StyledPhoto = styled.img`
    display: block;
    margin: 0 auto 20px auto;
    max-width: 60%;
    height: auto;
`;




export default function Home() {
    return(
        <main>
                <StyledPhoto src={photo} alt="A picture of Ibrahim Hussain" />
                <p>My name is Ibrahim, and I am a student at Boston University majoring in Mathematics and Computer Science. I am also the CEO of Athens AI Technologies Inc. where I hope to revolutionaize the way students learn with AI.</p>
                <br />
                <p>I am from New York and Florida. Over the years, I have found myself pursuing a multitude of hobbies and pathways. In this page I hope to showcase some of these achievements, skills, projects, and more.</p>

        </main>
    );
}