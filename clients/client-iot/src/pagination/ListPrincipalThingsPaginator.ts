// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListPrincipalThingsCommand,
  ListPrincipalThingsCommandInput,
  ListPrincipalThingsCommandOutput,
} from "../commands/ListPrincipalThingsCommand";
import { IoTClient } from "../IoTClient";
import type { IoTPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListPrincipalThings: (
  config: IoTPaginationConfiguration,
  input: ListPrincipalThingsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListPrincipalThingsCommandOutput, NonNullable<ListPrincipalThingsCommandOutput["things"]>[number]> = createPaginator<
  IoTPaginationConfiguration,
  ListPrincipalThingsCommandInput,
  ListPrincipalThingsCommandOutput,
  NonNullable<ListPrincipalThingsCommandOutput["things"]>[number]
>(IoTClient, ListPrincipalThingsCommand, "nextToken", "nextToken", "maxResults", "things");
