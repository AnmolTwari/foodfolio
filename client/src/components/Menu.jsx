const menuItems = [
  {
    category: "Veg Main Course",
    items: [
      { name: "Paneer Butter Masala", price: "₹220" },
      { name: "Kadai Paneer", price: "₹210" },
      { name: "Mix Veg", price: "₹180" }
    ]
  },
  {
    category: "Non Veg Main Course",
    items: [
      { name: "Butter Chicken", price: "₹320" },
      { name: "Chicken Curry", price: "₹280" },
      { name: "Chicken Chilli", price: "₹250" }
    ]
  },
  {
    category: "Snacks",
    items: [
      { name: "Veg Momos", price: "₹90" },
      { name: "Spring Roll", price: "₹120" },
      { name: "French Fries", price: "₹100" }
    ]
  },
  {
    category: "Soups",
    items: [
      { name: "Hot & Sour Soup", price: "₹110" },
      { name: "Manchow Soup", price: "₹120" }
    ]
  },
  {
    category: "Beverages",
    items: [
      { name: "Cold Coffee", price: "₹90" },
      { name: "Mocktail", price: "₹150" }
    ]
  }
]

function Menu() {
  return (
    <section id="menu" className="py-20 bg-gray-100">
      <h2 className="text-4xl text-center font-bold mb-12">
        Our Special Menu
      </h2>

      <div className="grid md:grid-cols-2 gap-8 px-8 md:px-16">
        {menuItems.map((section, index) => (
          <div
            key={index}
            className="bg-white p-6 rounded-xl shadow-lg"
          >
            <h3 className="text-2xl font-bold text-yellow-500 mb-4">
              {section.category}
            </h3>

            {section.items.map((item, i) => (
              <div
                key={i}
                className="flex justify-between border-b py-2"
              >
                <span>{item.name}</span>
                <span className="font-semibold">{item.price}</span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  )
}

export default Menu