import { db } from "../lib/db";

export const cleanUp = () => db.order.deleteMany();
