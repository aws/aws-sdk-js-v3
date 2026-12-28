// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListLFTagExpressionsCommand,
  ListLFTagExpressionsCommandInput,
  ListLFTagExpressionsCommandOutput,
} from "../commands/ListLFTagExpressionsCommand";
import { LakeFormationClient } from "../LakeFormationClient";
import type { LakeFormationPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListLFTagExpressions: (
  config: LakeFormationPaginationConfiguration,
  input: ListLFTagExpressionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListLFTagExpressionsCommandOutput, NonNullable<ListLFTagExpressionsCommandOutput["LFTagExpressions"]>[number]> = createPaginator<
  LakeFormationPaginationConfiguration,
  ListLFTagExpressionsCommandInput,
  ListLFTagExpressionsCommandOutput,
  NonNullable<ListLFTagExpressionsCommandOutput["LFTagExpressions"]>[number]
>(LakeFormationClient, ListLFTagExpressionsCommand, "NextToken", "NextToken", "MaxResults", "LFTagExpressions");
