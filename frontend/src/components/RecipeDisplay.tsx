import React from "react";
import ReactMarkdown from "react-markdown";
import NutritionChart from "./NutritionChart";

interface RecipeProps {
  recipe: string;
}

export default function RecipeDisplay({ recipe }: RecipeProps) {
  return (
    <div className="w-full max-w-2xl mx-auto px-4 mt-6">
      <div className="bg-card rounded-2xl p-6 space-y-5 backdrop-blur-sm shadow-[0_0_25px_rgba(0,0,0,0.25)]">
        <ReactMarkdown
          components={{
            h1: ({ node, ...props }) => (
              <h1 className="text-3xl font-bold my-4" {...props} />
            ),
            h2: ({ node, ...props }) => (
              <h2 className="text-2xl font-semibold my-3" {...props} />
            ),
            h3: ({ node, ...props }) => (
              <h3 className="text-xl font-semibold my-2" {...props} />
            ),
            p: ({ node, ...props }) => (
              <p className="text-base my-1" {...props} />
            ),
            ul: ({ node, ...props }) => (
              <ul className="ml-5 list-disc text-base mb-3" {...props} />
            ),
            ol: ({ node, ...props }) => (
              <ol className="ml-5 list-decimal text-base mb-3" {...props} />
            ),
            li: ({ node, ...props }) => <li className="mb-1" {...props} />,
            em: ({ node, ...props }) => <em className="italic" {...props} />,
            strong: ({ node, ...props }) => (
              <strong className="font-semibold" {...props} />
            ),
          }}
        >
          {recipe || ""}
        </ReactMarkdown>

        <NutritionChart recipe={recipe} />
      </div>
    </div>
  );
}
