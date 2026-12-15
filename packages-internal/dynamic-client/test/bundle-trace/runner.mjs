// Sends one Lambda ListFunctions through the bundle with a stub request handler.
import { register } from "node:module";
import { readFileSync } from "node:fs";
register(new URL("./hooks.mjs", import.meta.url));
const { createDynamicClient } = await import(process.env.BUNDLE_URL + "index.js");
const { LambdaClient, ListFunctionsCommand } = createDynamicClient(
  JSON.parse(readFileSync(process.env.MODEL_PATH, "utf8"))
);
const client = new LambdaClient({
  region: "us-west-2",
  credentials: { accessKeyId: "AKID", secretAccessKey: "SECRET" },
  requestHandler: {
    handle: async () => ({ response: { statusCode: 200, headers: {}, body: new TextEncoder().encode("{}") } }),
  },
});
await client.send(new ListFunctionsCommand({}));
process.stdout.write("SENT\n");
