import Nav from './Nav'
import { Outlet } from "react-router";
import { useState } from "react";

export default function App() {
    // [{ product_id: count_in_cart }...]
    // if count_in_cart = 0, then product is not in list
    const [cart, setCart] = useState([])

    return (
        <>
            <Nav />
            <main>
                <Outlet context={[cart, setCart]} />
            </main>
        </>
    )
}