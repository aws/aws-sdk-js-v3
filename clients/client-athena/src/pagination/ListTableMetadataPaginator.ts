// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { AthenaClient } from "../AthenaClient";
import {
  ListTableMetadataCommand,
  ListTableMetadataCommandInput,
  ListTableMetadataCommandOutput,
} from "../commands/ListTableMetadataCommand";
import type { AthenaPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListTableMetadata: (
  config: AthenaPaginationConfiguration,
  input: ListTableMetadataCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListTableMetadataCommandOutput, NonNullable<ListTableMetadataCommandOutput["TableMetadataList"]>[number]> = createPaginator<
  AthenaPaginationConfiguration,
  ListTableMetadataCommandInput,
  ListTableMetadataCommandOutput,
  NonNullable<ListTableMetadataCommandOutput["TableMetadataList"]>[number]
>(AthenaClient, ListTableMetadataCommand, "NextToken", "NextToken", "MaxResults", "TableMetadataList");
