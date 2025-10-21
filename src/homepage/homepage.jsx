import creativity from '../assets/creativity.jpg';
import future from '../assets/future.jpg';
import innovation from '../assets/innovation.jpeg';
import mainquotebackground from '../assets/mainquotebackground.png';
import homepage from "./homepage.module.css";
import styled from 'styled-components';

const HomePageStyled = styled.div`
    max-width: 100vw;
    flex: 1;
    display: flex;
    flex-direction: column;
    text-align: center;
`;

const QuoteBackground = styled.div`
    flex: 1;
    background-image:
    linear-gradient(
      to bottom,
      rgba(0,0,0,.55) 0%,
      rgba(0,0,0,.35) 40%,
      rgba(0,0,0,.20) 100%
    ),
    url(${p => p.$bg});
    background-size: cover;
    background-position: center;
    background-repeat: no-repeat;
    display: flex;
    align-items: center;
    justify-content: center;
`;

const InspirationalQuote = styled.div`
    color: var(--text);
    font-size:  clamp(1rem, 2vw + 1rem, 2rem);
    min-height: 50vh;      
    max-width: 60%;         
    padding: 2rem;
    display: flex;
    text-align: center;
    align-items: center;
    justify-content: center;
    min-width: 400px;
`;

const InfoCards = styled.div`
    margin: 0 auto;
    padding: 1rem 0;
    display: flex;
    justify-content: center;
    align-items: flex-start;
    max-width: 80%; 
    gap: 1rem;
    @media(max-width: 700px){
        flex-direction: column;
    }
`;

const InfoCard = styled.div`
    
    color: var(--muted);
    font-size: clamp(1.25rem,2vw + 1.25rem, 1.5rem )
    @media(max-width: 700px){
        max-width: 90%;
        flex: 0 1 90%;
    }
    @media(min-width: 701px){
        max-width: calc(90%/3);
        flex: 0 1 30%;
    }
`;

const InfoImageContainer = styled.div`
    max-width: 100%;
    aspect-ratio: 4/5;
`;

const InfoImage = styled.img`
    height: 100%;
    width: 100%;
    object-fit: cover;
`;

export function HomePage(){
    return (
        <HomePageStyled>
            <QuoteBackground $bg = {mainquotebackground}>
                <InspirationalQuote>
                    {"Innovation isn’t just about technology — it’s about reimagining how we live, dress, and connect. Our shop fuses style with innovation, transforming everyday essentials into statements of the future."}
                </InspirationalQuote>
            </QuoteBackground>
            <InfoCards>
                <InfoDisplayCard imgUrl= {creativity} quote="Here, fashion meets innovation in every stitch, circuit, and sparkle." />
                <InfoDisplayCard imgUrl= {future} quote="We turn everyday essentials into statements of the future." />
                <InfoDisplayCard imgUrl= {innovation} quote="Our world is where creativity evolves into innovation." />
            </InfoCards>
        </HomePageStyled>
    );
}


function InfoDisplayCard({imgUrl = "", quote = ""}){
    return (
        <InfoCard>
            <InfoImageContainer>
                <InfoImage src={imgUrl} alt="" srcSet={imgUrl}/>
            </InfoImageContainer>
            <div className="infoQuote">{quote}</div>
        </InfoCard>
    );
}