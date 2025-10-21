import { useOutletContext } from "react-router-dom";
import cartpage from "./cartpage.module.css";
import styled from 'styled-components';

const BoughtItemsDisplay = styled.div`
    color: var(--text);
    flex: 1;
`;

const BoughtItem = styled.div`
    display: flex;

    background: var(--elevated); 
    border-radius: 10px; 
    box-shadow: var(--shadow);
    @media (min-width: 700px){
      
      width: 90%;
    }
    @media (min-width: 1024px){
      
      width: 90%;
    }
`;

const BoughtImageContainer = styled.div`
  width: 96px;
  aspect-ratio: 1/1;
`;

const BoughtImage = styled.img`
  height: 100%;
  width: 100%;
  object-fit: contain;
`;

const BoughtItemTitle = styled.div`
    
`;

const BoughtRightSection = styled.div`
    display: flex;
    flex-direction: column;
`;

const Buttons = styled.div`
  margin-top: auto;     /* pushes this block to the bottom */
  display: flex;
  gap: 8px;
  
`;

const AddButton = styled.button`
  background: var(--elevated);
  &:hover { background: var(--ring);}
`;

const DeleteButton = styled.button`
  background: var(--elevated);
  &:hover { background: var(--danger);}
`;

const Pricing = styled.div`
  margin-left: auto;
  align-self: center;
  font-weight: 700;
  font-size: 1.5rem;
  @media (min-width: 700px){
    font-size: 2rem;
  }
`;

export function CartPage() {
  const { cart = [], changeCart = () => {} } = useOutletContext();

  const total = cart.reduce((sum, item) => {
    const price = Number(item.price) || 0;
    const count = Number(item.count) || 0;
    return sum + price * count;
  }, 0);

  return (
    <BoughtItemsDisplay>
      {(cart.length > 0) ? (
        <>
          {cart.map((item) => (
            <BoughtItem key={item.id ?? item.title}>
              <BoughtImageContainer>
                <BoughtImage src={item.imgSrc} alt={item.title} />
              </BoughtImageContainer>
              <BoughtRightSection>
                <div className="BoughtInfo">
                  <BoughtItemTitle>{item.title}</BoughtItemTitle>
                </div>
                <Buttons>
                  <AddButton className="BoughtItemButton" onClick={() => changeCart(item, "subtract")}>{"<"}</AddButton>
                  <div className="boughtItemNumber">{item.count}</div>
                  <AddButton className="BoughtItemButton" onClick={() => changeCart(item, "add")}>{">"}</AddButton>
                  <DeleteButton className="DeleteItemButton" onClick={() => changeCart(item, "delete")}>{"X"}</DeleteButton>
                </Buttons>
              </BoughtRightSection>
              <Pricing>{"$"+item.price.toFixed(2)}</Pricing>
            </BoughtItem>
          ))}
          <div className="itemTotal">{"Total: $" + total.toFixed(2)}</div><DeleteButton className="BoughtItemsDeleteButton" onClick={() => changeCart(null, "delete all")}>Delete All</DeleteButton>
          <AddButton onClick={() => changeCart(null, "delete all")}>Submit</AddButton>
        </>
      ) : (
        <div className="emptyCart">Your cart is empty.</div>
      )}
    </BoughtItemsDisplay>
  );
}
