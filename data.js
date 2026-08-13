const INITIAL_RECIPES = [
  {
    id: "rec_1",
    name: "Avocado Toast with Poached Egg",
    image: "https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=800&q=80",
    prepTime: 10,
    cookTime: 5,
    servings: 1,
    difficulty: "Easy",
    category: "Breakfast",
    tags: ["Vegetarian", "Healthy", "Quick"],
    calories: 320,
    protein: 14,
    carbs: 22,
    fat: 20,
    ingredients: [
      { name: "Sourdough bread", amount: 1, unit: "slice", category: "Bakery" },
      { name: "Avocado", amount: 1, unit: "whole", category: "Produce" },
      { name: "Egg", amount: 1, unit: "large", category: "Dairy & Eggs" },
      { name: "Cherry tomatoes", amount: 50, unit: "g", category: "Produce" },
      { name: "Lemon juice", amount: 1, unit: "tsp", category: "Pantry" },
      { name: "Salt and Black Pepper", amount: 1, unit: "pinch", category: "Pantry" },
      { name: "Chili flakes", amount: 1, unit: "pinch", category: "Pantry" }
    ],
    instructions: [
      "Toast the sourdough bread slice until golden brown and crispy.",
      "Mash the avocado in a small bowl with lemon juice, salt, pepper, and chili flakes.",
      "Poach the egg in simmering water with a splash of vinegar for 3-4 minutes until the white is set but the yolk is runny.",
      "Spread the mashed avocado evenly over the toasted bread.",
      "Top with sliced cherry tomatoes and the poached egg.",
      "Garnish with extra black pepper and chili flakes, then serve immediately."
    ]
  },
  {
    id: "rec_2",
    name: "Creamy Tuscan Garlic Chicken",
    image: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=800&q=80",
    prepTime: 15,
    cookTime: 20,
    servings: 2,
    difficulty: "Medium",
    category: "Dinner",
    tags: ["Keto", "High-Protein", "Gluten-Free"],
    calories: 580,
    protein: 42,
    carbs: 8,
    fat: 40,
    ingredients: [
      { name: "Chicken breast", amount: 350, unit: "g", category: "Meat & Seafood" },
      { name: "Olive oil", amount: 1, unit: "tbsp", category: "Pantry" },
      { name: "Garlic cloves", amount: 3, unit: "pcs", category: "Produce" },
      { name: "Sun-dried tomatoes", amount: 50, unit: "g", category: "Pantry" },
      { name: "Spinach", amount: 80, unit: "g", category: "Produce" },
      { name: "Heavy cream", amount: 120, unit: "ml", category: "Dairy & Eggs" },
      { name: "Chicken broth", amount: 60, unit: "ml", category: "Pantry" },
      { name: "Parmesan cheese", amount: 30, unit: "g", category: "Dairy & Eggs" },
      { name: "Italian seasoning", amount: 1, unit: "tsp", category: "Pantry" }
    ],
    instructions: [
      "Season chicken breasts with salt, pepper, and Italian seasoning on both sides.",
      "Heat olive oil in a large skillet over medium-high heat and sear chicken for 5 minutes per side, then remove and set aside.",
      "In the same skillet, add minced garlic and sun-dried tomatoes, sautéing for 1 minute.",
      "Pour in chicken broth and heavy cream, bringing to a simmer. Stir in grated Parmesan cheese.",
      "Add baby spinach and let it wilt in the cream sauce.",
      "Return chicken to the skillet, spoon sauce over the top, and simmer for another 5 minutes until chicken is cooked through.",
      "Serve warm, optionally garnished with fresh parsley."
    ]
  },
  {
    id: "rec_3",
    name: "Mediterranean Quinoa Salad",
    image: "https://images.unsplash.com/photo-1505576399279-565b52d4ac71?auto=format&fit=crop&w=800&q=80",
    prepTime: 15,
    cookTime: 15,
    servings: 3,
    difficulty: "Easy",
    category: "Lunch",
    tags: ["Vegetarian", "Gluten-Free", "Meal-Prep"],
    calories: 380,
    protein: 11,
    carbs: 45,
    fat: 18,
    ingredients: [
      { name: "Quinoa", amount: 150, unit: "g", category: "Pantry" },
      { name: "Cucumber", amount: 1, unit: "medium", category: "Produce" },
      { name: "Red bell pepper", amount: 1, unit: "whole", category: "Produce" },
      { name: "Cherry tomatoes", amount: 100, unit: "g", category: "Produce" },
      { name: "Canned chickpeas", amount: 200, unit: "g", category: "Pantry" },
      { name: "Feta cheese", amount: 80, unit: "g", category: "Dairy & Eggs" },
      { name: "Kalamata olives", amount: 50, unit: "g", category: "Produce" },
      { name: "Olive oil", amount: 2, unit: "tbsp", category: "Pantry" },
      { name: "Lemon juice", amount: 2, unit: "tbsp", category: "Pantry" },
      { name: "Dried oregano", amount: 1, unit: "tsp", category: "Pantry" }
    ],
    instructions: [
      "Rinse quinoa and cook in water according to package instructions, then let it cool.",
      "Dice the cucumber, red bell pepper, and chop the cherry tomatoes.",
      "Rinse and drain the canned chickpeas.",
      "In a large bowl, combine the cooled quinoa, cucumber, bell pepper, tomatoes, chickpeas, olives, and crumbled feta cheese.",
      "Whisk together olive oil, lemon juice, dried oregano, salt, and pepper in a small bowl.",
      "Pour dressing over the salad, toss well to combine, and refrigerate for 30 minutes before serving."
    ]
  },
  {
    id: "rec_4",
    name: "Berry Protein Smoothie Bowl",
    image: "https://images.unsplash.com/photo-1590301157890-4810ed352733?auto=format&fit=crop&w=800&q=80",
    prepTime: 5,
    cookTime: 0,
    servings: 1,
    difficulty: "Easy",
    category: "Snack",
    tags: ["Healthy", "High-Protein", "Quick"],
    calories: 290,
    protein: 24,
    carbs: 35,
    fat: 6,
    ingredients: [
      { name: "Frozen mixed berries", amount: 150, unit: "g", category: "Produce" },
      { name: "Greek yogurt", amount: 150, unit: "g", category: "Dairy & Eggs" },
      { name: "Protein powder (vanilla)", amount: 25, unit: "g", category: "Pantry" },
      { name: "Almond milk", amount: 80, unit: "ml", category: "Dairy & Eggs" },
      { name: "Chia seeds", amount: 1, unit: "tsp", category: "Pantry" },
      { name: "Granola", amount: 20, unit: "g", category: "Bakery" },
      { name: "Sliced banana", amount: 0.5, unit: "whole", category: "Produce" }
    ],
    instructions: [
      "Add frozen mixed berries, Greek yogurt, protein powder, and almond milk into a high-speed blender.",
      "Blend on high until completely smooth, adding a splash more almond milk if it is too thick.",
      "Pour the thick smoothie mixture into a serving bowl.",
      "Arrange sliced banana, granola, and chia seeds neatly on top.",
      "Serve cold immediately with a spoon."
    ]
  },
  {
    id: "rec_5",
    name: "Garlic Butter Shrimp Pasta",
    image: "https://images.unsplash.com/photo-1621510456681-23a23cfb5f57?auto=format&fit=crop&w=800&q=80",
    prepTime: 10,
    cookTime: 12,
    servings: 2,
    difficulty: "Easy",
    category: "Dinner",
    tags: ["Seafood", "Italian", "Quick"],
    calories: 520,
    protein: 34,
    carbs: 58,
    fat: 16,
    ingredients: [
      { name: "Spaghetti pasta", amount: 150, unit: "g", category: "Pantry" },
      { name: "Shrimp (peeled and deveined)", amount: 250, unit: "g", category: "Meat & Seafood" },
      { name: "Unsalted butter", amount: 2, unit: "tbsp", category: "Dairy & Eggs" },
      { name: "Garlic cloves", amount: 4, unit: "pcs", category: "Produce" },
      { name: "Lemon zest & juice", amount: 1, unit: "whole", category: "Produce" },
      { name: "Red pepper flakes", amount: 0.5, unit: "tsp", category: "Pantry" },
      { name: "Fresh parsley", amount: 10, unit: "g", category: "Produce" },
      { name: "Parmesan cheese", amount: 15, unit: "g", category: "Dairy & Eggs" }
    ],
    instructions: [
      "Bring a large pot of salted water to boil and cook spaghetti until al dente. Reserve 60ml of pasta water and drain.",
      "In a large pan, melt the butter over medium heat. Add minced garlic and red pepper flakes, cooking for 1 minute.",
      "Add shrimp in a single layer and cook for 2 minutes per side until pink and opaque.",
      "Pour in lemon juice, lemon zest, and half the chopped parsley.",
      "Toss the cooked spaghetti into the pan. Pour in the reserved pasta water to make a glossy sauce.",
      "Toss well to combine and coat the pasta.",
      "Garnish with remaining parsley and grated Parmesan before serving."
    ]
  },
  {
    id: "rec_6",
    name: "Vegan Sweet Potato & Chickpea Curry",
    image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=800&q=80",
    prepTime: 15,
    cookTime: 25,
    servings: 4,
    difficulty: "Medium",
    category: "Dinner",
    tags: ["Vegan", "Vegetarian", "Gluten-Free"],
    calories: 410,
    protein: 10,
    carbs: 55,
    fat: 18,
    ingredients: [
      { name: "Sweet potato", amount: 400, unit: "g", category: "Produce" },
      { name: "Canned chickpeas", amount: 400, unit: "g", category: "Pantry" },
      { name: "Canned coconut milk", amount: 400, unit: "ml", category: "Pantry" },
      { name: "Onion", amount: 1, unit: "medium", category: "Produce" },
      { name: "Ginger paste", amount: 1, unit: "tbsp", category: "Produce" },
      { name: "Garlic cloves", amount: 3, unit: "pcs", category: "Produce" },
      { name: "Spinach", amount: 100, unit: "g", category: "Produce" },
      { name: "Curry powder", amount: 1.5, unit: "tbsp", category: "Pantry" },
      { name: "Coconut oil", amount: 1, unit: "tbsp", category: "Pantry" },
      { name: "Canned diced tomatoes", amount: 200, unit: "g", category: "Pantry" }
    ],
    instructions: [
      "Peel and dice the sweet potato into bite-sized cubes. Chop the onion and mince garlic.",
      "Heat coconut oil in a large pot over medium heat. Sauté onion, garlic, and ginger paste until softened.",
      "Stir in curry powder for 30 seconds until fragrant.",
      "Add sweet potato cubes, drained chickpeas, diced tomatoes, and coconut milk. Stir well.",
      "Bring to a boil, then reduce heat to low, cover, and simmer for 20 minutes until sweet potatoes are tender.",
      "Uncover, stir in baby spinach, and let it wilt in the hot curry for 2-3 minutes.",
      "Season with salt and pepper to taste, and serve hot with rice or naan."
    ]
  }
];

