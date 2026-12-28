// smithy-typescript generated code
import { type WaiterResult, createAggregatedClient } from "@smithy/core/client";
import type {
  HttpHandlerOptions as __HttpHandlerOptions,
  ItemsPaginator,
  MetricsRecorder as __MetricsRecorder,
  PaginationConfiguration,
  WaiterConfiguration,
} from "@smithy/types";

import { AmpClient } from "./AmpClient";
import {
  type CreateAlertManagerDefinitionCommandInput,
  type CreateAlertManagerDefinitionCommandOutput,
  CreateAlertManagerDefinitionCommand,
} from "./commands/CreateAlertManagerDefinitionCommand";
import {
  type CreateAnomalyDetectorCommandInput,
  type CreateAnomalyDetectorCommandOutput,
  CreateAnomalyDetectorCommand,
} from "./commands/CreateAnomalyDetectorCommand";
import {
  type CreateLoggingConfigurationCommandInput,
  type CreateLoggingConfigurationCommandOutput,
  CreateLoggingConfigurationCommand,
} from "./commands/CreateLoggingConfigurationCommand";
import {
  type CreateQueryLoggingConfigurationCommandInput,
  type CreateQueryLoggingConfigurationCommandOutput,
  CreateQueryLoggingConfigurationCommand,
} from "./commands/CreateQueryLoggingConfigurationCommand";
import {
  type CreateRuleGroupsNamespaceCommandInput,
  type CreateRuleGroupsNamespaceCommandOutput,
  CreateRuleGroupsNamespaceCommand,
} from "./commands/CreateRuleGroupsNamespaceCommand";
import {
  type CreateScraperCommandInput,
  type CreateScraperCommandOutput,
  CreateScraperCommand,
} from "./commands/CreateScraperCommand";
import {
  type CreateWorkspaceCommandInput,
  type CreateWorkspaceCommandOutput,
  CreateWorkspaceCommand,
} from "./commands/CreateWorkspaceCommand";
import {
  type DeleteAlertManagerDefinitionCommandInput,
  type DeleteAlertManagerDefinitionCommandOutput,
  DeleteAlertManagerDefinitionCommand,
} from "./commands/DeleteAlertManagerDefinitionCommand";
import {
  type DeleteAnomalyDetectorCommandInput,
  type DeleteAnomalyDetectorCommandOutput,
  DeleteAnomalyDetectorCommand,
} from "./commands/DeleteAnomalyDetectorCommand";
import {
  type DeleteLoggingConfigurationCommandInput,
  type DeleteLoggingConfigurationCommandOutput,
  DeleteLoggingConfigurationCommand,
} from "./commands/DeleteLoggingConfigurationCommand";
import {
  type DeleteQueryLoggingConfigurationCommandInput,
  type DeleteQueryLoggingConfigurationCommandOutput,
  DeleteQueryLoggingConfigurationCommand,
} from "./commands/DeleteQueryLoggingConfigurationCommand";
import {
  type DeleteResourcePolicyCommandInput,
  type DeleteResourcePolicyCommandOutput,
  DeleteResourcePolicyCommand,
} from "./commands/DeleteResourcePolicyCommand";
import {
  type DeleteRuleGroupsNamespaceCommandInput,
  type DeleteRuleGroupsNamespaceCommandOutput,
  DeleteRuleGroupsNamespaceCommand,
} from "./commands/DeleteRuleGroupsNamespaceCommand";
import {
  type DeleteScraperCommandInput,
  type DeleteScraperCommandOutput,
  DeleteScraperCommand,
} from "./commands/DeleteScraperCommand";
import {
  type DeleteScraperLoggingConfigurationCommandInput,
  type DeleteScraperLoggingConfigurationCommandOutput,
  DeleteScraperLoggingConfigurationCommand,
} from "./commands/DeleteScraperLoggingConfigurationCommand";
import {
  type DeleteWorkspaceCommandInput,
  type DeleteWorkspaceCommandOutput,
  DeleteWorkspaceCommand,
} from "./commands/DeleteWorkspaceCommand";
import {
  type DescribeAlertManagerDefinitionCommandInput,
  type DescribeAlertManagerDefinitionCommandOutput,
  DescribeAlertManagerDefinitionCommand,
} from "./commands/DescribeAlertManagerDefinitionCommand";
import {
  type DescribeAnomalyDetectorCommandInput,
  type DescribeAnomalyDetectorCommandOutput,
  DescribeAnomalyDetectorCommand,
} from "./commands/DescribeAnomalyDetectorCommand";
import {
  type DescribeLoggingConfigurationCommandInput,
  type DescribeLoggingConfigurationCommandOutput,
  DescribeLoggingConfigurationCommand,
} from "./commands/DescribeLoggingConfigurationCommand";
import {
  type DescribeQueryLoggingConfigurationCommandInput,
  type DescribeQueryLoggingConfigurationCommandOutput,
  DescribeQueryLoggingConfigurationCommand,
} from "./commands/DescribeQueryLoggingConfigurationCommand";
import {
  type DescribeResourcePolicyCommandInput,
  type DescribeResourcePolicyCommandOutput,
  DescribeResourcePolicyCommand,
} from "./commands/DescribeResourcePolicyCommand";
import {
  type DescribeRuleGroupsNamespaceCommandInput,
  type DescribeRuleGroupsNamespaceCommandOutput,
  DescribeRuleGroupsNamespaceCommand,
} from "./commands/DescribeRuleGroupsNamespaceCommand";
import {
  type DescribeScraperCommandInput,
  type DescribeScraperCommandOutput,
  DescribeScraperCommand,
} from "./commands/DescribeScraperCommand";
import {
  type DescribeScraperLoggingConfigurationCommandInput,
  type DescribeScraperLoggingConfigurationCommandOutput,
  DescribeScraperLoggingConfigurationCommand,
} from "./commands/DescribeScraperLoggingConfigurationCommand";
import {
  type DescribeWorkspaceCommandInput,
  type DescribeWorkspaceCommandOutput,
  DescribeWorkspaceCommand,
} from "./commands/DescribeWorkspaceCommand";
import {
  type DescribeWorkspaceConfigurationCommandInput,
  type DescribeWorkspaceConfigurationCommandOutput,
  DescribeWorkspaceConfigurationCommand,
} from "./commands/DescribeWorkspaceConfigurationCommand";
import {
  type GetDefaultScraperConfigurationCommandInput,
  type GetDefaultScraperConfigurationCommandOutput,
  GetDefaultScraperConfigurationCommand,
} from "./commands/GetDefaultScraperConfigurationCommand";
import {
  type ListAnomalyDetectorsCommandInput,
  type ListAnomalyDetectorsCommandOutput,
  ListAnomalyDetectorsCommand,
} from "./commands/ListAnomalyDetectorsCommand";
import {
  type ListRuleGroupsNamespacesCommandInput,
  type ListRuleGroupsNamespacesCommandOutput,
  ListRuleGroupsNamespacesCommand,
} from "./commands/ListRuleGroupsNamespacesCommand";
import {
  type ListScrapersCommandInput,
  type ListScrapersCommandOutput,
  ListScrapersCommand,
} from "./commands/ListScrapersCommand";
import {
  type ListTagsForResourceCommandInput,
  type ListTagsForResourceCommandOutput,
  ListTagsForResourceCommand,
} from "./commands/ListTagsForResourceCommand";
import {
  type ListWorkspacesCommandInput,
  type ListWorkspacesCommandOutput,
  ListWorkspacesCommand,
} from "./commands/ListWorkspacesCommand";
import {
  type PutAlertManagerDefinitionCommandInput,
  type PutAlertManagerDefinitionCommandOutput,
  PutAlertManagerDefinitionCommand,
} from "./commands/PutAlertManagerDefinitionCommand";
import {
  type PutAnomalyDetectorCommandInput,
  type PutAnomalyDetectorCommandOutput,
  PutAnomalyDetectorCommand,
} from "./commands/PutAnomalyDetectorCommand";
import {
  type PutResourcePolicyCommandInput,
  type PutResourcePolicyCommandOutput,
  PutResourcePolicyCommand,
} from "./commands/PutResourcePolicyCommand";
import {
  type PutRuleGroupsNamespaceCommandInput,
  type PutRuleGroupsNamespaceCommandOutput,
  PutRuleGroupsNamespaceCommand,
} from "./commands/PutRuleGroupsNamespaceCommand";
import {
  type TagResourceCommandInput,
  type TagResourceCommandOutput,
  TagResourceCommand,
} from "./commands/TagResourceCommand";
import {
  type UntagResourceCommandInput,
  type UntagResourceCommandOutput,
  UntagResourceCommand,
} from "./commands/UntagResourceCommand";
import {
  type UpdateLoggingConfigurationCommandInput,
  type UpdateLoggingConfigurationCommandOutput,
  UpdateLoggingConfigurationCommand,
} from "./commands/UpdateLoggingConfigurationCommand";
import {
  type UpdateQueryLoggingConfigurationCommandInput,
  type UpdateQueryLoggingConfigurationCommandOutput,
  UpdateQueryLoggingConfigurationCommand,
} from "./commands/UpdateQueryLoggingConfigurationCommand";
import {
  type UpdateScraperCommandInput,
  type UpdateScraperCommandOutput,
  UpdateScraperCommand,
} from "./commands/UpdateScraperCommand";
import {
  type UpdateScraperLoggingConfigurationCommandInput,
  type UpdateScraperLoggingConfigurationCommandOutput,
  UpdateScraperLoggingConfigurationCommand,
} from "./commands/UpdateScraperLoggingConfigurationCommand";
import {
  type UpdateWorkspaceAliasCommandInput,
  type UpdateWorkspaceAliasCommandOutput,
  UpdateWorkspaceAliasCommand,
} from "./commands/UpdateWorkspaceAliasCommand";
import {
  type UpdateWorkspaceConfigurationCommandInput,
  type UpdateWorkspaceConfigurationCommandOutput,
  UpdateWorkspaceConfigurationCommand,
} from "./commands/UpdateWorkspaceConfigurationCommand";
import type { AmpServiceException } from "./models/AmpServiceException";
import type { ResourceNotFoundException } from "./models/errors";
import { paginateListAnomalyDetectors } from "./pagination/ListAnomalyDetectorsPaginator";
import { paginateListRuleGroupsNamespaces } from "./pagination/ListRuleGroupsNamespacesPaginator";
import { paginateListScrapers } from "./pagination/ListScrapersPaginator";
import { paginateListWorkspaces } from "./pagination/ListWorkspacesPaginator";
import { waitUntilAnomalyDetectorActive } from "./waiters/waitForAnomalyDetectorActive";
import { waitUntilAnomalyDetectorDeleted } from "./waiters/waitForAnomalyDetectorDeleted";
import { waitUntilScraperActive } from "./waiters/waitForScraperActive";
import { waitUntilScraperDeleted } from "./waiters/waitForScraperDeleted";
import { waitUntilWorkspaceActive } from "./waiters/waitForWorkspaceActive";
import { waitUntilWorkspaceDeleted } from "./waiters/waitForWorkspaceDeleted";

