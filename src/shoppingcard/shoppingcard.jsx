import {useState } from "react";
import styled from 'styled-components';

const Card = styled.div`
  /* each card takes 1 / minLength of the row */
  max-width: ${({ $minLength }) => `calc(90% / ${$minLength})`};
  border: 0.2rem solid var(--border);
  margin-top: 1rem;
    margin-bottom: 1rem;
    border-radius: 0.2rem;
`;

const ImageContainer = styled.div`
  width: 100%;
  aspect-ratio: 1/1;  /* or 1 / 1, 16 / 9 */
  border-radius: 8px;
  overflow: hidden;
  display: flex;
  justify-content: center;
  background: radial-gradient(120% 120% at 50% 0%, #0f1320 0%, #0b0e13 60%);
`;

const ShoppingImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: contain;  /* letterboxes inside the box */
  display: block;
`;

const ShoppingCardBottom = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
`;

const InputAmount = styled.div`
    display: flex;
    max-width: 100%;
    justify-content: center;
`;

const InputNumber = styled.input`
    max-width: 30%;
    
`;

const InputButton = styled.button`
    background: var(--accent);
    color: var(--text);
    border: 1px solid var(--border);
    border-radius: 8px;
    &:hover {box-shadow: inset 0 0 0 1px var(--ring);}
    &:active {transform: translateY(1px);}
`;

const ItemName = styled.div`
    word-break: break-word;
    line-height: 1.2;             
    height: calc(1.2em * 2);
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
`;

export function ShoppingCard({itemName = "NoItem", itemCost = 0, imgSrc = "",addToCart = () => {}, minLength = 4}){
    const [qty, setQty] = useState(0);
    const increaseQuantity = () => {setQty(qty + 1)};
    const decreaseQuantity = () => {
        if(qty > 0){setQty(qty - 1)}
    };
    return (
        <Card $minLength={minLength}>
            <ImageContainer>
                <ShoppingImage src={imgSrc} alt="" />
            </ImageContainer>
            <ShoppingCardBottom>
                <ItemName>{itemName}</ItemName>
                <div className="ShoppingCardItemCost">{"$" + itemCost}</div>
                <InputAmount>
                    <InputNumber name={"textbox"+itemName} type="text" className="ShoppingItemNumber" value={qty}/>
                    <InputButton className="ShoppingLowerButton" onClick={decreaseQuantity}>{"<"}</InputButton>
                    <InputButton className="ShoppingIncreaseButton" onClick={increaseQuantity}>{">"}</InputButton>
                    <InputButton className="ShoppingAddItem" onClick={() => {addToCart(itemName, imgSrc, qty, itemCost); setQty(0);}}>Add</InputButton>
                </InputAmount>
            </ShoppingCardBottom>
        </Card>
    );
}