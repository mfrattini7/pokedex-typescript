export function cleanInput(input: string): string[] {
  return input.replaceAll(/\s+/g, " ").trim().split(" ")
}