const commands = {
  CreateAlertManagerDefinitionCommand,
  CreateAnomalyDetectorCommand,
  CreateLoggingConfigurationCommand,
  CreateQueryLoggingConfigurationCommand,
  CreateRuleGroupsNamespaceCommand,
  CreateScraperCommand,
  CreateWorkspaceCommand,
  DeleteAlertManagerDefinitionCommand,
  DeleteAnomalyDetectorCommand,
  DeleteLoggingConfigurationCommand,
  DeleteQueryLoggingConfigurationCommand,
  DeleteResourcePolicyCommand,
  DeleteRuleGroupsNamespaceCommand,
  DeleteScraperCommand,
  DeleteScraperLoggingConfigurationCommand,
  DeleteWorkspaceCommand,
  DescribeAlertManagerDefinitionCommand,
  DescribeAnomalyDetectorCommand,
  DescribeLoggingConfigurationCommand,
  DescribeQueryLoggingConfigurationCommand,
  DescribeResourcePolicyCommand,
  DescribeRuleGroupsNamespaceCommand,
  DescribeScraperCommand,
  DescribeScraperLoggingConfigurationCommand,
  DescribeWorkspaceCommand,
  DescribeWorkspaceConfigurationCommand,
  GetDefaultScraperConfigurationCommand,
  ListAnomalyDetectorsCommand,
  ListRuleGroupsNamespacesCommand,
  ListScrapersCommand,
  ListTagsForResourceCommand,
  ListWorkspacesCommand,
  PutAlertManagerDefinitionCommand,
  PutAnomalyDetectorCommand,
  PutResourcePolicyCommand,
  PutRuleGroupsNamespaceCommand,
  TagResourceCommand,
  UntagResourceCommand,
  UpdateLoggingConfigurationCommand,
  UpdateQueryLoggingConfigurationCommand,
  UpdateScraperCommand,
  UpdateScraperLoggingConfigurationCommand,
  UpdateWorkspaceAliasCommand,
  UpdateWorkspaceConfigurationCommand,
};
const paginators = {
  paginateListAnomalyDetectors,
  paginateListRuleGroupsNamespaces,
  paginateListScrapers,
  paginateListWorkspaces,
};
const waiters = {
  waitUntilAnomalyDetectorActive,
  waitUntilAnomalyDetectorDeleted,
  waitUntilScraperActive,
  waitUntilScraperDeleted,
  waitUntilWorkspaceActive,
  waitUntilWorkspaceDeleted,
};

