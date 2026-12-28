// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListEndpointAccessCommand,
  ListEndpointAccessCommandInput,
  ListEndpointAccessCommandOutput,
} from "../commands/ListEndpointAccessCommand";
import { RedshiftServerlessClient } from "../RedshiftServerlessClient";
import type { RedshiftServerlessPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListEndpointAccess: (
  config: RedshiftServerlessPaginationConfiguration,
  input: ListEndpointAccessCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListEndpointAccessCommandOutput, NonNullable<ListEndpointAccessCommandOutput["endpoints"]>[number]> = createPaginator<
  RedshiftServerlessPaginationConfiguration,
  ListEndpointAccessCommandInput,
  ListEndpointAccessCommandOutput,
  NonNullable<ListEndpointAccessCommandOutput["endpoints"]>[number]
>(RedshiftServerlessClient, ListEndpointAccessCommand, "nextToken", "nextToken", "maxResults", "endpoints");
