// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListProvisioningTemplatesCommand,
  ListProvisioningTemplatesCommandInput,
  ListProvisioningTemplatesCommandOutput,
} from "../commands/ListProvisioningTemplatesCommand";
import { IoTClient } from "../IoTClient";
import type { IoTPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListProvisioningTemplates: (
  config: IoTPaginationConfiguration,
  input: ListProvisioningTemplatesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListProvisioningTemplatesCommandOutput, NonNullable<ListProvisioningTemplatesCommandOutput["templates"]>[number]> = createPaginator<
  IoTPaginationConfiguration,
  ListProvisioningTemplatesCommandInput,
  ListProvisioningTemplatesCommandOutput,
  NonNullable<ListProvisioningTemplatesCommandOutput["templates"]>[number]
>(IoTClient, ListProvisioningTemplatesCommand, "nextToken", "nextToken", "maxResults", "templates");
