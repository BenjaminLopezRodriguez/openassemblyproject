create table customers (id int primary key, name text not null);

create table bookings (
  id int primary key,
  customer_id int not null references customers (id) on delete restrict,
  day date not null
);
