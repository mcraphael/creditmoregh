-- Seed demo credit offers
insert into credit_offers (id, months, interest_percent, min_downpayment_ghs)
values
  (gen_random_uuid(), 3, 0, 0),
  (gen_random_uuid(), 6, 0, 0);

-- Seed demo products (names only; images paths assume /public/images)
insert into products (id, name, slug, description, price_ghs, images, category, stock)
values
  (gen_random_uuid(), 'Samsung 254L Top-Freezer Refrigerator', 'samsung-254l-refrigerator', 'Energy-efficient refrigerator with spacious compartments for family use.', 3200, array['/images/fridge-1.jpg'], 'Home Appliances', 8),
  (gen_random_uuid(), 'LG 6kg Front Load Washing Machine', 'lg-6kg-washing-machine', 'Front load washing machine with multiple wash programs.', 2100, array['/images/wm-1.jpg'], 'Home Appliances', 5),
  (gen_random_uuid(), 'Philips 32" LED Smart TV', 'philips-32-led-smart-tv', 'Crisp display smart TV with built-in streaming apps.', 1800, array['/images/tv-1.jpg'], 'Home Appliances', 10);

-- Note: adjust or add more seeds as needed
