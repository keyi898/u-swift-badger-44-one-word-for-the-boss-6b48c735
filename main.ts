import * as fs from "node:fs";
import * as path from "node:path";

const WORD: string = "Seagull";

function validate(word: string): void {
  const bytes: Buffer = Buffer.from(word, "utf8");
  if (bytes.toString("utf8") !== word) {
    throw new Error("word does not round-trip as UTF-8");
  }
  const count: number = [...word].length;
  if (count < 1 || count > 30) {
    throw new Error(`word must be 1-30 characters, got ${count}`);
  }
  if (word.trim().length === 0) {
    throw new Error("word must not be only white space");
  }
  if (/\s/.test(word)) {
    throw new Error("word must be a single word with no whitespace");
  }
  if (/[\u0000-\u001F\u007F]/.test(word)) {
    throw new Error("word must not contain control characters");
  }
}

function main(): void {
  validate(WORD);

  const outDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  fs.mkdirSync(outDir, { recursive: true });
  const outFile: string = path.join(outDir, "entry.txt");

  const expected: Buffer = Buffer.from(WORD, "utf8");
  fs.writeFileSync(outFile, expected);

  const written: Buffer = fs.readFileSync(outFile);
  if (!written.equals(expected)) {
    throw new Error("written entry.txt does not match the expected bytes");
  }
  if (written.toString("utf8") !== WORD) {
    throw new Error("written entry.txt does not decode back to the word");
  }

  console.log(
    `ok: wrote "${WORD}" (${[...WORD].length} chars, ${expected.length} bytes, no trailing newline) to ${outFile}`,
  );
}

try {
  main();
} catch (err: unknown) {
  console.error(`error: ${err instanceof Error ? err.message : String(err)}`);
  process.exit(1);
}