/**
 * @public
 */
export interface AmpRequestOptions extends __HttpHandlerOptions {
  metricsRecorder?: __MetricsRecorder<unknown>;
}

export interface Amp {
  /**
   * @see {@link CreateAlertManagerDefinitionCommand}
   */
  createAlertManagerDefinition(
    args: CreateAlertManagerDefinitionCommandInput,
    options?: AmpRequestOptions
  ): Promise<CreateAlertManagerDefinitionCommandOutput>;
  createAlertManagerDefinition(
    args: CreateAlertManagerDefinitionCommandInput,
    cb: (err: any, data?: CreateAlertManagerDefinitionCommandOutput) => void
  ): void;
  createAlertManagerDefinition(
    args: CreateAlertManagerDefinitionCommandInput,
    options: AmpRequestOptions,
    cb: (err: any, data?: CreateAlertManagerDefinitionCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateAnomalyDetectorCommand}
   */
  createAnomalyDetector(
    args: CreateAnomalyDetectorCommandInput,
    options?: AmpRequestOptions
  ): Promise<CreateAnomalyDetectorCommandOutput>;
  createAnomalyDetector(
    args: CreateAnomalyDetectorCommandInput,
    cb: (err: any, data?: CreateAnomalyDetectorCommandOutput) => void
  ): void;
  createAnomalyDetector(
    args: CreateAnomalyDetectorCommandInput,
    options: AmpRequestOptions,
    cb: (err: any, data?: CreateAnomalyDetectorCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateLoggingConfigurationCommand}
   */
  createLoggingConfiguration(
    args: CreateLoggingConfigurationCommandInput,
    options?: AmpRequestOptions
  ): Promise<CreateLoggingConfigurationCommandOutput>;
  createLoggingConfiguration(
    args: CreateLoggingConfigurationCommandInput,
    cb: (err: any, data?: CreateLoggingConfigurationCommandOutput) => void
  ): void;
  createLoggingConfiguration(
    args: CreateLoggingConfigurationCommandInput,
    options: AmpRequestOptions,
    cb: (err: any, data?: CreateLoggingConfigurationCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateQueryLoggingConfigurationCommand}
   */
  createQueryLoggingConfiguration(
    args: CreateQueryLoggingConfigurationCommandInput,
    options?: AmpRequestOptions
  ): Promise<CreateQueryLoggingConfigurationCommandOutput>;
  createQueryLoggingConfiguration(
    args: CreateQueryLoggingConfigurationCommandInput,
    cb: (err: any, data?: CreateQueryLoggingConfigurationCommandOutput) => void
  ): void;
  createQueryLoggingConfiguration(
    args: CreateQueryLoggingConfigurationCommandInput,
    options: AmpRequestOptions,
    cb: (err: any, data?: CreateQueryLoggingConfigurationCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateRuleGroupsNamespaceCommand}
   */
  createRuleGroupsNamespace(
    args: CreateRuleGroupsNamespaceCommandInput,
    options?: AmpRequestOptions
  ): Promise<CreateRuleGroupsNamespaceCommandOutput>;
  createRuleGroupsNamespace(
    args: CreateRuleGroupsNamespaceCommandInput,
    cb: (err: any, data?: CreateRuleGroupsNamespaceCommandOutput) => void
  ): void;
  createRuleGroupsNamespace(
    args: CreateRuleGroupsNamespaceCommandInput,
    options: AmpRequestOptions,
    cb: (err: any, data?: CreateRuleGroupsNamespaceCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateScraperCommand}
   */
  createScraper(
    args: CreateScraperCommandInput,
    options?: AmpRequestOptions
  ): Promise<CreateScraperCommandOutput>;
  createScraper(
    args: CreateScraperCommandInput,
    cb: (err: any, data?: CreateScraperCommandOutput) => void
  ): void;
  createScraper(
    args: CreateScraperCommandInput,
    options: AmpRequestOptions,
    cb: (err: any, data?: CreateScraperCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateWorkspaceCommand}
   */
  createWorkspace(): Promise<CreateWorkspaceCommandOutput>;
  createWorkspace(
    args: CreateWorkspaceCommandInput,
    options?: AmpRequestOptions
  ): Promise<CreateWorkspaceCommandOutput>;
  createWorkspace(
    args: CreateWorkspaceCommandInput,
    cb: (err: any, data?: CreateWorkspaceCommandOutput) => void
  ): void;
  createWorkspace(
    args: CreateWorkspaceCommandInput,
    options: AmpRequestOptions,
    cb: (err: any, data?: CreateWorkspaceCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteAlertManagerDefinitionCommand}
   */
  deleteAlertManagerDefinition(
    args: DeleteAlertManagerDefinitionCommandInput,
    options?: AmpRequestOptions
  ): Promise<DeleteAlertManagerDefinitionCommandOutput>;
  deleteAlertManagerDefinition(
    args: DeleteAlertManagerDefinitionCommandInput,
    cb: (err: any, data?: DeleteAlertManagerDefinitionCommandOutput) => void
  ): void;
  deleteAlertManagerDefinition(
    args: DeleteAlertManagerDefinitionCommandInput,
    options: AmpRequestOptions,
    cb: (err: any, data?: DeleteAlertManagerDefinitionCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteAnomalyDetectorCommand}
   */
  deleteAnomalyDetector(
    args: DeleteAnomalyDetectorCommandInput,
    options?: AmpRequestOptions
  ): Promise<DeleteAnomalyDetectorCommandOutput>;
  deleteAnomalyDetector(
    args: DeleteAnomalyDetectorCommandInput,
    cb: (err: any, data?: DeleteAnomalyDetectorCommandOutput) => void
  ): void;
  deleteAnomalyDetector(
    args: DeleteAnomalyDetectorCommandInput,
    options: AmpRequestOptions,
    cb: (err: any, data?: DeleteAnomalyDetectorCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteLoggingConfigurationCommand}
   */
  deleteLoggingConfiguration(
    args: DeleteLoggingConfigurationCommandInput,
    options?: AmpRequestOptions
  ): Promise<DeleteLoggingConfigurationCommandOutput>;
  deleteLoggingConfiguration(
    args: DeleteLoggingConfigurationCommandInput,
    cb: (err: any, data?: DeleteLoggingConfigurationCommandOutput) => void
  ): void;
  deleteLoggingConfiguration(
    args: DeleteLoggingConfigurationCommandInput,
    options: AmpRequestOptions,
    cb: (err: any, data?: DeleteLoggingConfigurationCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteQueryLoggingConfigurationCommand}
   */
  deleteQueryLoggingConfiguration(
    args: DeleteQueryLoggingConfigurationCommandInput,
    options?: AmpRequestOptions
  ): Promise<DeleteQueryLoggingConfigurationCommandOutput>;
  deleteQueryLoggingConfiguration(
    args: DeleteQueryLoggingConfigurationCommandInput,
    cb: (err: any, data?: DeleteQueryLoggingConfigurationCommandOutput) => void
  ): void;
  deleteQueryLoggingConfiguration(
    args: DeleteQueryLoggingConfigurationCommandInput,
    options: AmpRequestOptions,
    cb: (err: any, data?: DeleteQueryLoggingConfigurationCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteResourcePolicyCommand}
   */
  deleteResourcePolicy(
    args: DeleteResourcePolicyCommandInput,
    options?: AmpRequestOptions
  ): Promise<DeleteResourcePolicyCommandOutput>;
  deleteResourcePolicy(
    args: DeleteResourcePolicyCommandInput,
    cb: (err: any, data?: DeleteResourcePolicyCommandOutput) => void
  ): void;
  deleteResourcePolicy(
    args: DeleteResourcePolicyCommandInput,
    options: AmpRequestOptions,
    cb: (err: any, data?: DeleteResourcePolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteRuleGroupsNamespaceCommand}
   */
  deleteRuleGroupsNamespace(
    args: DeleteRuleGroupsNamespaceCommandInput,
    options?: AmpRequestOptions
  ): Promise<DeleteRuleGroupsNamespaceCommandOutput>;
  deleteRuleGroupsNamespace(
    args: DeleteRuleGroupsNamespaceCommandInput,
    cb: (err: any, data?: DeleteRuleGroupsNamespaceCommandOutput) => void
  ): void;
  deleteRuleGroupsNamespace(
    args: DeleteRuleGroupsNamespaceCommandInput,
    options: AmpRequestOptions,
    cb: (err: any, data?: DeleteRuleGroupsNamespaceCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteScraperCommand}
   */
  deleteScraper(
    args: DeleteScraperCommandInput,
    options?: AmpRequestOptions
  ): Promise<DeleteScraperCommandOutput>;
  deleteScraper(
    args: DeleteScraperCommandInput,
    cb: (err: any, data?: DeleteScraperCommandOutput) => void
  ): void;
  deleteScraper(
    args: DeleteScraperCommandInput,
    options: AmpRequestOptions,
    cb: (err: any, data?: DeleteScraperCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteScraperLoggingConfigurationCommand}
   */
  deleteScraperLoggingConfiguration(
    args: DeleteScraperLoggingConfigurationCommandInput,
    options?: AmpRequestOptions
  ): Promise<DeleteScraperLoggingConfigurationCommandOutput>;
  deleteScraperLoggingConfiguration(
    args: DeleteScraperLoggingConfigurationCommandInput,
    cb: (err: any, data?: DeleteScraperLoggingConfigurationCommandOutput) => void
  ): void;
  deleteScraperLoggingConfiguration(
    args: DeleteScraperLoggingConfigurationCommandInput,
    options: AmpRequestOptions,
    cb: (err: any, data?: DeleteScraperLoggingConfigurationCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteWorkspaceCommand}
   */
  deleteWorkspace(
    args: DeleteWorkspaceCommandInput,
    options?: AmpRequestOptions
  ): Promise<DeleteWorkspaceCommandOutput>;
  deleteWorkspace(
    args: DeleteWorkspaceCommandInput,
    cb: (err: any, data?: DeleteWorkspaceCommandOutput) => void
  ): void;
  deleteWorkspace(
    args: DeleteWorkspaceCommandInput,
    options: AmpRequestOptions,
    cb: (err: any, data?: DeleteWorkspaceCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeAlertManagerDefinitionCommand}
   */
  describeAlertManagerDefinition(
    args: DescribeAlertManagerDefinitionCommandInput,
    options?: AmpRequestOptions
  ): Promise<DescribeAlertManagerDefinitionCommandOutput>;
  describeAlertManagerDefinition(
    args: DescribeAlertManagerDefinitionCommandInput,
    cb: (err: any, data?: DescribeAlertManagerDefinitionCommandOutput) => void
  ): void;
  describeAlertManagerDefinition(
    args: DescribeAlertManagerDefinitionCommandInput,
    options: AmpRequestOptions,
    cb: (err: any, data?: DescribeAlertManagerDefinitionCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeAnomalyDetectorCommand}
   */
  describeAnomalyDetector(
    args: DescribeAnomalyDetectorCommandInput,
    options?: AmpRequestOptions
  ): Promise<DescribeAnomalyDetectorCommandOutput>;
  describeAnomalyDetector(
    args: DescribeAnomalyDetectorCommandInput,
    cb: (err: any, data?: DescribeAnomalyDetectorCommandOutput) => void
  ): void;
  describeAnomalyDetector(
    args: DescribeAnomalyDetectorCommandInput,
    options: AmpRequestOptions,
    cb: (err: any, data?: DescribeAnomalyDetectorCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeLoggingConfigurationCommand}
   */
  describeLoggingConfiguration(
    args: DescribeLoggingConfigurationCommandInput,
    options?: AmpRequestOptions
  ): Promise<DescribeLoggingConfigurationCommandOutput>;
  describeLoggingConfiguration(
    args: DescribeLoggingConfigurationCommandInput,
    cb: (err: any, data?: DescribeLoggingConfigurationCommandOutput) => void
  ): void;
  describeLoggingConfiguration(
    args: DescribeLoggingConfigurationCommandInput,
    options: AmpRequestOptions,
    cb: (err: any, data?: DescribeLoggingConfigurationCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeQueryLoggingConfigurationCommand}
   */
  describeQueryLoggingConfiguration(
    args: DescribeQueryLoggingConfigurationCommandInput,
    options?: AmpRequestOptions
  ): Promise<DescribeQueryLoggingConfigurationCommandOutput>;
  describeQueryLoggingConfiguration(
    args: DescribeQueryLoggingConfigurationCommandInput,
    cb: (err: any, data?: DescribeQueryLoggingConfigurationCommandOutput) => void
  ): void;
  describeQueryLoggingConfiguration(
    args: DescribeQueryLoggingConfigurationCommandInput,
    options: AmpRequestOptions,
    cb: (err: any, data?: DescribeQueryLoggingConfigurationCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeResourcePolicyCommand}
   */
  describeResourcePolicy(
    args: DescribeResourcePolicyCommandInput,
    options?: AmpRequestOptions
  ): Promise<DescribeResourcePolicyCommandOutput>;
  describeResourcePolicy(
    args: DescribeResourcePolicyCommandInput,
    cb: (err: any, data?: DescribeResourcePolicyCommandOutput) => void
  ): void;
  describeResourcePolicy(
    args: DescribeResourcePolicyCommandInput,
    options: AmpRequestOptions,
    cb: (err: any, data?: DescribeResourcePolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeRuleGroupsNamespaceCommand}
   */
  describeRuleGroupsNamespace(
    args: DescribeRuleGroupsNamespaceCommandInput,
    options?: AmpRequestOptions
  ): Promise<DescribeRuleGroupsNamespaceCommandOutput>;
  describeRuleGroupsNamespace(
    args: DescribeRuleGroupsNamespaceCommandInput,
    cb: (err: any, data?: DescribeRuleGroupsNamespaceCommandOutput) => void
  ): void;
  describeRuleGroupsNamespace(
    args: DescribeRuleGroupsNamespaceCommandInput,
    options: AmpRequestOptions,
    cb: (err: any, data?: DescribeRuleGroupsNamespaceCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeScraperCommand}
   */
  describeScraper(
    args: DescribeScraperCommandInput,
    options?: AmpRequestOptions
  ): Promise<DescribeScraperCommandOutput>;
  describeScraper(
    args: DescribeScraperCommandInput,
    cb: (err: any, data?: DescribeScraperCommandOutput) => void
  ): void;
  describeScraper(
    args: DescribeScraperCommandInput,
    options: AmpRequestOptions,
    cb: (err: any, data?: DescribeScraperCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeScraperLoggingConfigurationCommand}
   */
  describeScraperLoggingConfiguration(
    args: DescribeScraperLoggingConfigurationCommandInput,
    options?: AmpRequestOptions
  ): Promise<DescribeScraperLoggingConfigurationCommandOutput>;
  describeScraperLoggingConfiguration(
    args: DescribeScraperLoggingConfigurationCommandInput,
    cb: (err: any, data?: DescribeScraperLoggingConfigurationCommandOutput) => void
  ): void;
  describeScraperLoggingConfiguration(
    args: DescribeScraperLoggingConfigurationCommandInput,
    options: AmpRequestOptions,
    cb: (err: any, data?: DescribeScraperLoggingConfigurationCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeWorkspaceCommand}
   */
  describeWorkspace(
    args: DescribeWorkspaceCommandInput,
    options?: AmpRequestOptions
  ): Promise<DescribeWorkspaceCommandOutput>;
  describeWorkspace(
    args: DescribeWorkspaceCommandInput,
    cb: (err: any, data?: DescribeWorkspaceCommandOutput) => void
  ): void;
  describeWorkspace(
    args: DescribeWorkspaceCommandInput,
    options: AmpRequestOptions,
    cb: (err: any, data?: DescribeWorkspaceCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeWorkspaceConfigurationCommand}
   */
  describeWorkspaceConfiguration(
    args: DescribeWorkspaceConfigurationCommandInput,
    options?: AmpRequestOptions
  ): Promise<DescribeWorkspaceConfigurationCommandOutput>;
  describeWorkspaceConfiguration(
    args: DescribeWorkspaceConfigurationCommandInput,
    cb: (err: any, data?: DescribeWorkspaceConfigurationCommandOutput) => void
  ): void;
  describeWorkspaceConfiguration(
    args: DescribeWorkspaceConfigurationCommandInput,
    options: AmpRequestOptions,
    cb: (err: any, data?: DescribeWorkspaceConfigurationCommandOutput) => void
  ): void;

  /**
   * @see {@link GetDefaultScraperConfigurationCommand}
   */
  getDefaultScraperConfiguration(): Promise<GetDefaultScraperConfigurationCommandOutput>;
  getDefaultScraperConfiguration(
    args: GetDefaultScraperConfigurationCommandInput,
    options?: AmpRequestOptions
  ): Promise<GetDefaultScraperConfigurationCommandOutput>;
  getDefaultScraperConfiguration(
    args: GetDefaultScraperConfigurationCommandInput,
    cb: (err: any, data?: GetDefaultScraperConfigurationCommandOutput) => void
  ): void;
  getDefaultScraperConfiguration(
    args: GetDefaultScraperConfigurationCommandInput,
    options: AmpRequestOptions,
    cb: (err: any, data?: GetDefaultScraperConfigurationCommandOutput) => void
  ): void;

  /**
   * @see {@link ListAnomalyDetectorsCommand}
   */
  listAnomalyDetectors(
    args: ListAnomalyDetectorsCommandInput,
    options?: AmpRequestOptions
  ): Promise<ListAnomalyDetectorsCommandOutput>;
  listAnomalyDetectors(
    args: ListAnomalyDetectorsCommandInput,
    cb: (err: any, data?: ListAnomalyDetectorsCommandOutput) => void
  ): void;
  listAnomalyDetectors(
    args: ListAnomalyDetectorsCommandInput,
    options: AmpRequestOptions,
    cb: (err: any, data?: ListAnomalyDetectorsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListRuleGroupsNamespacesCommand}
   */
  listRuleGroupsNamespaces(
    args: ListRuleGroupsNamespacesCommandInput,
    options?: AmpRequestOptions
  ): Promise<ListRuleGroupsNamespacesCommandOutput>;
  listRuleGroupsNamespaces(
    args: ListRuleGroupsNamespacesCommandInput,
    cb: (err: any, data?: ListRuleGroupsNamespacesCommandOutput) => void
  ): void;
  listRuleGroupsNamespaces(
    args: ListRuleGroupsNamespacesCommandInput,
    options: AmpRequestOptions,
    cb: (err: any, data?: ListRuleGroupsNamespacesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListScrapersCommand}
   */
  listScrapers(): Promise<ListScrapersCommandOutput>;
  listScrapers(
    args: ListScrapersCommandInput,
    options?: AmpRequestOptions
  ): Promise<ListScrapersCommandOutput>;
  listScrapers(
    args: ListScrapersCommandInput,
    cb: (err: any, data?: ListScrapersCommandOutput) => void
  ): void;
  listScrapers(
    args: ListScrapersCommandInput,
    options: AmpRequestOptions,
    cb: (err: any, data?: ListScrapersCommandOutput) => void
  ): void;

  /**
   * @see {@link ListTagsForResourceCommand}
   */
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    options?: AmpRequestOptions
  ): Promise<ListTagsForResourceCommandOutput>;
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    cb: (err: any, data?: ListTagsForResourceCommandOutput) => void
  ): void;
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    options: AmpRequestOptions,
    cb: (err: any, data?: ListTagsForResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link ListWorkspacesCommand}
   */
  listWorkspaces(): Promise<ListWorkspacesCommandOutput>;
  listWorkspaces(
    args: ListWorkspacesCommandInput,
    options?: AmpRequestOptions
  ): Promise<ListWorkspacesCommandOutput>;
  listWorkspaces(
    args: ListWorkspacesCommandInput,
    cb: (err: any, data?: ListWorkspacesCommandOutput) => void
  ): void;
  listWorkspaces(
    args: ListWorkspacesCommandInput,
    options: AmpRequestOptions,
    cb: (err: any, data?: ListWorkspacesCommandOutput) => void
  ): void;

  /**
   * @see {@link PutAlertManagerDefinitionCommand}
   */
  putAlertManagerDefinition(
    args: PutAlertManagerDefinitionCommandInput,
    options?: AmpRequestOptions
  ): Promise<PutAlertManagerDefinitionCommandOutput>;
  putAlertManagerDefinition(
    args: PutAlertManagerDefinitionCommandInput,
    cb: (err: any, data?: PutAlertManagerDefinitionCommandOutput) => void
  ): void;
  putAlertManagerDefinition(
    args: PutAlertManagerDefinitionCommandInput,
    options: AmpRequestOptions,
    cb: (err: any, data?: PutAlertManagerDefinitionCommandOutput) => void
  ): void;

  /**
   * @see {@link PutAnomalyDetectorCommand}
   */
  putAnomalyDetector(
    args: PutAnomalyDetectorCommandInput,
    options?: AmpRequestOptions
  ): Promise<PutAnomalyDetectorCommandOutput>;
  putAnomalyDetector(
    args: PutAnomalyDetectorCommandInput,
    cb: (err: any, data?: PutAnomalyDetectorCommandOutput) => void
  ): void;
  putAnomalyDetector(
    args: PutAnomalyDetectorCommandInput,
    options: AmpRequestOptions,
    cb: (err: any, data?: PutAnomalyDetectorCommandOutput) => void
  ): void;

  /**
   * @see {@link PutResourcePolicyCommand}
   */
  putResourcePolicy(
    args: PutResourcePolicyCommandInput,
    options?: AmpRequestOptions
  ): Promise<PutResourcePolicyCommandOutput>;
  putResourcePolicy(
    args: PutResourcePolicyCommandInput,
    cb: (err: any, data?: PutResourcePolicyCommandOutput) => void
  ): void;
  putResourcePolicy(
    args: PutResourcePolicyCommandInput,
    options: AmpRequestOptions,
    cb: (err: any, data?: PutResourcePolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link PutRuleGroupsNamespaceCommand}
   */
  putRuleGroupsNamespace(
    args: PutRuleGroupsNamespaceCommandInput,
    options?: AmpRequestOptions
  ): Promise<PutRuleGroupsNamespaceCommandOutput>;
  putRuleGroupsNamespace(
    args: PutRuleGroupsNamespaceCommandInput,
    cb: (err: any, data?: PutRuleGroupsNamespaceCommandOutput) => void
  ): void;
  putRuleGroupsNamespace(
    args: PutRuleGroupsNamespaceCommandInput,
    options: AmpRequestOptions,
    cb: (err: any, data?: PutRuleGroupsNamespaceCommandOutput) => void
  ): void;

  /**
   * @see {@link TagResourceCommand}
   */
  tagResource(
    args: TagResourceCommandInput,
    options?: AmpRequestOptions
  ): Promise<TagResourceCommandOutput>;
  tagResource(
    args: TagResourceCommandInput,
    cb: (err: any, data?: TagResourceCommandOutput) => void
  ): void;
  tagResource(
    args: TagResourceCommandInput,
    options: AmpRequestOptions,
    cb: (err: any, data?: TagResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link UntagResourceCommand}
   */
  untagResource(
    args: UntagResourceCommandInput,
    options?: AmpRequestOptions
  ): Promise<UntagResourceCommandOutput>;
  untagResource(
    args: UntagResourceCommandInput,
    cb: (err: any, data?: UntagResourceCommandOutput) => void
  ): void;
  untagResource(
    args: UntagResourceCommandInput,
    options: AmpRequestOptions,
    cb: (err: any, data?: UntagResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateLoggingConfigurationCommand}
   */
  updateLoggingConfiguration(
    args: UpdateLoggingConfigurationCommandInput,
    options?: AmpRequestOptions
  ): Promise<UpdateLoggingConfigurationCommandOutput>;
  updateLoggingConfiguration(
    args: UpdateLoggingConfigurationCommandInput,
    cb: (err: any, data?: UpdateLoggingConfigurationCommandOutput) => void
  ): void;
  updateLoggingConfiguration(
    args: UpdateLoggingConfigurationCommandInput,
    options: AmpRequestOptions,
    cb: (err: any, data?: UpdateLoggingConfigurationCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateQueryLoggingConfigurationCommand}
   */
  updateQueryLoggingConfiguration(
    args: UpdateQueryLoggingConfigurationCommandInput,
    options?: AmpRequestOptions
  ): Promise<UpdateQueryLoggingConfigurationCommandOutput>;
  updateQueryLoggingConfiguration(
    args: UpdateQueryLoggingConfigurationCommandInput,
    cb: (err: any, data?: UpdateQueryLoggingConfigurationCommandOutput) => void
  ): void;
  updateQueryLoggingConfiguration(
    args: UpdateQueryLoggingConfigurationCommandInput,
    options: AmpRequestOptions,
    cb: (err: any, data?: UpdateQueryLoggingConfigurationCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateScraperCommand}
   */
  updateScraper(
    args: UpdateScraperCommandInput,
    options?: AmpRequestOptions
  ): Promise<UpdateScraperCommandOutput>;
  updateScraper(
    args: UpdateScraperCommandInput,
    cb: (err: any, data?: UpdateScraperCommandOutput) => void
  ): void;
  updateScraper(
    args: UpdateScraperCommandInput,
    options: AmpRequestOptions,
    cb: (err: any, data?: UpdateScraperCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateScraperLoggingConfigurationCommand}
   */
  updateScraperLoggingConfiguration(
    args: UpdateScraperLoggingConfigurationCommandInput,
    options?: AmpRequestOptions
  ): Promise<UpdateScraperLoggingConfigurationCommandOutput>;
  updateScraperLoggingConfiguration(
    args: UpdateScraperLoggingConfigurationCommandInput,
    cb: (err: any, data?: UpdateScraperLoggingConfigurationCommandOutput) => void
  ): void;
  updateScraperLoggingConfiguration(
    args: UpdateScraperLoggingConfigurationCommandInput,
    options: AmpRequestOptions,
    cb: (err: any, data?: UpdateScraperLoggingConfigurationCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateWorkspaceAliasCommand}
   */
  updateWorkspaceAlias(
    args: UpdateWorkspaceAliasCommandInput,
    options?: AmpRequestOptions
  ): Promise<UpdateWorkspaceAliasCommandOutput>;
  updateWorkspaceAlias(
    args: UpdateWorkspaceAliasCommandInput,
    cb: (err: any, data?: UpdateWorkspaceAliasCommandOutput) => void
  ): void;
  updateWorkspaceAlias(
    args: UpdateWorkspaceAliasCommandInput,
    options: AmpRequestOptions,
    cb: (err: any, data?: UpdateWorkspaceAliasCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateWorkspaceConfigurationCommand}
   */
  updateWorkspaceConfiguration(
    args: UpdateWorkspaceConfigurationCommandInput,
    options?: AmpRequestOptions
  ): Promise<UpdateWorkspaceConfigurationCommandOutput>;
  updateWorkspaceConfiguration(
    args: UpdateWorkspaceConfigurationCommandInput,
    cb: (err: any, data?: UpdateWorkspaceConfigurationCommandOutput) => void
  ): void;
  updateWorkspaceConfiguration(
    args: UpdateWorkspaceConfigurationCommandInput,
    options: AmpRequestOptions,
    cb: (err: any, data?: UpdateWorkspaceConfigurationCommandOutput) => void
  ): void;

  /**
   * @see {@link ListAnomalyDetectorsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListAnomalyDetectorsCommandOutput}.
   */
  paginateListAnomalyDetectors(
    args: ListAnomalyDetectorsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListAnomalyDetectorsCommandOutput, NonNullable<ListAnomalyDetectorsCommandOutput["anomalyDetectors"]>[number]>;

  /**
   * @see {@link ListRuleGroupsNamespacesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListRuleGroupsNamespacesCommandOutput}.
   */
  paginateListRuleGroupsNamespaces(
    args: ListRuleGroupsNamespacesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListRuleGroupsNamespacesCommandOutput, NonNullable<ListRuleGroupsNamespacesCommandOutput["ruleGroupsNamespaces"]>[number]>;

  /**
   * @see {@link ListScrapersCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListScrapersCommandOutput}.
   */
  paginateListScrapers(
    args?: ListScrapersCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListScrapersCommandOutput, NonNullable<ListScrapersCommandOutput["scrapers"]>[number]>;

  /**
   * @see {@link ListWorkspacesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListWorkspacesCommandOutput}.
   */
  paginateListWorkspaces(
    args?: ListWorkspacesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListWorkspacesCommandOutput, NonNullable<ListWorkspacesCommandOutput["workspaces"]>[number]>;

  /**
   * @see {@link DescribeAnomalyDetectorCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilAnomalyDetectorActive(
    args: DescribeAnomalyDetectorCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<Amp>, "client">
  ): Promise<WaiterResult<DescribeAnomalyDetectorCommandOutput>>;

  /**
   * @see {@link DescribeAnomalyDetectorCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilAnomalyDetectorDeleted(
    args: DescribeAnomalyDetectorCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<Amp>, "client">
  ): Promise<WaiterResult<ResourceNotFoundException>>;

  /**
   * @see {@link DescribeScraperCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilScraperActive(
    args: DescribeScraperCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<Amp>, "client">
  ): Promise<WaiterResult<DescribeScraperCommandOutput>>;

  /**
   * @see {@link DescribeScraperCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilScraperDeleted(
    args: DescribeScraperCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<Amp>, "client">
  ): Promise<WaiterResult<ResourceNotFoundException>>;

  /**
   * @see {@link DescribeWorkspaceCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilWorkspaceActive(
    args: DescribeWorkspaceCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<Amp>, "client">
  ): Promise<WaiterResult<DescribeWorkspaceCommandOutput>>;

  /**
   * @see {@link DescribeWorkspaceCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilWorkspaceDeleted(
    args: DescribeWorkspaceCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<Amp>, "client">
  ): Promise<WaiterResult<ResourceNotFoundException>>;
}

/**
 * Amazon Managed Service for Prometheus is a serverless, Prometheus-compatible monitoring service for container metrics that makes it
 * easier to securely monitor container environments at scale. With Amazon Managed Service for Prometheus, you can use the same
 * open-source Prometheus data model and query language that you use today to monitor the performance of your containerized workloads, and
 * also enjoy improved scalability, availability, and security without having to manage the underlying infrastructure.
 *
 * For more information about Amazon Managed Service for Prometheus, see the [Amazon Managed Service for
 * Prometheus](https://docs.aws.amazon.com/prometheus/latest/userguide/what-is-Amazon-Managed-Service-Prometheus.html) User Guide.
 *
 * Amazon Managed Service for Prometheus includes two APIs.
 *
 * - Use the Amazon Web Services API described in this guide to manage Amazon Managed Service for Prometheus resources, such as
 *   workspaces, rule groups, and alert managers.
 * - Use the [Prometheus-compatible
 *   API](https://docs.aws.amazon.com/prometheus/latest/userguide/AMP-APIReference.html#AMP-APIReference-Prometheus-Compatible-Apis) to
 *   work within your Prometheus workspace.
 *
 * @public
 */
export class Amp extends AmpClient implements Amp {}
createAggregatedClient(commands, Amp, { paginators, waiters });
