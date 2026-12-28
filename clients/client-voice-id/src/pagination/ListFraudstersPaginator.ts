// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListFraudstersCommand,
  ListFraudstersCommandInput,
  ListFraudstersCommandOutput,
} from "../commands/ListFraudstersCommand";
import { VoiceIDClient } from "../VoiceIDClient";
import type { VoiceIDPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListFraudsters: (
  config: VoiceIDPaginationConfiguration,
  input: ListFraudstersCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListFraudstersCommandOutput, NonNullable<ListFraudstersCommandOutput["FraudsterSummaries"]>[number]> = createPaginator<
  VoiceIDPaginationConfiguration,
  ListFraudstersCommandInput,
  ListFraudstersCommandOutput,
  NonNullable<ListFraudstersCommandOutput["FraudsterSummaries"]>[number]
>(VoiceIDClient, ListFraudstersCommand, "NextToken", "NextToken", "MaxResults", "FraudsterSummaries");
