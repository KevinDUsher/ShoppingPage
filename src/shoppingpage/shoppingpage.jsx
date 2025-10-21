import {getItems} from '../fetch/fetch.jsx'
import { useEffect, useState} from "react";
import {ShoppingCard} from '../shoppingcard/shoppingcard.jsx';
import leftArrow from '../assets/leftArrow.png';
import rightArrow from '../assets/rightArrow.png';
import loading from '../assets/loading.gif';
import { useOutletContext } from "react-router-dom";
import shoppingpage from "./shoppingpage.module.css";
import styled from 'styled-components';

const StyledItemRow = styled.div`
    display: flex;
    justify-content: center;
    position: relative;
    gap: 1rem;
    border-radius: 0.2rem;
`;

const RowWrap = styled.div`
    position: relative;
    background-color: var(--bg);
    color: var(--text);
    max-width: 1100px;
    @media(max-width: 700px){
        max-width: 100%;
    }
`;

const Arrows = styled.img`
    max-width: 3rem;
    background: transparent;
    opacity: 0.15;
    &:hover { opacity: 1; }
`;

const ArrowContainer = styled.button`
    background: transparent;
    max-height: 100%;
    top: 0;
    bottom: 0;
    ${(p) => (p.$side === 'left' ? 'left: 8px;' : 'right: 8px;')}
    position: absolute;
    z-index: 2;
    border: none;
`;

const LoaderOverlay = styled.div`
  width: 100%;
  height: 100%;                
  display: grid;
  place-items: center;       
  background: var(--bg);     
  z-index: 3;
`;

const LoadingImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
`;
export function ShoppingPage(){
    const { addToCart } = useOutletContext();
    const [items, setItems] = useState([]);
    const [currentIndex, setCurrentIndex] = useState(null);
    const [minLength, setMinLength] = useState(0);
    const [isLoading, setIsLoading] = useState(true);
    const [isPhoneScreen, setIsPhoneScreen] = useState(() => window.innerWidth <= 700);

    useEffect(() => {
        const onResize = () => setIsPhoneScreen(window.innerWidth <= 700);
        window.addEventListener('resize', onResize);
        return () => window.removeEventListener('resize', onResize);
    }, []);

    const visibleCount = isPhoneScreen ? Math.min(2, minLength) : minLength;


    useEffect(() => {
        (async () => {
            try {setIsLoading(true);
            let items = await getItems();
            let indexes = [];
            let minLength = -1;
            for(let i = 0; i < items.length; i++){
                indexes.push([0,items[i].items.length]);
                if(minLength < 0 || items[i].items.length < minLength){
                    minLength = items[i].items.length;
                }
            }
            setItems(items);
            setCurrentIndex(indexes);
            setMinLength(minLength);} finally{
                setIsLoading(false);
            }
        })();
    }, []);

    let handleChange = (index, direction) => {
        let tempIndexes = [...currentIndex];
        if(direction == 'left'){
            if((tempIndexes[index][0] - 1) >= 0){
                tempIndexes[index][0]-=1;
            }
        }else{
            if((tempIndexes[index][0] + visibleCount + 1) <= tempIndexes[index][1]){
                tempIndexes[index][0]+=1;
            }
        }
        setCurrentIndex(tempIndexes);
    };

    return (
        <RowWrap>
            { !isLoading && items.map(
                (section, index) => {
                   return (
                   <StyledItemRow key = {section.category} name = {section.category}>
                    {(currentIndex[index][1] > visibleCount) && (<ArrowContainer $side="left" onClick={() => handleChange(index, 'left')}><Arrows alt="" srcSet={leftArrow} /></ArrowContainer>) }
                        {section.items.slice(currentIndex[index][0], currentIndex[index][0]+visibleCount).map((item) => {
                           return <ShoppingCard key = {item.title} itemName = {item.title} imgSrc = {item.imageurl} itemCost = {item.price} addToCart = {addToCart} minLength = {visibleCount}/>;
                        })}
                    {(currentIndex[index][1] > visibleCount) && (<ArrowContainer $side="right" onClick={() => handleChange(index, 'right')}><Arrows alt="" srcSet={rightArrow} /></ArrowContainer>) }
                    </StyledItemRow>);
                    
                }
            )}
            {
                isLoading && <LoaderOverlay><LoadingImage srcSet = {loading} src = {loading}/></LoaderOverlay>
            }
        </RowWrap>
    );
}
