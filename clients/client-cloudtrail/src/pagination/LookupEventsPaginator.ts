// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CloudTrailClient } from "../CloudTrailClient";
import {
  LookupEventsCommand,
  LookupEventsCommandInput,
  LookupEventsCommandOutput,
} from "../commands/LookupEventsCommand";
import type { CloudTrailPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateLookupEvents: (
  config: CloudTrailPaginationConfiguration,
  input: LookupEventsCommandInput,
  ...rest: any[]
) => ItemsPaginator<LookupEventsCommandOutput, NonNullable<LookupEventsCommandOutput["Events"]>[number]> = createPaginator<
  CloudTrailPaginationConfiguration,
  LookupEventsCommandInput,
  LookupEventsCommandOutput,
  NonNullable<LookupEventsCommandOutput["Events"]>[number]
>(CloudTrailClient, LookupEventsCommand, "NextToken", "NextToken", "MaxResults", "Events");
