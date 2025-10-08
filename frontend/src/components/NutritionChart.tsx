import React from "react";
import { Pie } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

interface NutritionChartProps {
  recipe: string; // multiple recipes in one string
}

export default function NutritionChart({ recipe }: NutritionChartProps) {
  // Extract macros for all recipes
  function extractMacrosData(text: string) {
    const macroRegex =
      /Calories:\s*(\d+).*?Protein:\s*(\d+)g.*?Carbs:\s*(\d+)g.*?Fat:\s*(\d+)g/gs;
    const data: number[][] = [];

    let match;
    while ((match = macroRegex.exec(text)) !== null) {
      data.push([
        parseInt(match[1]), // Calories
        parseInt(match[2]), // Protein
        parseInt(match[3]), // Carbs
        parseInt(match[4]), // Fat
      ]);
    }

    return data;
  }

  const macrosData = extractMacrosData(recipe);

  return (
    <div className="flex flex-col items-center gap-10 md:grid md:grid-cols-2 md:gap-4">
      {macrosData.map((recipeMacros, index) => {
        const data = {
          labels: ["Calories", "Protein", "Carbs", "Fat"],
          datasets: [
            {
              label: `Recipe ${index + 1} Nutrition`,
              data: recipeMacros,
              backgroundColor: [
                "rgba(75, 192, 192, 1)",
                "rgba(255, 206, 86, 1)",
                "rgba(255, 99, 132, 1)",
                "rgba(153, 102, 255, 1)",
              ],
              borderColor: [
                "rgba(0,0,0, 1)",
                "rgba(0,0,0, 1)",
                "rgba(0,0,0, 1)",
                "rgba(0,0,0, 1)",
              ],
              borderWidth: 1,
            },
          ],
        };

        return (
          <div key={index} className="max-w-xs mx-auto mt-6">
            <h2 className="text-center text-lg font-semibold mb-3">
              Recipe {index + 1} Nutrition Data
            </h2>
            <Pie data={data} />
          </div>
        );
      })}
    </div>
  );
}
