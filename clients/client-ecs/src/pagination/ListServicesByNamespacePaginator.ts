// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListServicesByNamespaceCommand,
  ListServicesByNamespaceCommandInput,
  ListServicesByNamespaceCommandOutput,
} from "../commands/ListServicesByNamespaceCommand";
import { ECSClient } from "../ECSClient";
import type { ECSPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListServicesByNamespace: (
  config: ECSPaginationConfiguration,
  input: ListServicesByNamespaceCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListServicesByNamespaceCommandOutput, NonNullable<ListServicesByNamespaceCommandOutput["serviceArns"]>[number]> = createPaginator<
  ECSPaginationConfiguration,
  ListServicesByNamespaceCommandInput,
  ListServicesByNamespaceCommandOutput,
  NonNullable<ListServicesByNamespaceCommandOutput["serviceArns"]>[number]
>(ECSClient, ListServicesByNamespaceCommand, "nextToken", "nextToken", "maxResults", "serviceArns");
