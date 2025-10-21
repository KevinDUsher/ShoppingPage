import { Link } from 'react-router';
import styled from 'styled-components';

const HeaderBar = styled.div`
  flex: 0 0 100%;
  display: flex;
  gap: 0.75rem;
  align-items: center;
  justify-content: center;
  max-width: 100%;
  width: 100%;
  height: 10vh;
  padding: 1rem .75rem;
  background: var(--surface);
  border-top: 1px solid var(--border);
  border-bottom: 1px solid var(--border);
`;

const HeaderLink = styled(Link)`
    max-width: calc(100%/3);
    max-height: 100%;
  display: inline-flex;
  align-items: center;
  gap: .5rem;
  padding: .5rem .75rem;
  border-radius: 10px;
  text-decoration: none;
  color: var(--text);
  &:hover { background: rgba(255,255,255,.06); }
`;

const LinkIcon = styled.img`
  height: clamp(2rem, 4rem, 4rem)
`; 

const CartBadge = styled.div`
  min-width: 1.25rem;
  height: 1.25rem;
  padding: 0 .35rem;            
  border-radius: 999px;         
  background: var(--accent);
  color: #0b0b0b;
  font-size: .75rem;
  font-weight: 700;
  line-height: 1;
  display: inline-flex;
  align-items: center;
  justify-content: center;
`;


function HeaderItem({name = "Item", to = "/", imgSrc = null}){
    return (
        <HeaderLink to={to}>
        {imgSrc && <LinkIcon src= {imgSrc} />}
        {(name != "Item") && name}
        </HeaderLink> 
    );
}

export function Header({items = [{name : "Item", path : "/", imgSrc : null}], cart = []}){
    const totalItems = cart.reduce((sum, item) => {
        const count = Number(item.count) || 0;
        return sum + count;
    }, 0);
    return (
        <HeaderBar>
            {items.map( item =>(
                (item.name !== "cartpage")?(<HeaderItem key = {item.name} name = {item.name} to = {item.path} imgSrc={item.imgSrc}/>)
                  :  (<HeaderLink key={item.name} to={item.path}>
                    {item.imgSrc && <LinkIcon src={item.imgSrc} />}
                    <CartBadge>{totalItems}</CartBadge>
                    </HeaderLink>)
            )
            )}
        </HeaderBar>
    );
}
