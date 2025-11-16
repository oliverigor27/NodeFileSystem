import { writeFile } from "fs/promises";

export async function CreateNewFile(fileName: string, data: string)
{
    try {
        await writeFile(fileName, data);
        console.log(`Wrote file ${fileName}`)
    } catch (error) {
        console.error(error);
    }
}
