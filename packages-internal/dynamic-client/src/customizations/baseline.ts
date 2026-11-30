/**
 * Modules that clients use regardless of the model: serde, retry,
 * logging, endpoints and SigV4 auth. The registry imports this module, not its
 * members, so bundlers place the baseline in one chunk group instead of one
 * chunk per module.
 *
 * @internal
 */
export * as awsCoreClient from "@aws-sdk/core/client";
export * as smithyCoreChecksum from "@smithy/core/checksum";
export * as smithyCoreClient from "@smithy/core/client";
export * as smithyCoreConfig from "@smithy/core/config";
export * as smithyCoreEndpoints from "@smithy/core/endpoints";
export * as smithyCoreProtocols from "@smithy/core/protocols";
export * as smithyCoreRetry from "@smithy/core/retry";
export * as smithyCoreSchema from "@smithy/core/schema";
export * as smithyCoreSerde from "@smithy/core/serde";
export * as typecheck from "@smithy/typecheck";
export * as authSchemes from "../auth/authSchemes";
export * as endpointProvider from "../endpoint/buildEndpointProvider";
export * as userAgent from "./userAgent";
