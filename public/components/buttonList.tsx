import React from "react";

export default function ButtonList({
  categoryList,
  colors,
  categoryId,
  changeCategories,
}: {
  categoryList: { appName: string; catId: string }[];
  colors: string[];
  categoryId: string;
  changeCategories: (id: string) => void;
}) {
  return (
    <div className="mt-10 flex flex-wrap gap-4">
      {categoryList.map((item, index) => {
        const bgColorIndex = index % colors.length;
        const bgColor = colors[bgColorIndex];

        return (
          <button
            key={index}
            onClick={() => changeCategories(item.catId)}
            style={{
              backgroundColor:
                item.catId === categoryId ? `#${bgColor}` : "#D1D5DB",
            }}
            className="
          py-2
          px-4
          rounded-2xl
          font-medium
          text-white
          shadow-sm
          hover:scale-105
          transition-all
          duration-300
        "
          >
            {item.appName}
          </button>
        );
      })}
    </div>
  );
}
