// smithy-typescript generated code
import { makeBuilder } from "@smithy/core/client";
import { getEndpointPlugin } from "@smithy/core/endpoints";
import type { EndpointParameterInstructions } from "@smithy/types";

import { commonParams } from "./endpoint/EndpointParameters";
import type { KiroAdminClientResolvedConfig, ServiceInputTypes, ServiceOutputTypes } from "./KiroAdminClient";


/**
 * @internal
 */
export const command = makeBuilder<KiroAdminClientResolvedConfig, ServiceInputTypes, ServiceOutputTypes>(commonParams, "KiroControlPlaneQDeveloperService", "KiroAdminClient", getEndpointPlugin);

/**
 * @internal
 */
export const _ep0: EndpointParameterInstructions = {};

/**
 * @internal
 */
export const _mw0 = (Command: any, cs: any, config: any, o: any) => [
];
