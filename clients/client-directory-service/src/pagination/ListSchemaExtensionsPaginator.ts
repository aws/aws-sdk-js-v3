// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListSchemaExtensionsCommand,
  ListSchemaExtensionsCommandInput,
  ListSchemaExtensionsCommandOutput,
} from "../commands/ListSchemaExtensionsCommand";
import { DirectoryServiceClient } from "../DirectoryServiceClient";
import type { DirectoryServicePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListSchemaExtensions: (
  config: DirectoryServicePaginationConfiguration,
  input: ListSchemaExtensionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListSchemaExtensionsCommandOutput, NonNullable<ListSchemaExtensionsCommandOutput["SchemaExtensionsInfo"]>[number]> = createPaginator<
  DirectoryServicePaginationConfiguration,
  ListSchemaExtensionsCommandInput,
  ListSchemaExtensionsCommandOutput,
  NonNullable<ListSchemaExtensionsCommandOutput["SchemaExtensionsInfo"]>[number]
>(DirectoryServiceClient, ListSchemaExtensionsCommand, "NextToken", "NextToken", "Limit", "SchemaExtensionsInfo");
