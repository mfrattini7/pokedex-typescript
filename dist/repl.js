import { createInterface } from "node:readline";
export function cleanInput(input) {
    return input.toLowerCase().replaceAll(/\s+/g, " ").trim().split(" ").filter(it => it != "");
}
export function startREPL() {
    const rl = createInterface({
        input: process.stdin,
        output: process.stdout,
        prompt: "Pokedex > ",
    });
    rl.on("line", (input) => {
        const words = cleanInput(input);
        if (words.length === 0) {
            rl.prompt();
        }
        else {
            console.log(`Your command was: ${words[0]}`);
            rl.prompt();
        }
    });
    rl.prompt();
}
