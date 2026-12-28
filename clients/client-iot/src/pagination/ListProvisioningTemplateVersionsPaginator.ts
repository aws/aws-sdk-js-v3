// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListProvisioningTemplateVersionsCommand,
  ListProvisioningTemplateVersionsCommandInput,
  ListProvisioningTemplateVersionsCommandOutput,
} from "../commands/ListProvisioningTemplateVersionsCommand";
import { IoTClient } from "../IoTClient";
import type { IoTPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListProvisioningTemplateVersions: (
  config: IoTPaginationConfiguration,
  input: ListProvisioningTemplateVersionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListProvisioningTemplateVersionsCommandOutput, NonNullable<ListProvisioningTemplateVersionsCommandOutput["versions"]>[number]> = createPaginator<
  IoTPaginationConfiguration,
  ListProvisioningTemplateVersionsCommandInput,
  ListProvisioningTemplateVersionsCommandOutput,
  NonNullable<ListProvisioningTemplateVersionsCommandOutput["versions"]>[number]
>(IoTClient, ListProvisioningTemplateVersionsCommand, "nextToken", "nextToken", "maxResults", "versions");
