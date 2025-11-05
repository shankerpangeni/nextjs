const products = [{
    id: 1,
    name: "Iphone 14 pro max",
    price: 1000,
},
{
id: 1,
    name: "Iphone 11 pro max",
    price:500,
},

{id: 1,
    name: "Iphone 13 pro max",
    price: 900,
},
{id: 1,
    name: "Iphone 12 pro max",
    price:950
},
{id: 1,
    name: "Iphone 10 pro max",
    price:600,
},
]

export async function GET() {
    return Response.json(products)
    
}