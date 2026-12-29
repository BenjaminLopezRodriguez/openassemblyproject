create table customers (id int primary key, name text not null, email text not null);

create table orders (
  id int primary key,
  customer_id int not null references customers (id) on delete cascade,
  total int not null,
  paid boolean not null default false
);
