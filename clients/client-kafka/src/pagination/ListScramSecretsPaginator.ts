// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListScramSecretsCommand,
  ListScramSecretsCommandInput,
  ListScramSecretsCommandOutput,
} from "../commands/ListScramSecretsCommand";
import { KafkaClient } from "../KafkaClient";
import type { KafkaPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListScramSecrets: (
  config: KafkaPaginationConfiguration,
  input: ListScramSecretsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListScramSecretsCommandOutput, NonNullable<ListScramSecretsCommandOutput["SecretArnList"]>[number]> = createPaginator<
  KafkaPaginationConfiguration,
  ListScramSecretsCommandInput,
  ListScramSecretsCommandOutput,
  NonNullable<ListScramSecretsCommandOutput["SecretArnList"]>[number]
>(KafkaClient, ListScramSecretsCommand, "NextToken", "NextToken", "MaxResults", "SecretArnList");
