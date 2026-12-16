import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text =
  "2:14 AM alert: $487.63 at Etsy for a life-size animatronic garden gnome named Gerald. It's me, your checking account: $4.19 left, and Gerald lives here now, rent-free.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text);
