import { Link } from 'react-router';
import styled from 'styled-components';

const SignUpIcon = styled.img`
    max-width: 2rem;
`;

const FooterStyled = styled.div`
    flex: 0 0 100%;
    width: 100%;
    background: var(--surface);
    align-items: center;
    display: flex;
    justify-content: center;
    border-top: 1px solid var(--border);
    border-bottom: 1px solid var(--border);
`;

const InnerFooterStyled = styled.div`
    display: flex;
    justify-content: center;
    align-items: center;
    color: var(--text);
    width: 80%;
    max-width: 1200px;
    @media (max-width: 700px){
        flex-direction: column;
        gap: 1rem;
    }
`;

const FooterSectionStyled = styled.div`
    flex: 1;
`;

const InnerFooterSectionStyled = styled.div`
    display: flex;
    gap: 1rem;
    flex-direction: column;
    justify-content: center;
    align-items: center;
`;

const SignUpSection = styled.div`
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-direction: column;
`;

const SignUpSectionInner = styled.div`
    border-radius: 0.2rem;
    background: var(--elevated);
    border: 1px solid var(--border);
    box-shadow: 0.5rem 0.5rem 0.5rem 0.5rem var(--shadow);
`;

const ContactStyled = styled.div`
    flex: 1;
`;

const SectionLink = styled(Link)`
    color: var(--muted);
    &:hover { color: var(--accent); }
`;

const InnerContactStyled = styled.div`
    background: var(--elevated);
    border: 1px solid var(--border);
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap: 1rem;
    box-shadow: 0.5rem 0.5rem 0.5rem 0.5rem var(--shadow);
`;

const FooterTitle = styled.span`
    font-size: 2rem;
`;

function SignUp({currentDeals = "Sign Up Today to recieve updates on deals!", imgSrc = null}){
    return (
        <SignUpSection>
            <SignUpSectionInner>
                <form action="" method="post">
                    <input type="email" name="dealsEmail" id="" className="DealsText" placeholder="Example: daves@gmail.com"/>
                    <button type="submit" className="signUp">Sign Up</button>
                </form>
                <span className="currentDeals"> {currentDeals}</span>   
            </SignUpSectionInner>
            <div className="iconImages">
                {imgSrc && imgSrc.map((iconImg, i) => (<Link key = {iconImg.imgSrc + i} to = {iconImg.path} ><SignUpIcon src={iconImg.imgSrc} alt="" /></Link>))}
            </div>
        </SignUpSection>
    );
}

function FooterSection({title = "Section", links = [{to: "/", name: "home"}]}){
    return (
        <FooterSectionStyled>
            <InnerFooterSectionStyled>
                <FooterTitle>
                    {title}
                </FooterTitle>
                {links.map(link => (
                    <SectionLink key = {title + link.name}  className="FooterSecionLink" to = {link.to}>{link.name}</SectionLink>
                ))}
            </InnerFooterSectionStyled>
        </FooterSectionStyled>
    );
}

function Contact({phoneNumber = "555-555-5555", email = "sample@gmail.com", address = "123456 Road Ave, SomeCity, State"}){
    return (
        <ContactStyled>
            <InnerContactStyled>
                <FooterTitle>
                Contacts
                </FooterTitle>
                <div className="PhoneNumber">{phoneNumber}</div>
                <div className="Email">{email}</div>
                <div className="address">{address}</div>
            </InnerContactStyled>
        </ContactStyled>
    );
}

export function Footer({sections = null, 
    phoneNumber = "555-555-5555", email = "sample@gmail.com", address = "123456 Road Ave, SomeCity, State",
    currentDeals = "Sign Up Today to recieve updates on deals!", imgSrc = null}){
    return (
        <FooterStyled>
            <InnerFooterStyled>
                {sections && sections.map((section, i) => (
                    <FooterSection key = {section.title + i} title = {section.title} links = {section.links}/>
                ))}
                <SignUp currentDeals = {currentDeals} imgSrc={imgSrc} />
                <Contact phoneNumber={phoneNumber} email={email} address={address} />
            </InnerFooterStyled>
        </FooterStyled>
    );
}
