// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAuthorizersCommand,
  ListAuthorizersCommandInput,
  ListAuthorizersCommandOutput,
} from "../commands/ListAuthorizersCommand";
import { IoTClient } from "../IoTClient";
import type { IoTPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAuthorizers: (
  config: IoTPaginationConfiguration,
  input: ListAuthorizersCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAuthorizersCommandOutput, NonNullable<ListAuthorizersCommandOutput["authorizers"]>[number]> = createPaginator<
  IoTPaginationConfiguration,
  ListAuthorizersCommandInput,
  ListAuthorizersCommandOutput,
  NonNullable<ListAuthorizersCommandOutput["authorizers"]>[number]
>(IoTClient, ListAuthorizersCommand, "marker", "nextMarker", "pageSize", "authorizers");
