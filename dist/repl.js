export function cleanInput(input) {
    return input.replaceAll(/\s+/g, " ").trim().split(" ");
}
