export type Product = { id: string; name: string; category: "Tops" | "Outerwear" | "Accessories" | "Footwear"; imageUrl: string; score?: number };
export const catalog: Product[] = [
 {id:"linen-shirt",name:"Relaxed Linen Shirt",category:"Tops",imageUrl:"https://images.unsplash.com/photo-1598032895397-b9472444bf93?auto=format&fit=crop&w=700&q=80"},
 {id:"canvas-tote",name:"Everyday Canvas Tote",category:"Accessories",imageUrl:"https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=700&q=80"},
 {id:"tailored-jacket",name:"Tailored Wool Jacket",category:"Outerwear",imageUrl:"https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=700&q=80"},
 {id:"leather-loafers",name:"Soft Leather Loafers",category:"Footwear",imageUrl:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=700&q=80"},
 {id:"ribbed-knit",name:"Ribbed Cotton Knit",category:"Tops",imageUrl:"https://images.unsplash.com/photo-1434389677669-e08b4cac3105?auto=format&fit=crop&w=700&q=80"},
 {id:"weekend-bag",name:"Structured Weekend Bag",category:"Accessories",imageUrl:"https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=700&q=80"}
];
