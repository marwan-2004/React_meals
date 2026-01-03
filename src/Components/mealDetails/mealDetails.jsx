import axios from "axios";
import React, { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";

export default function MealDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [meal, setMeal] = useState(null);
  const [notFound, setNotFound] = useState(false);
  const [loading, setLoading] = useState(true);

  async function getMealDetails() {
    try {
      const { data } = await axios.get(
        `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`
      );

      if (!data.meals) {
        setNotFound(true);
      } else {
        setMeal(data.meals[0]);
      }
    } catch (error) {
      setNotFound(true);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    getMealDetails();
  }, [id]);

  // 🔄 Loading state
  if (loading) {
    return <p className="text-center mt-20">Loading...</p>;
  }

  // ❌ Not found state
  if (notFound) {
    return (
      <div className="flex flex-col items-center justify-center h-[70vh] text-center">
        <h1 className="text-4xl font-bold mb-4">Meal Not Found 🍽️</h1>
        <p className="text-gray-600 mb-6">
          The meal you are looking for does not exist.
        </p>

        <div className="flex gap-4">
          <button
            onClick={() => navigate(-1)}
            className="bg-gray-200 px-6 py-2 rounded-full hover:bg-gray-300"
          >
            Go Back
          </button>

          <Link
            to="/meals"
            className="bg-emerald-500 text-white px-6 py-2 rounded-full"
          >
            Back to Meals
          </Link>
        </div>
      </div>
    );
  }

  // ✅ Normal UI
  return (
    <div className="container mx-auto px-4 py-10 grid lg:grid-cols-3 gap-10">
      <div className="lg:col-span-2 space-y-6">
        <h1 className="text-4xl font-bold">{meal.strMeal}</h1>

        <img
          src={meal.strMealThumb}
          alt={meal.strMeal}
          className="rounded-3xl w-75"
        />

        <p className="leading-7 text-gray-700">
          {meal.strInstructions}
        </p>

        <div className="flex gap-4">
          {meal.strYoutube && (
            <a
              href={meal.strYoutube}
              target="_blank"
              rel="noreferrer"
              className="bg-red-600 text-white px-6 py-2 rounded-full"
            >
              ▶ YouTube
            </a>
          )}

          {meal.strSource && (
            <a
              href={meal.strSource}
              target="_blank"
              rel="noreferrer"
              className="bg-emerald-500 text-white px-6 py-2 rounded-full"
            >
              🌐 Source
            </a>
          )}
        </div>
      </div>

      <div className="bg-white rounded-3xl p-6 shadow-md h-fit">
        <h2 className="text-2xl font-bold mb-4 border-b pb-2">
          Ingredients
        </h2>

        <ul className="space-y-3">
          {Array.from({ length: 20 }).map((_, i) => {
            const ingredient = meal[`strIngredient${i + 1}`];
            const measure = meal[`strMeasure${i + 1}`];

            if (!ingredient) return null;

            return (
              <li key={i} className="flex justify-between border-b pb-2 text-sm">
                <span>{ingredient}</span>
                <span className="font-semibold">{measure}</span>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
