// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAttributesCommand,
  ListAttributesCommandInput,
  ListAttributesCommandOutput,
} from "../commands/ListAttributesCommand";
import { ECSClient } from "../ECSClient";
import type { ECSPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAttributes: (
  config: ECSPaginationConfiguration,
  input: ListAttributesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAttributesCommandOutput, NonNullable<ListAttributesCommandOutput["attributes"]>[number]> = createPaginator<
  ECSPaginationConfiguration,
  ListAttributesCommandInput,
  ListAttributesCommandOutput,
  NonNullable<ListAttributesCommandOutput["attributes"]>[number]
>(ECSClient, ListAttributesCommand, "nextToken", "nextToken", "maxResults", "attributes");
