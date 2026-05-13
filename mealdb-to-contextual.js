const meal = msg.payload.meals[0];

const ingredients = [];
for (let i = 1; i <= 20; i++) {
    const name = (meal[`strIngredient${i}`] || '').trim();
    const measurement = (meal[`strMeasure${i}`] || '').trim();
    if (name) {
        ingredients.push({ name, measurement });
    }
}

const instructions = (meal.strInstructions || '')
    .split(/\r\n|\r|\n/)
    .map(s => s.trim())
    .filter(s => s.length > 0);

const descParts = [];
if (meal.strCategory) descParts.push(`Category: ${meal.strCategory}`);
if (meal.strArea)     descParts.push(`Cuisine: ${meal.strArea}`);

const recipe = {
    id:           crypto.randomUUID(),
    email:        msg.email,
    title:        meal.strMeal,
    source:       'themealdb',
    ingredients:  ingredients,
    instructions: instructions,
    likes:        0,
    dislikes:     0,
};

if (descParts.length)   recipe.description = descParts.join(' | ');
if (meal.strMealThumb)  recipe.photoUrl    = meal.strMealThumb;

msg.payload = recipe;
return msg;
