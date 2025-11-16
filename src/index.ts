import { CreateNewFile } from "./CreateFile";
import { AppendToFile } from "./UpdateFile";
import { OpenFile } from "./OpenFile";
import { ReadFile } from "./ReadFile";

CreateNewFile("Historia.txt", "Era uma vez... ");
AppendToFile("Historia.txt", "Um time de futebol americano...");
OpenFile("Historia.txt", "Que lançou uma interceptação!");
ReadFile("Historia.txt");