// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { GetTriggersCommand, GetTriggersCommandInput, GetTriggersCommandOutput } from "../commands/GetTriggersCommand";
import { GlueClient } from "../GlueClient";
import type { GluePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetTriggers: (
  config: GluePaginationConfiguration,
  input: GetTriggersCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetTriggersCommandOutput, NonNullable<GetTriggersCommandOutput["Triggers"]>[number]> = createPaginator<
  GluePaginationConfiguration,
  GetTriggersCommandInput,
  GetTriggersCommandOutput,
  NonNullable<GetTriggersCommandOutput["Triggers"]>[number]
>(GlueClient, GetTriggersCommand, "NextToken", "NextToken", "MaxResults", "Triggers");
