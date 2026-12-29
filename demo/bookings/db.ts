// A stand-in, so the demo compiles. There's no database.
export declare const db: { booking: { deleteMany(q: { where: Record<string, unknown> }): Promise<void> } };
export declare function currentCustomer(req: Request): Promise<{ id: number } | null>;
