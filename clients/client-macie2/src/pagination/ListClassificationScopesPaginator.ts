// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListClassificationScopesCommand,
  ListClassificationScopesCommandInput,
  ListClassificationScopesCommandOutput,
} from "../commands/ListClassificationScopesCommand";
import { Macie2Client } from "../Macie2Client";
import type { Macie2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListClassificationScopes: (
  config: Macie2PaginationConfiguration,
  input: ListClassificationScopesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListClassificationScopesCommandOutput, NonNullable<ListClassificationScopesCommandOutput["classificationScopes"]>[number]> = createPaginator<
  Macie2PaginationConfiguration,
  ListClassificationScopesCommandInput,
  ListClassificationScopesCommandOutput,
  NonNullable<ListClassificationScopesCommandOutput["classificationScopes"]>[number]
>(Macie2Client, ListClassificationScopesCommand, "nextToken", "nextToken", "", "classificationScopes");
