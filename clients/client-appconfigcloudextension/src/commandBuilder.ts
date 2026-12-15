// smithy-typescript generated code
import { makeBuilder } from "@smithy/core/client";
import { getEndpointPlugin } from "@smithy/core/endpoints";
import type { EndpointParameterInstructions } from "@smithy/types";

import type {
  AppConfigCloudExtensionClientResolvedConfig,
  ServiceInputTypes,
  ServiceOutputTypes,
} from "./AppConfigCloudExtensionClient";
import { commonParams } from "./endpoint/EndpointParameters";


/**
 * @internal
 */
export const command = makeBuilder<AppConfigCloudExtensionClientResolvedConfig, ServiceInputTypes, ServiceOutputTypes>(commonParams, "AppConfig", "AppConfigCloudExtensionClient", getEndpointPlugin);

/**
 * @internal
 */
export const _ep0: EndpointParameterInstructions = {};

/**
 * @internal
 */
export const _mw0 = (Command: any, cs: any, config: any, o: any) => [
];
