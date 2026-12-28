// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListQAppsCommand, ListQAppsCommandInput, ListQAppsCommandOutput } from "../commands/ListQAppsCommand";
import { QAppsClient } from "../QAppsClient";
import type { QAppsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListQApps: (
  config: QAppsPaginationConfiguration,
  input: ListQAppsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListQAppsCommandOutput, NonNullable<ListQAppsCommandOutput["apps"]>[number]> = createPaginator<
  QAppsPaginationConfiguration,
  ListQAppsCommandInput,
  ListQAppsCommandOutput,
  NonNullable<ListQAppsCommandOutput["apps"]>[number]
>(QAppsClient, ListQAppsCommand, "nextToken", "nextToken", "limit", "apps");
