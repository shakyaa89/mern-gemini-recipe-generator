const { default: axios } = require("axios");
var express = require("express");
var router = express.Router();

/* GET home page. */
router.get("/", function (req, res, next) {
  res.render("index", { title: "Express" });
});

router.post("/generate", async function (req, res) {
  const { prompt } = req.body;

  try {
    const response = await axios.post(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent",
      {
        contents: [
          {
            parts: [
              {
                text: `You are a helpful recipe assistant. Reply concisely and clearly **only with recipes**. Follow this Markdown format strictly:
                # 1) Recipe Name
                *Optional subtitle or description*

                ## Ingredients
                - List all ingredients with measurements as bullet points

                ## Instructions
                1. Step-by-step cooking instructions as a numbered list

                ### Notes / Tips
                - Optional tips or variations as bullet points

                ### Serving Size
                - Specify number of servings
                - serving size per person

                ### Macros
                - Calories
                - Protein
                - Carbs
                - Fat


                If multiple recipes are requested, separate each recipe with a horizontal line (---) and follow the same format for each.

                If the number of recipes is unknown, respond with a single recipe.

                Do not add any text outside of the recipe format. Do not repeat ingredients or steps. Do not use plain text—use headings, bullets, and numbered lists exactly as above.

                User request: ${prompt}
                `,
              },
            ],
          },
        ],
      },
      {
        headers: { "Content-Type": "application/json" },
        params: { key: process.env.GEMINI_API_KEY },
      }
    );

    const reply = response.data.candidates[0].content.parts[0].text;
    res.json({ reply });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
