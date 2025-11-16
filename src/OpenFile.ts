import { open } from "fs/promises";

export async function OpenFile(fileName: string, data: string)
{
    const file = await open(fileName, "a");
    await file.write(data);
    console.log(`${fileName} has been opened!`);
}