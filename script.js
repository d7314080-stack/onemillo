/* ==========================================================
   E-MILLENNIAL STORE
   Products Database
   Contains all available gadget products
========================================================== */


/*
    Product Object Structure:

    id      -> Unique product identifier
    name    -> Product title
    price   -> Product price
    image   -> Product image URL
    category-> Product category
    description -> Product details

*/


const products = [

    {
        id: 1,

        name: "Wireless Noise Cancelling Headphones",

        price: 120,

        category: "Audio",

        image:
        "https://images.unsplash.com/photo-1505740420928-5e560c06d30e",

        description:
        "Premium wireless headphones with deep bass and active noise cancellation."
    },


    {
        id: 2,

        name: "Smart Watch Pro",

        price: 85,

        category: "Wearables",

        image:
        "https://images.unsplash.com/photo-1523275335684-37898b6baf30",

        description:
        "Track fitness, receive notifications and monitor your daily activities."
    },


    {
        id: 3,

        name: "Modern Smartphone",

        price: 450,

        category: "Mobile",

        image:
        "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9",

        description:
        "Powerful smartphone with advanced camera and high performance."
    },


    {
        id: 4,

        name: "Gaming Laptop",

        price: 950,

        category: "Computers",

        image:
        "https://images.unsplash.com/photo-1496181133206-80ce9b88a853",

        description:
        "High-performance laptop built for gaming and professional work."
    },


    {
        id: 5,

        name: "Bluetooth Speaker",

        price: 65,

        category: "Audio",

        image:
        "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1",

        description:
        "Portable speaker delivering powerful sound anywhere you go."
    },


    {
        id: 6,

        name: "Wireless Charging Pad",

        price: 35,

        category: "Accessories",

        image:
        "https://images.unsplash.com/photo-1586953208448-b95a79798f07",

        description:
        "Fast wireless charging solution compatible with modern devices."
    },


    {
        id: 7,

        name: "VR Headset",

        price: 220,

        category: "Gaming",

        image:
        "https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac",

        description:
        "Immersive virtual reality experience for entertainment and gaming."
    },


    {
        id: 8,

        name: "Smart Home Camera",

        price: 75,

        category: "Smart Home",

        image:
        "https://images.unsplash.com/photo-1557324232-b8917d3c3dcb",

        description:
        "Secure your home with a smart camera featuring remote monitoring."
    }

];



/*
    Make products globally available

    Other JavaScript files:
    - ui.js
    - cart.js
    - app.js

    can access this data.
*/

window.products = products;