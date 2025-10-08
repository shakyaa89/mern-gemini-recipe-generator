import { useState } from "react";
import type { FormEvent } from "react";
import { ChefHat, Sparkles } from "lucide-react";

interface RecipeFormProps {
  onSubmit: (prompt: string) => void;
  loading: boolean;
}

export default function RecipeForm({ onSubmit, loading }: RecipeFormProps) {
  const [prompt, setPrompt] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (prompt.trim()) onSubmit(prompt);
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-2xl mx-auto px-4">
      <div className="bg-card rounded-2xl p-6 space-y-5 backdrop-blur-sm shadow-[0_0_25px_rgba(0,0,0,0.25)]">
        <label
          htmlFor="recipe-prompt"
          className="block text-base font-semibold text-foreground"
        >
          What would you like to cook today?
        </label>

        <textarea
          id="recipe-prompt"
          rows={4}
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="E.g., a healthy dinner with chicken and vegetables, a vegan dessert, Italian pasta recipe..."
          className="w-full px-4 py-3 rounded-2xl shadow-[0_0_25px_rgba(0,0,0,0.25)] bg-background text-foreground placeholder:text-muted-foreground border border-transparent focus:outline-none focus:border focus:border-gray-100 resize-none"
          disabled={loading}
        />

        <button
          type="submit"
          disabled={loading || !prompt.trim()}
          className={`w-full flex items-center justify-center gap-2 py-3 rounded-lg font-semibold transition-all duration-200 
            ${
              loading || !prompt.trim()
                ? "bg-gray-300 text-gray-600 cursor-not-allowed"
                : "bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 text-white hover:brightness-110 shadow-md"
            }`}
        >
          {loading ? (
            <>
              <ChefHat className="h-5 w-5 animate-spin-slow" />
              Cooking up your recipe...
            </>
          ) : (
            <>
              <Sparkles className="h-5 w-5" />
              Get Recipe
            </>
          )}
        </button>
      </div>
    </form>
  );
}
