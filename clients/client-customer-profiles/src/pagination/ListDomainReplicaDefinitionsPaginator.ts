// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListDomainReplicaDefinitionsCommand,
  ListDomainReplicaDefinitionsCommandInput,
  ListDomainReplicaDefinitionsCommandOutput,
} from "../commands/ListDomainReplicaDefinitionsCommand";
import { CustomerProfilesClient } from "../CustomerProfilesClient";
import type { CustomerProfilesPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDomainReplicaDefinitions: (
  config: CustomerProfilesPaginationConfiguration,
  input: ListDomainReplicaDefinitionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDomainReplicaDefinitionsCommandOutput, NonNullable<ListDomainReplicaDefinitionsCommandOutput["DomainReplicaDefinitions"]>[number]> = createPaginator<
  CustomerProfilesPaginationConfiguration,
  ListDomainReplicaDefinitionsCommandInput,
  ListDomainReplicaDefinitionsCommandOutput,
  NonNullable<ListDomainReplicaDefinitionsCommandOutput["DomainReplicaDefinitions"]>[number]
>(CustomerProfilesClient, ListDomainReplicaDefinitionsCommand, "NextToken", "NextToken", "MaxResults", "DomainReplicaDefinitions");
