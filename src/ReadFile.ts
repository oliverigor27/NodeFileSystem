import { readFile } from "fs/promises";

export async function ReadFile(filePath: string)
{
    const data = await readFile(filePath);
    console.log(data.toString());
}