// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListReferencesCommand,
  ListReferencesCommandInput,
  ListReferencesCommandOutput,
} from "../commands/ListReferencesCommand";
import { OmicsClient } from "../OmicsClient";
import type { OmicsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListReferences: (
  config: OmicsPaginationConfiguration,
  input: ListReferencesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListReferencesCommandOutput, NonNullable<ListReferencesCommandOutput["references"]>[number]> = createPaginator<
  OmicsPaginationConfiguration,
  ListReferencesCommandInput,
  ListReferencesCommandOutput,
  NonNullable<ListReferencesCommandOutput["references"]>[number]
>(OmicsClient, ListReferencesCommand, "nextToken", "nextToken", "maxResults", "references");
