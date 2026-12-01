import express from 'express';
import cors from "cors";
import path from "path";
import dotenv from "dotenv";
import { pseudoRandom, seededShuffle } from "./utils/pseudo-random";

dotenv.config();

const app = express();
app.use(express.json());

app.use(cors());
app.use(express.static(path.join(__dirname, "../../client/dist")));

app.get("/api/days", (_, res) => {
    const usedIds = new Set<number>();
    const generator = pseudoRandom(parseInt(process.env.ROBO_SEED || "1"));
    const days: { day: number, id: number | undefined }[] = [];
    const today = new Date();
    const currentDay = today.getDate();
    if (process.env.YEAR) {
        const year = parseInt(process.env.YEAR);
        const startDate = new Date(year, 11, 1);
        const startCalendar = today >= startDate;
        if (!startCalendar) {
            days.push(...Array.from({ length: 24 }, (_, index) => ({
                day: index + 1,
                id: undefined,
            })));
        } else {
            const christmasDay = new Date(year, 11, 25);
            for (let day = 1; day < 25; day++) {
                if (day <= currentDay || today >= christmasDay) {
                    let id = undefined;
                    while (!id || usedIds.has(id)) {
                        const randomValue = generator();
                        id = (randomValue % 46) + 3;
                    }
                    days.push({ day, id });
                    usedIds.add(id);
                } else {
                    days.push(...Array.from({ length: 25 - day }, (_, index) => ({
                        day: day + index,
                        id: undefined,
                    })));
                    break;
                }
            }
        }
        seededShuffle(days, parseInt(process.env.SHUFFLE_SEED || "2"));
    }
    res.json(days);
});

// SPA fallback
app.use((req, res, next) => {
    if (req.path.startsWith("/api")) return next();
    res.sendFile(path.join(__dirname, "../../client/dist/index.html"));
});

export default app;
