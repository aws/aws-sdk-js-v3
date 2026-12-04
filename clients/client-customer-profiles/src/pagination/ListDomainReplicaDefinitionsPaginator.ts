// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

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
) => Paginator<ListDomainReplicaDefinitionsCommandOutput> = createPaginator<
  CustomerProfilesPaginationConfiguration,
  ListDomainReplicaDefinitionsCommandInput,
  ListDomainReplicaDefinitionsCommandOutput
>(CustomerProfilesClient, ListDomainReplicaDefinitionsCommand, "NextToken", "NextToken", "MaxResults");
