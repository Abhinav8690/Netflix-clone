import { NextApiRequest, NextApiResponse } from "next";
import prismadb from "@/lib/primsadb";
import serverAuth from "@/lib/serverAuth";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
    if (req.method !== "GET") {
        return res.status(405).end();
    }
    try {
        await serverAuth(req);

        const movies = await prismadb.movie.findMany();
        console.log("Movies data:", JSON.stringify(movies, null, 2));

        return res.status(200).json(movies);
    } catch (error) {
        const errorMessage = (error as Error).message;
        console.error("Error fetching movies:", errorMessage);
        return res.status(400).json({ error: errorMessage });
    }
}