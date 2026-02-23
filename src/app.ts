import express, { Application, Request, Response } from "express";
import v1Routes from "./api/v1/routes";

const app: Application = express();

app.use(express.json());

app.get("/", (req, res) => {
    res.send("Hello, World!");
});

app.get("/api/v1/health", (_req: Request, res: Response) => {
    return res.status(200).json({
        status: "OK",
        uptime: process.uptime(),
        timestamp: new Date().toISOString(),
        version: "1.0.0",
    });
});

app.use("/api/v1", v1Routes);


export default app;