import { appendFile as append } from "fs/promises";

export async function AppendToFile(filename: string, data: string)
{
    try {
        await append(filename, data, { flag: "a" });
        console.log(`Append in the file ${filename}`);
    } catch (error) {
        console.error(error);
    }
}