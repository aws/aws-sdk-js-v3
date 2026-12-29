import { HttpRequest } from "@smithy/core/protocols";
import { describe, expect, test as it, vi } from "vitest";

import { AwsSdkSigV4ASigner } from "./AwsSdkSigV4ASigner";

describe(AwsSdkSigV4ASigner.name, () => {
  const sign = async (signingProperties: Record<string, unknown>, sigv4aSigningRegionSet?: string[]) => {
    const requestSigner = { sign: vi.fn(async (request: HttpRequest, _options: Record<string, unknown>) => request) };
    await new AwsSdkSigV4ASigner().sign(
      new HttpRequest({ hostname: "sts.us-west-2.amazonaws.com" }),
      { accessKeyId: "akid", secretAccessKey: "secret" },
      {
        context: {},
        config: {
          signer: async () => requestSigner,
          systemClockOffset: 0,
          sigv4aSigningRegionSet: async () => sigv4aSigningRegionSet,
        },
        ...signingProperties,
      }
    );
    return requestSigner.sign.mock.calls[0]![1];
  };

  it("requests the sigv4a algorithm", async () => {
    expect(await sign({ signingRegion: "us-west-2" })).toMatchObject({
      signingRegion: "us-west-2",
      signingAlgorithm: "sigv4a",
    });
  });

  it("leaves the signing region unset without a region set or signing region", async () => {
    const args = await sign({ region: "us-west-2" });
    expect(args.signingRegion).toBeUndefined();
    expect(args.signingAlgorithm).toBe("sigv4a");
  });

  it("joins the signing region set from signing properties", async () => {
    expect(await sign({ signingRegion: "us-west-2", signingRegionSet: ["*"] })).toMatchObject({
      signingRegion: "*",
    });
  });

  it("prefers the configured signing region set", async () => {
    expect(
      await sign({ signingRegion: "us-west-2", signingRegionSet: ["*"] }, ["us-west-2", "us-east-1"])
    ).toMatchObject({
      signingRegion: "us-west-2,us-east-1",
    });
  });
});
