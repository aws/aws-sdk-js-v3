import { AwsSmithyRpcV2CborProtocol } from "@aws-sdk/core/protocols";

// CAUTION: a declaration, not a re-export, so that the cjs build emits one
// chunk per protocol.
export const Protocol = AwsSmithyRpcV2CborProtocol;
