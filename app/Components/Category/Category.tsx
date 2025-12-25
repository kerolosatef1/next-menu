"use client";

interface CategoryProps {
  filtercategry: (cat: string) => void;
  allcategory: string[];
}
const Category = ({ filtercategry, allcategory }: CategoryProps) => {
  return (
    <section className="text-center mt-4 mb-5 flex justify-center flex-wrap gap-4">
      {allcategory.map((cat) => (
        <button
          key={cat}
          onClick={() => filtercategry(cat)}
          className="category-btn"
        >
          {cat}
        </button>
      ))}
    </section>
  );
};

export default Category;
