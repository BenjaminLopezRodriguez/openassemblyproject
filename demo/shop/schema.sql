create table customers (id int primary key, name text not null, email text not null);

create table orders (
  id int primary key,
  customer_id int not null references customers (id) on delete restrict,
  total int not null,
  paid boolean not null default false
);

create table payments (
  id int primary key,
  order_id int not null references orders (id) on delete restrict,
  amount int not null
);
