import axios from "axios";
import React, { useEffect, useState } from "react";
import { NavLink } from 'react-router-dom';
import mealDetails from "./mealDetails/mealDetails";

export default function Meals() {
  const [meals, setMeals] = useState([]);
  const [categories, setCategories] = useState([]);
  const [activeCategory, setActiveCategory] = useState("All");
  const [loading, setLoading] = useState(false);

  // ================= GET MEALS =================
  async function getMeals(category = "All") {
    setLoading(true);

    try {
      if (category === "All") {
        const { data } = await axios.get(
          "https://www.themealdb.com/api/json/v1/1/search.php?s="
        );
        setMeals(data.meals);
      } else {
        const { data } = await axios.get(
          `https://www.themealdb.com/api/json/v1/1/filter.php?c=${category}`
        );
        setMeals(data.meals);
      }
    } catch (error) {
      console.error(error);
    }

    setLoading(false);
  }

  // ================= GET CATEGORIES =================
  async function getCategories() {
    const { data } = await axios.get(
      "https://www.themealdb.com/api/json/v1/1/categories.php"
    );
    setCategories(data.categories);
  }

 
  useEffect(() => {
    getCategories();
    getMeals();
  }, []);

  return (
    <>
      <div className="container mx-auto px-4">

        {/* ================= TITLE ================= */}
        <h1 className="text-4xl font-bold bg-linear-to-r from-orange-500 via-red-500 to-red-600 bg-clip-text text-transparent">
          Learn, Cook, Eat Your Food
        </h1>

        {/* ================= CATEGORIES ================= */}
        <div className="flex flex-wrap gap-3 mt-8">
          {/* All Button */}
          <button
            onClick={() => {
              setActiveCategory("All");
              getMeals("All");
            }}
            className={`px-6 py-2 rounded-full border font-medium transition
              ${
                activeCategory === "All"
                  ? "bg-black text-white"
                  : "bg-white hover:bg-gray-100"
              }`}
          >
            All
          </button>

          {categories.map((cat) => (
            <button
              key={cat.idCategory}
              onClick={() => {
                setActiveCategory(cat.strCategory);
                getMeals(cat.strCategory);
              }}
              className={`px-6 py-2 rounded-full border font-medium transition mx-2
                ${
                  activeCategory === cat.strCategory
                    ? "bg-black text-white"
                    : "bg-white hover:bg-gray-100"
                }`}
            >
              {cat.strCategory}
            </button>
          ))}
        </div>

        {/* ================= LOADING ================= */}
        {loading && (
          <p className="text-center mt-20 text-lg font-semibold">
            Loading meals...
          </p>
        )}

        {/* ================= MEALS GRID ================= */}
        <div className="mt-24 grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-20">
          {meals?.map((meal) => (
            <div
              key={meal.idMeal}
              className="text-center hover:shadow-xl group hover:scale-105 duration-300 transition-all bg-white p-12 pb-4 rounded-[35px]"
            >
              <img
                src={meal.strMealThumb}
                className="w-full group-hover:rotate-360 duration-700 transition-all rounded-full drop-shadow-xl -translate-y-20 shadow-2xl"
                alt={meal.strMeal}
              />

              <h3 className="font-semibold -mt-12 pb-4 text-xl">
                {meal.strMeal}
              </h3>

              
              {meal.strArea && (
                <h5 className="flex justify-center items-center gap-2 text-emerald-600 mb-2">
                  {meal.strArea}
                </h5>
              )}

              <NavLink to={`/mealdetails/${meal.idMeal}`} className="text-white mt-4 bg-emerald-500 font-semibold hover:scale-105 transition-all duration-300 px-8 py-2 rounded-full">
                View Recipe
              </NavLink>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
