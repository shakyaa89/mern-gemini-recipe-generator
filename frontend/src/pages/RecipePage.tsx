import { useState } from "react";
import axios from "axios";
import RecipeForm from "../components/RecipeForm";
import RecipeDisplay from "../components/RecipeDisplay";
import heroImage from "../assets/recipe-hero.png";
import NutritionChart from "../components/NutritionChart";

interface ApiResponse {
  reply?: string;
  error?: string;
}

export default function RecipePage() {
  const [reply, setReply] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRecipeRequest = async (prompt: string) => {
    setLoading(true);
    setReply("");

    try {
      const { data } = await axios.post<ApiResponse>(
        "http://localhost:3000/generate",
        { prompt }
      );
      if (data.reply) setReply(data.reply);
    } catch (err: any) {
      console.error("Recipe request failed:", err);
    } finally {
      setLoading(false);
    }
  };

  console.log(reply);

  return (
    <div className="min-h-screen bg-gradient-hero">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-warm">
        <div className="absolute inset-0 opacity-20">
          <img
            src={heroImage}
            alt="Fresh cooking ingredients"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="relative container mx-auto px-4 py-16 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-primary-foreground mb-4 animate-fade-in">
            Recipe Assistant
          </h1>
          <p className="text-xl md:text-2xl text-primary-foreground/90 max-w-2xl mx-auto animate-fade-in">
            Your AI-powered chef companion for delicious recipes
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12 space-y-8">
        <RecipeForm onSubmit={handleRecipeRequest} loading={loading} />

        {reply && <RecipeDisplay recipe={reply} />}

        {!reply && !loading && (
          <div className="text-center text-muted-foreground max-w-xl mx-auto animate-fade-in">
            <p className="text-lg">
              Ask for any recipe and get detailed cooking instructions,
              ingredients list, and helpful tips!
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
