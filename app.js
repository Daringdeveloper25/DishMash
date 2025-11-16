// Sample dish database
const dishDatabase = {
    "spaghetti carbonara": {
        ingredients: [
            "400g spaghetti",
            "200g pancetta or guanciale",
            "4 large eggs",
            "100g Pecorino Romano cheese",
            "Black pepper",
            "Salt"
        ],
        steps: [
            "Cook spaghetti in salted boiling water until al dente",
            "Dice and fry pancetta until crispy",
            "Beat eggs with grated Pecorino and black pepper",
            "Drain pasta, reserving some pasta water",
            "Mix hot pasta with pancetta and egg mixture off heat",
            "Add pasta water if needed for creamy consistency"
        ]
    },
    "caesar salad": {
        ingredients: [
            "1 head romaine lettuce",
            "100g Parmesan cheese",
            "2 cups croutons",
            "Caesar dressing",
            "2 cloves garlic",
            "Lemon juice",
            "Worcestershire sauce"
        ],
        steps: [
            "Wash and chop romaine lettuce",
            "Make dressing with garlic, lemon juice, and Worcestershire",
            "Toss lettuce with dressing",
            "Add grated Parmesan",
            "Top with croutons",
            "Serve immediately"
        ]
    },
    "chicken stir fry": {
        ingredients: [
            "500g chicken breast",
            "2 bell peppers",
            "1 onion",
            "3 cloves garlic",
            "Soy sauce",
            "Ginger",
            "Sesame oil",
            "Vegetables (broccoli, carrots)"
        ],
        steps: [
            "Cut chicken into bite-sized pieces",
            "Chop vegetables into even pieces",
            "Heat oil in wok on high heat",
            "Stir-fry chicken until cooked through",
            "Add vegetables and stir-fry for 3-4 minutes",
            "Add soy sauce, garlic, and ginger",
            "Toss everything together and serve hot"
        ]
    },
    "margherita pizza": {
        ingredients: [
            "Pizza dough",
            "400g crushed tomatoes",
            "250g fresh mozzarella",
            "Fresh basil leaves",
            "Olive oil",
            "Salt",
            "Garlic"
        ],
        steps: [
            "Preheat oven to maximum temperature",
            "Roll out pizza dough into a circle",
            "Spread tomato sauce on the dough",
            "Add torn mozzarella pieces",
            "Drizzle with olive oil",
            "Bake for 10-12 minutes until crust is golden",
            "Top with fresh basil before serving"
        ]
    },
    "tacos": {
        ingredients: [
            "8 taco shells",
            "500g ground beef",
            "Taco seasoning",
            "Shredded lettuce",
            "Diced tomatoes",
            "Shredded cheese",
            "Sour cream",
            "Salsa"
        ],
        steps: [
            "Brown ground beef in a pan",
            "Add taco seasoning and water, simmer",
            "Warm taco shells in oven",
            "Fill shells with seasoned meat",
            "Add lettuce, tomatoes, and cheese",
            "Top with sour cream and salsa",
            "Serve immediately"
        ]
    }
};

/**
 * Combines two dishes by merging their ingredients and steps
 * @param {string} dish1 - Name of the first dish
 * @param {string} dish2 - Name of the second dish
 * @returns {Object} Object containing combined name, ingredients, and steps
 */
function combineDishes(dish1, dish2) {
    const dish1Lower = dish1.toLowerCase().trim();
    const dish2Lower = dish2.toLowerCase().trim();
    
    // Get dish data from database
    const dish1Data = dishDatabase[dish1Lower];
    const dish2Data = dishDatabase[dish2Lower];
    
    // If dishes not found, create a simple merged result
    if (!dish1Data || !dish2Data) {
        return {
            name: `${dish1} + ${dish2}`,
            ingredients: dish1Data ? dish1Data.ingredients : [],
            steps: dish2Data ? dish2Data.steps : [],
            error: !dish1Data && !dish2Data ? "Both dishes not found in database" : 
                   !dish1Data ? `"${dish1}" not found in database` : 
                   `"${dish2}" not found in database`
        };
    }
    
    // Combine ingredients (merge both lists, removing exact duplicates)
    const combinedIngredients = [...new Set([...dish1Data.ingredients, ...dish2Data.ingredients])];
    
    // Combine steps (interleave or sequence steps from both dishes)
    const combinedSteps = [
        ...dish1Data.steps.map(step => `From ${dish1}: ${step}`),
        ...dish2Data.steps.map(step => `From ${dish2}: ${step}`)
    ];
    
    // Create a combined name
    const combinedName = `${dish1} ${dish2} Fusion`;
    
    return {
        name: combinedName,
        ingredients: combinedIngredients,
        steps: combinedSteps
    };
}

// DOM elements
const dishForm = document.getElementById('dishForm');
const resultDiv = document.getElementById('result');
const combinedNameSpan = document.getElementById('combinedName');
const ingredientsList = document.getElementById('ingredientsList');
const stepsList = document.getElementById('stepsList');

// Form submit handler
dishForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const dish1 = document.getElementById('dish1').value;
    const dish2 = document.getElementById('dish2').value;
    
    // Combine the dishes
    const result = combineDishes(dish1, dish2);
    
    // Display the result
    combinedNameSpan.textContent = result.name;
    
    // Clear previous results
    ingredientsList.innerHTML = '';
    stepsList.innerHTML = '';
    
    // Add ingredients
    result.ingredients.forEach(ingredient => {
        const li = document.createElement('li');
        li.textContent = ingredient;
        ingredientsList.appendChild(li);
    });
    
    // Add steps
    result.steps.forEach(step => {
        const li = document.createElement('li');
        li.textContent = step;
        stepsList.appendChild(li);
    });
    
    // Show error message if applicable
    if (result.error) {
        const errorP = document.createElement('p');
        errorP.textContent = `Note: ${result.error}. Showing available data.`;
        errorP.style.color = '#ff6b6b';
        errorP.style.marginBottom = '20px';
        errorP.style.padding = '10px';
        errorP.style.backgroundColor = '#ffe0e0';
        errorP.style.borderRadius = '5px';
        resultDiv.insertBefore(errorP, resultDiv.firstChild.nextSibling);
    }
    
    // Show result section
    resultDiv.classList.remove('hidden');
    
    // Scroll to result
    resultDiv.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
});
