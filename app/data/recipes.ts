export type Difficulty = "Easy" | "Medium" | "Hard";
export type Category = "Breakfast" | "Main" | "Soup" | "Salad" | "Dessert";

export type Recipe = {
    id: number;
    title: string;
    description: string;
    image: string;
    category: Category;
    difficulty: Difficulty;
    prepTime: number; // minutes
    cookTime: number; // minutes
    servings: number;
    ingredients: string[];
    steps: string[];
};


export const categories: Category[] = ["Breakfast", "Main", "Soup", "Salad", "Dessert"];
