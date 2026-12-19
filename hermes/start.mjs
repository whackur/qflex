import { realpath } from "node:fs/promises";
import { homedir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

// Resolve the managed pointer once so both entries use the same runtime.
const runtime = await realpath(join(homedir(), ".qflex", "current")).catch((cause) => {
  throw new Error("Cannot open ~/.qflex/current. Install the QFlex runtime first.", { cause });
});
process.env.QFLEX_BROKER_ENTRY = join(runtime, "packages", "broker", "dist", "bin.js");
await import(pathToFileURL(join(runtime, "packages", "mcp", "dist", "stdio.js")).href);
