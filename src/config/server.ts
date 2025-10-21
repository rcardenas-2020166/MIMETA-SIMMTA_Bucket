import type { Express } from "express";

export const createServer = (app : Express, port : number | string) => {
    app.listen(port, () => {
        console.log(`Server is running on port ${port}`);
    });
}