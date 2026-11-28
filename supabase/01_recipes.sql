-- Move recipe data from R2 (recipes.json) into Postgres

create table public.recipes (
                                id int primary key,
                                title text not null,
                                description text not null,
                                image text not null,  -- R2 object key, e.g. images/1.jpg
                                category text not null check (category in ('Breakfast', 'Main', 'Soup', 'Salad', 'Dessert')),
                                difficulty text not null check (difficulty in ('Easy', 'Medium', 'Hard')),
                                prep_time int not null check (prep_time >= 0),
                                cook_time int not null check (cook_time >= 0),
                                servings int not null check (servings > 0),
                                ingredients text[] not null,
                                steps text[] not null,
                                created_at timestamptz not null default now()
);

alter table public.recipes enable row level security;

create policy "Recipes are visible to everyone"
  on public.recipes for select to anon, authenticated using (true);

grant select on public.recipes to anon, authenticated;

insert into public.recipes
(id, title, description, image, category, difficulty, prep_time, cook_time, servings, ingredients, steps)
values
    (1, 'Classic Spaghetti Carbonara', 'Silky Roman pasta with eggs, pecorino, guanciale and black pepper. No cream needed.', 'images/1.jpg', 'Main', 'Medium', 10, 15, 2,
     array['200 g spaghetti', '100 g guanciale or pancetta', '2 eggs + 1 yolk', '50 g pecorino romano, grated', 'Freshly ground black pepper', 'Salt'],
     array['Boil the spaghetti in well-salted water until al dente.', 'Fry the guanciale in a dry pan until crisp; turn off the heat.', 'Whisk eggs, yolk, pecorino and plenty of pepper in a bowl.', 'Toss the drained pasta with the guanciale, then off the heat stir in the egg mix with a splash of pasta water until creamy.', 'Serve immediately with extra pecorino and pepper.']),
    (2, 'Fluffy Buttermilk Pancakes', 'Tall, tender pancakes with golden edges. A weekend breakfast staple.', 'images/2.jpg', 'Breakfast', 'Easy', 10, 15, 4,
     array['250 g flour', '2 tbsp sugar', '2 tsp baking powder', '½ tsp baking soda', 'Pinch of salt', '300 ml buttermilk', '2 eggs', '40 g melted butter'],
     array['Whisk the dry ingredients in a large bowl.', 'In another bowl whisk buttermilk, eggs and melted butter.', 'Fold wet into dry until just combined. Lumps are fine.', 'Cook ladlefuls on a buttered pan over medium heat until bubbles form, then flip.', 'Serve warm with maple syrup and berries.']),
    (3, 'Shakshuka', 'Eggs gently poached in a spiced tomato and pepper sauce. Bring bread for dipping.', 'images/3.jpg', 'Breakfast', 'Easy', 10, 20, 3,
     array['2 tbsp olive oil', '1 onion, sliced', '1 red pepper, sliced', '2 garlic cloves', '1 tsp cumin', '1 tsp paprika', '400 g canned tomatoes', '5 eggs', 'Fresh parsley, feta to serve'],
     array['Soften onion and pepper in olive oil for 6–8 minutes.', 'Add garlic and spices, cook for 1 minute.', 'Pour in tomatoes and simmer for 10 minutes until thickened. Season.', 'Make wells in the sauce, crack in the eggs, cover and cook until whites set.', 'Top with parsley and crumbled feta.']),
    (4, 'Chicken Tikka Masala', 'Charred, yogurt-marinated chicken in a rich, creamy tomato curry sauce.', 'images/4.jpg', 'Main', 'Hard', 30, 40, 4,
     array['600 g chicken thighs', '150 g yogurt', '2 tbsp garam masala', '1 onion, diced', '3 garlic cloves', '1 tbsp grated ginger', '400 g tomato passata', '150 ml cream', 'Fresh coriander'],
     array['Marinate chicken in yogurt, half the garam masala and salt for at least 30 minutes.', 'Grill or pan-sear the chicken until charred; set aside.', 'Cook onion, garlic and ginger until golden, add remaining spices.', 'Add passata and simmer 15 minutes, then stir in cream.', 'Add chicken, simmer 10 minutes and finish with coriander.']),
    (5, 'Margherita Pizza', 'Thin, blistered crust with San Marzano tomato, fresh mozzarella and basil.', 'images/5.jpg', 'Main', 'Medium', 90, 10, 2,
     array['250 g pizza flour', '160 ml warm water', '3 g dried yeast', '5 g salt', '100 g crushed tomatoes', '125 g mozzarella', 'Fresh basil', 'Olive oil'],
     array['Mix flour, water, yeast and salt; knead 10 minutes until smooth.', 'Let the dough rise covered for at least 1 hour.', 'Preheat the oven to its maximum with a tray inside.', 'Stretch the dough, spread tomatoes, add torn mozzarella.', 'Bake 8–10 minutes, then finish with basil and olive oil.']),
    (6, 'Greek Village Salad', 'Juicy tomatoes, cucumber, olives and a slab of feta. Summer on a plate.', 'images/6.jpg', 'Salad', 'Easy', 15, 0, 2,
     array['3 ripe tomatoes', '1 cucumber', '½ red onion', '1 green pepper', 'Handful of Kalamata olives', '200 g feta', 'Dried oregano', 'Extra virgin olive oil'],
     array['Cut tomatoes and cucumber into chunks, slice onion and pepper thinly.', 'Combine in a bowl with the olives and season with salt.', 'Place the feta on top as one block.', 'Sprinkle with oregano and drizzle generously with olive oil.']),
    (7, 'Tomato Basil Soup', 'Roasted tomato soup, velvety and bright. Perfect with a grilled cheese.', 'images/7.jpg', 'Soup', 'Easy', 10, 30, 4,
     array['1 kg tomatoes, halved', '1 onion', '4 garlic cloves', '3 tbsp olive oil', '500 ml vegetable stock', 'Large handful of basil', 'Splash of cream (optional)'],
     array['Roast tomatoes, onion and garlic with olive oil at 200 °C for 25 minutes.', 'Transfer to a pot with the stock and simmer 5 minutes.', 'Add basil and blend until smooth.', 'Season, stir in cream if using, and serve hot.']),
    (8, 'Chocolate Lava Cake', 'Individual chocolate cakes with a molten, gooey centre. Ready in under 30 minutes.', 'images/8.jpg', 'Dessert', 'Medium', 15, 12, 4,
     array['120 g dark chocolate', '100 g butter', '2 eggs + 2 yolks', '60 g sugar', '30 g flour', 'Cocoa powder for dusting'],
     array['Butter four ramekins and dust with cocoa. Preheat oven to 220 °C.', 'Melt chocolate and butter together; let cool slightly.', 'Whisk eggs, yolks and sugar until pale, fold in the chocolate, then the flour.', 'Divide between ramekins and bake 10–12 minutes until edges set but centre wobbles.', 'Rest 1 minute, turn out onto plates and serve immediately.']),
    (9, 'Mercimek Çorbası', 'Silky Turkish red lentil soup with cumin, finished with a squeeze of lemon.', 'images/9.jpg', 'Soup', 'Easy', 10, 30, 4,
     array['250 g red lentils', '1 onion, diced', '1 carrot, grated', '2 garlic cloves', '1 tbsp tomato paste', '1 tsp cumin', '1 l vegetable stock', '2 tbsp butter', 'Lemon wedges to serve'],
     array['Melt the butter and soften the onion and carrot for 5 minutes.', 'Stir in garlic, tomato paste and cumin for 1 minute.', 'Add rinsed lentils and stock; simmer 25 minutes until soft.', 'Blend until smooth and season with salt.', 'Serve with lemon wedges and a drizzle of melted butter.']);

-- Every comment must now belong to an existing recipe
alter table public.comments
    add constraint comments_recipe_id_fkey
        foreign key (recipe_id) references public.recipes(id) on delete cascade;