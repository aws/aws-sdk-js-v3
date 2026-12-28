// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListDomainConfigurationsCommand,
  ListDomainConfigurationsCommandInput,
  ListDomainConfigurationsCommandOutput,
} from "../commands/ListDomainConfigurationsCommand";
import { IoTClient } from "../IoTClient";
import type { IoTPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDomainConfigurations: (
  config: IoTPaginationConfiguration,
  input: ListDomainConfigurationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDomainConfigurationsCommandOutput, NonNullable<ListDomainConfigurationsCommandOutput["domainConfigurations"]>[number]> = createPaginator<
  IoTPaginationConfiguration,
  ListDomainConfigurationsCommandInput,
  ListDomainConfigurationsCommandOutput,
  NonNullable<ListDomainConfigurationsCommandOutput["domainConfigurations"]>[number]
>(IoTClient, ListDomainConfigurationsCommand, "marker", "nextMarker", "pageSize", "domainConfigurations");
