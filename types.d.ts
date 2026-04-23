import {connection } from 'mongoose';

declare global {
    var mongoose: {
        conn: typeof connection | null;
        promise: Promise<typeof connection> | null;
    };
}
export {};