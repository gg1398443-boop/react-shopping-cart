import { useEffect, useState } from 'react'
import Item from "./components/Item"

import { useOutletContext } from 'react-router-dom';

export default function Shop() {
    const [items, setItems] = useState([]);
    const [cart, setCart] = useOutletContext();

    useEffect(() => {
        async function getItems() {
            const data = await fetch('https://fakestoreapi.com/products')
                .then(res => res.json())
                .catch(error => console.error(error));
            setItems(data);
        }

        getItems()
    }, [])

    return (
        <>
            <h1>
                Shop
            </h1>
            <div>
                {
                    items.map(item =>
                        <Item
                            item={item}
                            cart={cart}
                            setCart={setCart}
                        />
                    )
                }
            </div>
        </>
    )
}