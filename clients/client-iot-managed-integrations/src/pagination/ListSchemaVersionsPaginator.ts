// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListSchemaVersionsCommand,
  ListSchemaVersionsCommandInput,
  ListSchemaVersionsCommandOutput,
} from "../commands/ListSchemaVersionsCommand";
import { IoTManagedIntegrationsClient } from "../IoTManagedIntegrationsClient";
import type { IoTManagedIntegrationsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListSchemaVersions: (
  config: IoTManagedIntegrationsPaginationConfiguration,
  input: ListSchemaVersionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListSchemaVersionsCommandOutput, NonNullable<ListSchemaVersionsCommandOutput["Items"]>[number]> = createPaginator<
  IoTManagedIntegrationsPaginationConfiguration,
  ListSchemaVersionsCommandInput,
  ListSchemaVersionsCommandOutput,
  NonNullable<ListSchemaVersionsCommandOutput["Items"]>[number]
>(IoTManagedIntegrationsClient, ListSchemaVersionsCommand, "NextToken", "NextToken", "MaxResults", "Items");
