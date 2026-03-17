-- Run after creating a user session in SQL editor by replacing :user_id
insert into public.accounts (user_id, name, type, initial_balance)
values
  (:user_id, 'Cash', 'cash', 150),
  (:user_id, 'Main Bank', 'bank', 1200),
  (:user_id, 'Savings', 'savings', 5000);

insert into public.categories (user_id, name, type, monthly_limit, icon)
values
  (:user_id, 'Groceries', 'expense', 400, 'shopping-cart'),
  (:user_id, 'Restaurants', 'expense', 250, 'utensils'),
  (:user_id, 'Transport', 'expense', 150, 'bus'),
  (:user_id, 'Drinks', 'expense', 120, 'glass-water'),
  (:user_id, 'Salary', 'income', null, 'wallet'),
  (:user_id, 'Side Income', 'income', null, 'briefcase');
