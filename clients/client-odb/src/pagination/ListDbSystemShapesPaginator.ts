// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListDbSystemShapesCommand,
  ListDbSystemShapesCommandInput,
  ListDbSystemShapesCommandOutput,
} from "../commands/ListDbSystemShapesCommand";
import { OdbClient } from "../OdbClient";
import type { OdbPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDbSystemShapes: (
  config: OdbPaginationConfiguration,
  input: ListDbSystemShapesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDbSystemShapesCommandOutput, NonNullable<ListDbSystemShapesCommandOutput["dbSystemShapes"]>[number]> = createPaginator<
  OdbPaginationConfiguration,
  ListDbSystemShapesCommandInput,
  ListDbSystemShapesCommandOutput,
  NonNullable<ListDbSystemShapesCommandOutput["dbSystemShapes"]>[number]
>(OdbClient, ListDbSystemShapesCommand, "nextToken", "nextToken", "maxResults", "dbSystemShapes");
