import React from "react";
import "./Bundles.css";

// Bundles.jsx
const bundles = [
{
id: 1,
title: "Starter Bundle",
items: "Phone + Case + Screen Protector",
price: 999,
save: 80,
},
{
id: 2,
title: "Pro Bundle",
items: "Phone + Case + Earbuds + Charger",
price: 1199,
save: 150,
},
{
id: 3,
title: "Ultimate Bundle",
items: "Phone + Watch + Earbuds + Charger",
price: 1499,
save: 220,
},
];


function Bundles() {
return (
<section className="bundles-section">
<h2>Smart Bundles</h2>
<p className="bundles-subtitle">
Save more when you bundle your essentials together
</p>


<div className="bundles-grid">
{bundles.map((bundle) => (
<div className="bundle-card" key={bundle.id}>
<h3>{bundle.title}</h3>
<p className="bundle-items">{bundle.items}</p>


<div className="bundle-pricing">
<span className="bundle-price">${bundle.price}</span>
<span className="bundle-save">Save ${bundle.save}</span>
</div>


<button className="bundle-btn">Add Bundle</button>
</div>
))}
</div>
</section>
);
}


export default Bundles;