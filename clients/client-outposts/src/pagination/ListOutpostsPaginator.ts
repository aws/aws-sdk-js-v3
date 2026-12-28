// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListOutpostsCommand,
  ListOutpostsCommandInput,
  ListOutpostsCommandOutput,
} from "../commands/ListOutpostsCommand";
import { OutpostsClient } from "../OutpostsClient";
import type { OutpostsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListOutposts: (
  config: OutpostsPaginationConfiguration,
  input: ListOutpostsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListOutpostsCommandOutput, NonNullable<ListOutpostsCommandOutput["Outposts"]>[number]> = createPaginator<
  OutpostsPaginationConfiguration,
  ListOutpostsCommandInput,
  ListOutpostsCommandOutput,
  NonNullable<ListOutpostsCommandOutput["Outposts"]>[number]
>(OutpostsClient, ListOutpostsCommand, "NextToken", "NextToken", "MaxResults", "Outposts");
