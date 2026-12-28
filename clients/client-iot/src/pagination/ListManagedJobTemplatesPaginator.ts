// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListManagedJobTemplatesCommand,
  ListManagedJobTemplatesCommandInput,
  ListManagedJobTemplatesCommandOutput,
} from "../commands/ListManagedJobTemplatesCommand";
import { IoTClient } from "../IoTClient";
import type { IoTPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListManagedJobTemplates: (
  config: IoTPaginationConfiguration,
  input: ListManagedJobTemplatesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListManagedJobTemplatesCommandOutput, NonNullable<ListManagedJobTemplatesCommandOutput["managedJobTemplates"]>[number]> = createPaginator<
  IoTPaginationConfiguration,
  ListManagedJobTemplatesCommandInput,
  ListManagedJobTemplatesCommandOutput,
  NonNullable<ListManagedJobTemplatesCommandOutput["managedJobTemplates"]>[number]
>(IoTClient, ListManagedJobTemplatesCommand, "nextToken", "nextToken", "maxResults", "managedJobTemplates");
