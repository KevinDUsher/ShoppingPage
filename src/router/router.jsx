import {LayOut} from '../layout/layout.jsx'
import {HomePage} from '../homepage/homepage.jsx'
import {ShoppingPage} from '../shoppingpage/shoppingpage.jsx'
import {CartPage} from '../cartpage/cartpage.jsx'
const routes = [
  {
    path: "/",
    element: <LayOut />,
    children: [
      { index: true, element: <HomePage /> },
      { path: "shoppingpage", element: <ShoppingPage /> },
      { path: "cartpage", element: <CartPage /> },]
  },
];

export default routes;
