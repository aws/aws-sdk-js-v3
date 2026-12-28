// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { AmplifyGen3Client } from "../AmplifyGen3Client";
import { ListAliasesCommand, ListAliasesCommandInput, ListAliasesCommandOutput } from "../commands/ListAliasesCommand";
import type { AmplifyGen3PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAliases: (
  config: AmplifyGen3PaginationConfiguration,
  input: ListAliasesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAliasesCommandOutput, NonNullable<ListAliasesCommandOutput["Aliases"]>[number]> = createPaginator<
  AmplifyGen3PaginationConfiguration,
  ListAliasesCommandInput,
  ListAliasesCommandOutput,
  NonNullable<ListAliasesCommandOutput["Aliases"]>[number]
>(AmplifyGen3Client, ListAliasesCommand, "NextToken", "NextToken", "MaxResults", "Aliases");
