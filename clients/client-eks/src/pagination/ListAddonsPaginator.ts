// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListAddonsCommand, ListAddonsCommandInput, ListAddonsCommandOutput } from "../commands/ListAddonsCommand";
import { EKSClient } from "../EKSClient";
import type { EKSPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAddons: (
  config: EKSPaginationConfiguration,
  input: ListAddonsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAddonsCommandOutput, NonNullable<ListAddonsCommandOutput["addons"]>[number]> = createPaginator<
  EKSPaginationConfiguration,
  ListAddonsCommandInput,
  ListAddonsCommandOutput,
  NonNullable<ListAddonsCommandOutput["addons"]>[number]
>(EKSClient, ListAddonsCommand, "nextToken", "nextToken", "maxResults", "addons");
