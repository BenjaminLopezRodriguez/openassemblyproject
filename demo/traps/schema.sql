create table orders (id int primary key, total int not null);

-- Items are part of an order, so they go with it.
create table order_items (
  id int primary key,
  order_id int not null references orders (id) on delete cascade
);

-- We used to have "customer_id int references customers (id) on delete cascade" on orders. Never again.
