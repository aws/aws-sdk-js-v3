// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListThirdPartyTelemetryEnrichmentsCommand,
  ListThirdPartyTelemetryEnrichmentsCommandInput,
  ListThirdPartyTelemetryEnrichmentsCommandOutput,
} from "../commands/ListThirdPartyTelemetryEnrichmentsCommand";
import { ObservabilityAdminClient } from "../ObservabilityAdminClient";
import type { ObservabilityAdminPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListThirdPartyTelemetryEnrichments: (
  config: ObservabilityAdminPaginationConfiguration,
  input: ListThirdPartyTelemetryEnrichmentsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListThirdPartyTelemetryEnrichmentsCommandOutput, NonNullable<ListThirdPartyTelemetryEnrichmentsCommandOutput["TelemetryEnrichments"]>[number]> = createPaginator<
  ObservabilityAdminPaginationConfiguration,
  ListThirdPartyTelemetryEnrichmentsCommandInput,
  ListThirdPartyTelemetryEnrichmentsCommandOutput,
  NonNullable<ListThirdPartyTelemetryEnrichmentsCommandOutput["TelemetryEnrichments"]>[number]
>(ObservabilityAdminClient, ListThirdPartyTelemetryEnrichmentsCommand, "NextToken", "NextToken", "MaxResults", "TelemetryEnrichments");