const INGREDIENT_CATEGORIES = [
  "Produce",
  "Meat & Seafood",
  "Dairy & Eggs",
  "Pantry",
  "Bakery",
  "Frozen Foods",
  "Other"
];

const DEFAULT_NUTRITION_TARGETS = {
  calories: 2000,
  protein: 120, // g
  carbs: 230,   // g
  fat: 65,      // g
  water: 2500   // ml
};

const INITIAL_MEAL_PLAN = {
  Monday: { Breakfast: "rec_1", Lunch: "rec_3", Dinner: "rec_2", Snacks: "rec_4" },
  Tuesday: { Breakfast: "rec_1", Lunch: null, Dinner: "rec_5", Snacks: null },
  Wednesday: { Breakfast: null, Lunch: "rec_3", Dinner: "rec_6", Snacks: "rec_4" },
  Thursday: { Breakfast: "rec_1", Lunch: "rec_3", Dinner: null, Snacks: null },
  Friday: { Breakfast: null, Lunch: null, Dinner: "rec_2", Snacks: "rec_4" },
  Saturday: { Breakfast: "rec_1", Lunch: "rec_5", Dinner: "rec_6", Snacks: null },
  Sunday: { Breakfast: null, Lunch: "rec_3", Dinner: "rec_5", Snacks: "rec_4" }
};
