// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ACMClient } from "../ACMClient";
import {
  ListAcmeExternalAccountBindingsCommand,
  ListAcmeExternalAccountBindingsCommandInput,
  ListAcmeExternalAccountBindingsCommandOutput,
} from "../commands/ListAcmeExternalAccountBindingsCommand";
import type { ACMPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAcmeExternalAccountBindings: (
  config: ACMPaginationConfiguration,
  input: ListAcmeExternalAccountBindingsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAcmeExternalAccountBindingsCommandOutput, NonNullable<ListAcmeExternalAccountBindingsCommandOutput["ExternalAccountBindings"]>[number]> = createPaginator<
  ACMPaginationConfiguration,
  ListAcmeExternalAccountBindingsCommandInput,
  ListAcmeExternalAccountBindingsCommandOutput,
  NonNullable<ListAcmeExternalAccountBindingsCommandOutput["ExternalAccountBindings"]>[number]
>(ACMClient, ListAcmeExternalAccountBindingsCommand, "NextToken", "NextToken", "MaxResults", "ExternalAccountBindings");
