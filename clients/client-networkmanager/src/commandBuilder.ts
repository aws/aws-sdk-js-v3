// smithy-typescript generated code
import { makeBuilder } from "@smithy/core/client";
import { getEndpointPlugin } from "@smithy/core/endpoints";
import type { EndpointParameterInstructions } from "@smithy/types";

import { commonParams } from "./endpoint/EndpointParameters";
import type { NetworkManagerClientResolvedConfig, ServiceInputTypes, ServiceOutputTypes } from "./NetworkManagerClient";


/**
 * @internal
 */
export const command = makeBuilder<NetworkManagerClientResolvedConfig, ServiceInputTypes, ServiceOutputTypes>(commonParams, "NetworkManager", "NetworkManagerClient", getEndpointPlugin);

/**
 * @internal
 */
export const _ep0: EndpointParameterInstructions = {};

/**
 * @internal
 */
export const _ep1: EndpointParameterInstructions = {
  NetworkAgentRegional: { type: "staticContextParams", value: true },
};

/**
 * @internal
 */
export const _ep2: EndpointParameterInstructions = {
  OperationType: { type: "staticContextParams", value: `TAGGING` },
  ResourceARN: { type: "contextParams", name: "ResourceArn" },
};

/**
 * @internal
 */
export const _mw0 = (Command: any, cs: any, config: any, o: any) => [
];
