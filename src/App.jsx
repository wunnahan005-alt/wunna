import React, { useState } from "react";

// Your 4 groups (tabs)
const groups = ["Group A", "Group B", "Group C", "Group D"];

export default function StoreFront() {
  const [activeGroup, setActiveGroup] = useState(groups[0]);

  // All products
  const products = [
    // Group A items
    {
      id: 1,
      name: "Cool Grinder",
      description: "Sharp teeth, durable metal grinder.",
      price: 20,
      image: "/images/item1.jpg",
      categories: ["Group A"],
    },
    {
      id: 2,
      name: "Mini Grinder",
      description: "Pocket-size grinder, easy to carry.",
      price: 12,
      image: "/images/item2.jpg",
      categories: ["Group A"],
    },

    // Group B items
    {
      id: 3,
      name: "Rolling Papers",
      description: "Slow-burning, smooth rolling papers.",
      price: 5,
      image: "/images/item3.jpg",
      categories: ["Group B"],
    },
    {
      id: 4,
      name: "Organic Papers",
      description: "Made from natural hemp fibers.",
      price: 6,
      image: "/images/item4.jpg",
      categories: ["Group B"],
    },

    // Group C items
    {
      id: 5,
      name: "Glass Pipe",
      description: "Compact glass pipe, easy to clean.",
      price: 15,
      image: "/images/item5.jpg",
      categories: ["Group C"],
    },
    {
      id: 6,
      name: "Wooden Pipe",
      description: "Classic wooden pipe, smooth finish.",
      price: 18,
      image: "/images/item6.jpg",
      categories: ["Group C"],
    },

    // Group D items
    {
      id: 7,
      name: "Vape Pen",
      description: "Rechargeable vape pen with USB cable.",
      price: 30,
      image: "/images/item7.jpg",
      categories: ["Group D"],
    },
    {
      id: 8,
      name: "Disposable Vape",
      description: "Easy-to-use disposable vape stick.",
      price: 12,
      image: "/images/item8.jpg",
      categories: ["Group D"],
    },
  ];

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">My Store</h1>

      {/* Tabs */}
      <div className="flex gap-4 mb-6">
        {groups.map((group) => (
          <button
            key={group}
            onClick={() => setActiveGroup(group)}
            className={`px-4 py-2 rounded-lg ${
              activeGroup === group
                ? "bg-blue-600 text-white"
                : "bg-gray-200 text-gray-700"
            }`}
          >
            {group}
          </button>
        ))}
      </div>

      {/* Products */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {products
          .filter((p) => p.categories.includes(activeGroup))
          .map((product) => (
            <div
              key={product.id}
              className="border rounded-lg p-4 shadow-sm bg-white"
            >
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-40 object-cover rounded-md mb-3"
              />
              <h2 className="font-semibold text-lg">{product.name}</h2>
              <p className="text-sm text-gray-600">{product.description}</p>
              <p className="mt-2 font-bold">${product.price}</p>
              <button className="mt-3 bg-blue-600 text-white px-4 py-2 rounded-lg">
                Add to Cart
              </button>
            </div>
          ))}
      </div>
    </div>
  );
}
