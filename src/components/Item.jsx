import { useState } from "react";

export default function Item({ item, cart, setCart }) {
    const [count, setCount] = useState(cart.includes(item.id) ? cart[item.id] : 0)
    const { id, title, price, description, category, image_url, rating } = item;

    return (
        <div>
            <img src={image_url} alt="" />
            <h2>{title}</h2>
        </div>
    )
}
