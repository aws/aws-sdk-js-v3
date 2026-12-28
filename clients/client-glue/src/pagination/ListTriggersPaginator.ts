// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListTriggersCommand,
  ListTriggersCommandInput,
  ListTriggersCommandOutput,
} from "../commands/ListTriggersCommand";
import { GlueClient } from "../GlueClient";
import type { GluePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListTriggers: (
  config: GluePaginationConfiguration,
  input: ListTriggersCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListTriggersCommandOutput, NonNullable<ListTriggersCommandOutput["TriggerNames"]>[number]> = createPaginator<
  GluePaginationConfiguration,
  ListTriggersCommandInput,
  ListTriggersCommandOutput,
  NonNullable<ListTriggersCommandOutput["TriggerNames"]>[number]
>(GlueClient, ListTriggersCommand, "NextToken", "NextToken", "MaxResults", "TriggerNames");
