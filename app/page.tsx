"use client";

import { useState } from "react";
import NavBar from "@/app/Components/NavBar/NavBar";
import Header from "@/app/Components/Header/Header";
import Category from "@/app/Components/Category/Category";
import ItemList from "@/app/Components/ItemList/ItemList";
import { foods } from "@/app/Components/Data/Data";

export default function Page() {
  const [items, setItems] = useState(foods);

  const allcategory = ["الكل", ...new Set(foods.map((i) => i.type))];

  const filterCategory = (cat: string) => {
    setItems(cat === "الكل" ? foods : foods.filter((i) => i.type === cat));
  };

  const filterSearch = (word: string) => {
    if (!word.trim()) return;
    setItems(foods.filter((i) => i.name.includes(word)));
  };

  return (
    <div>
      <NavBar filterSearch={filterSearch} />
      <Header />
      <Category filtercategry={filterCategory} allcategory={allcategory} />
      <ItemList foods={items} />
    </div>
  );
}
