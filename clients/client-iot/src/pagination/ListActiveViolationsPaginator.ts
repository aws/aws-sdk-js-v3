// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListActiveViolationsCommand,
  ListActiveViolationsCommandInput,
  ListActiveViolationsCommandOutput,
} from "../commands/ListActiveViolationsCommand";
import { IoTClient } from "../IoTClient";
import type { IoTPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListActiveViolations: (
  config: IoTPaginationConfiguration,
  input: ListActiveViolationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListActiveViolationsCommandOutput, NonNullable<ListActiveViolationsCommandOutput["activeViolations"]>[number]> = createPaginator<
  IoTPaginationConfiguration,
  ListActiveViolationsCommandInput,
  ListActiveViolationsCommandOutput,
  NonNullable<ListActiveViolationsCommandOutput["activeViolations"]>[number]
>(IoTClient, ListActiveViolationsCommand, "nextToken", "nextToken", "maxResults", "activeViolations");
