import { useState } from "react";

function ShoppingCart() {
    const [cart, setCart] = useState([]);

    function addProduct(name, price) {
        const exist=cart.some(item=>item.name===name);
        if (exist){
             alert("Product already added");
            return ;
        }
        setCart(prev => [...prev, { name, price }]);
    }
    const total = cart.reduce(
        (sum, item) => sum + item.price, 0
    );

    function clear() {
        setCart([]);
    }
    return (
        <>
            <h1>Shopping Cart</h1>

            <h2>Total Items: {cart.length}</h2>
            <button onClick={() => addProduct("Keyboard", 1500)}>Add Keyboard</button>
            <button onClick={() => addProduct("Mouse", 500)}>Add Mouse</button>

            {cart.map((Shopping, index) => (
                <p key={index}>{Shopping.name}-{Shopping.price}</p>
            ))}
            <h3>Total Price: {total}</h3>

            <button onClick={clear}>Clear Cart</button>

        </>
    );
}

export default ShoppingCart;