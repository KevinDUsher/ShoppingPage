import {Header} from '../header/header.jsx';
import {Footer} from '../footer/footer.jsx';
import { Outlet } from 'react-router';
import shoppingicon from '../assets/shoppingicon.png';
import homeicon from '../assets/homeicon.png';
import cartpageicon from '../assets/shoppingcarticon.webp';
import facebookicon from '../assets/facebookicon.webp';
import instagramicon from '../assets/instagramicon.png';
import twittericon from '../assets/twittericon.png';
import {useState } from "react";
import styled from 'styled-components';


const PageStyled = styled.div`
    min-height: 100dvh;
    display: flex;
    flex-direction: column;
    background: var(--bg);
    justify-content: center;
    align-items: center;
`;

export function LayOut(){
    const [cart, setCart] = useState([]);
    const handleCart = (title, imgSrc, count, price) => {
        let tempCart = [...cart];
        let addNumber = 0;
        if(tempCart.length > 0){
            addNumber = tempCart[tempCart.length - 1].addNumber + 1;
        }
        tempCart.push({title: title, imgSrc: imgSrc, count: count, price: price, addNumber: addNumber });
        setCart(tempCart);
    };

    const changeItemNum = (item, changeType) => {
        const delta = changeType === "add" ? 1 : -1;
        if(changeType == "add" || changeType == "subtract"){
        setCart(prev =>
            prev.map(it =>
            it === item
                ? { ...it, count: Math.max(1, (Number(it.count) || 1) + delta) }
                : it
            )
        );} else if(changeType == "delete"){
            setCart(prev => prev.filter(it => it.addNumber !== item.addNumber));
        } else {
            let tempCart = [];
            setCart(tempCart);
        }
    };

    let headerItems = [{name : "" , path: "/" , imgSrc: homeicon},
        {name : "" , path: "shoppingpage" , imgSrc: shoppingicon},
        {name : "cartpage" , path: "cartpage" , imgSrc: cartpageicon}];
    let footerSections = [{title: "Computers", links: [{name: "Sample Computer1", to: "shoppingpage#computers"},
        {name: "Sample Computer2", to: "shoppingpage#computers"},
        {name: "Sample Computer3", to: "shoppingpage#computers"}
    ] }];
    let footerIcons = [{path: '/', imgSrc: twittericon},
        {path: '/', imgSrc: facebookicon},
        {path: '/', imgSrc: instagramicon}
    ];
    return (
        <PageStyled>
            <Header items = {headerItems} cart = {cart} />
            <Outlet context={{ addToCart: handleCart, cart, changeCart: changeItemNum }}/>
            <Footer sections = {footerSections} imgSrc = {footerIcons} />
        </PageStyled>
    );
}
