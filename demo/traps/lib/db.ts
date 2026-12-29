// A stand-in, so the demo compiles. There's no database.
type Table = {
  create(q: { data: Record<string, unknown> }): Promise<void>;
  deleteMany(q?: { where: Record<string, unknown> }): Promise<void>;
  update(q: { where: Record<string, unknown>; data: Record<string, unknown> }): Promise<void>;
};
export declare const db: { order: Table; refund: Table; message: Table };
export declare function readCookie(req: Request): { admin: boolean } | null;
export declare function sameSignature(body: string, sent: string | null): boolean;
