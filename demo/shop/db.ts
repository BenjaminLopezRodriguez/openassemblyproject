// A stand-in, so the demo compiles. There's no database.
type Table = {
  deleteMany(q: { where: Record<string, unknown> }): Promise<void>;
  update(q: { where: Record<string, unknown>; data: Record<string, unknown> }): Promise<void>;
};
export declare const db: { order: Table; customer: Table };
export declare function auth(): Promise<{ admin: boolean } | null>;
export declare function signed(body: string, signature: string | null): boolean;
