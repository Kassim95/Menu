import { useState } from "react";
import Title from "./Title";
import menu from "./data";
import Menu from "./Menu";
import Categories from "./Categories";

const allCategories = [
  "all",
  ...new Set(
    menu.map((item) => {
      return item.category;
    }),
  ),
];

const App = () => {
  const [menuItems, setMenuItems] = useState(menu);
  const [categories, setCategories] = useState(allCategories);
  const filterItems = (category) => {
    const newItems = menu.filter((item) => item.category === category);
    if (category === "all") {
      setMenuItems(menu);
      return;
    }
    setMenuItems(newItems);
  };
  return (
    <main>
      <section className="menu">
        <Title title="our menu" />
        <Categories categories={categories} filterItems={filterItems} />
        <Menu items={menuItems} />
      </section>
    </main>
  );
};
export default App;
