// smithy-typescript generated code
import { type WaiterResult, createAggregatedClient } from "@smithy/core/client";
import type {
  HttpHandlerOptions as __HttpHandlerOptions,
  ItemsPaginator,
  MetricsRecorder as __MetricsRecorder,
  PaginationConfiguration,
  WaiterConfiguration,
} from "@smithy/types";

import {
  type CreateClusterCommandInput,
  type CreateClusterCommandOutput,
  CreateClusterCommand,
} from "./commands/CreateClusterCommand";
import {
  type CreateControlPanelCommandInput,
  type CreateControlPanelCommandOutput,
  CreateControlPanelCommand,
} from "./commands/CreateControlPanelCommand";
import {
  type CreateRoutingControlCommandInput,
  type CreateRoutingControlCommandOutput,
  CreateRoutingControlCommand,
} from "./commands/CreateRoutingControlCommand";
import {
  type CreateSafetyRuleCommandInput,
  type CreateSafetyRuleCommandOutput,
  CreateSafetyRuleCommand,
} from "./commands/CreateSafetyRuleCommand";
import {
  type DeleteClusterCommandInput,
  type DeleteClusterCommandOutput,
  DeleteClusterCommand,
} from "./commands/DeleteClusterCommand";
import {
  type DeleteControlPanelCommandInput,
  type DeleteControlPanelCommandOutput,
  DeleteControlPanelCommand,
} from "./commands/DeleteControlPanelCommand";
import {
  type DeleteRoutingControlCommandInput,
  type DeleteRoutingControlCommandOutput,
  DeleteRoutingControlCommand,
} from "./commands/DeleteRoutingControlCommand";
import {
  type DeleteSafetyRuleCommandInput,
  type DeleteSafetyRuleCommandOutput,
  DeleteSafetyRuleCommand,
} from "./commands/DeleteSafetyRuleCommand";
import {
  type DescribeClusterCommandInput,
  type DescribeClusterCommandOutput,
  DescribeClusterCommand,
} from "./commands/DescribeClusterCommand";
import {
  type DescribeControlPanelCommandInput,
  type DescribeControlPanelCommandOutput,
  DescribeControlPanelCommand,
} from "./commands/DescribeControlPanelCommand";
import {
  type DescribeRoutingControlCommandInput,
  type DescribeRoutingControlCommandOutput,
  DescribeRoutingControlCommand,
} from "./commands/DescribeRoutingControlCommand";
import {
  type DescribeSafetyRuleCommandInput,
  type DescribeSafetyRuleCommandOutput,
  DescribeSafetyRuleCommand,
} from "./commands/DescribeSafetyRuleCommand";
import {
  type GetResourcePolicyCommandInput,
  type GetResourcePolicyCommandOutput,
  GetResourcePolicyCommand,
} from "./commands/GetResourcePolicyCommand";
import {
  type ListAssociatedRoute53HealthChecksCommandInput,
  type ListAssociatedRoute53HealthChecksCommandOutput,
  ListAssociatedRoute53HealthChecksCommand,
} from "./commands/ListAssociatedRoute53HealthChecksCommand";
import {
  type ListClustersCommandInput,
  type ListClustersCommandOutput,
  ListClustersCommand,
} from "./commands/ListClustersCommand";
import {
  type ListControlPanelsCommandInput,
  type ListControlPanelsCommandOutput,
  ListControlPanelsCommand,
} from "./commands/ListControlPanelsCommand";
import {
  type ListRoutingControlsCommandInput,
  type ListRoutingControlsCommandOutput,
  ListRoutingControlsCommand,
} from "./commands/ListRoutingControlsCommand";
import {
  type ListSafetyRulesCommandInput,
  type ListSafetyRulesCommandOutput,
  ListSafetyRulesCommand,
} from "./commands/ListSafetyRulesCommand";
import {
  type ListTagsForResourceCommandInput,
  type ListTagsForResourceCommandOutput,
  ListTagsForResourceCommand,
} from "./commands/ListTagsForResourceCommand";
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
  type UpdateClusterCommandInput,
  type UpdateClusterCommandOutput,
  UpdateClusterCommand,
} from "./commands/UpdateClusterCommand";
import {
  type UpdateControlPanelCommandInput,
  type UpdateControlPanelCommandOutput,
  UpdateControlPanelCommand,
} from "./commands/UpdateControlPanelCommand";
import {
  type UpdateRoutingControlCommandInput,
  type UpdateRoutingControlCommandOutput,
  UpdateRoutingControlCommand,
} from "./commands/UpdateRoutingControlCommand";
import {
  type UpdateSafetyRuleCommandInput,
  type UpdateSafetyRuleCommandOutput,
  UpdateSafetyRuleCommand,
} from "./commands/UpdateSafetyRuleCommand";
import type { ResourceNotFoundException } from "./models/errors";
import type {
  Route53RecoveryControlConfigServiceException,
} from "./models/Route53RecoveryControlConfigServiceException";
import { paginateListAssociatedRoute53HealthChecks } from "./pagination/ListAssociatedRoute53HealthChecksPaginator";
import { paginateListClusters } from "./pagination/ListClustersPaginator";
import { paginateListControlPanels } from "./pagination/ListControlPanelsPaginator";
import { paginateListRoutingControls } from "./pagination/ListRoutingControlsPaginator";
import { paginateListSafetyRules } from "./pagination/ListSafetyRulesPaginator";
import { Route53RecoveryControlConfigClient } from "./Route53RecoveryControlConfigClient";
import { waitUntilClusterCreated } from "./waiters/waitForClusterCreated";
import { waitUntilClusterDeleted } from "./waiters/waitForClusterDeleted";
import { waitUntilControlPanelCreated } from "./waiters/waitForControlPanelCreated";
import { waitUntilControlPanelDeleted } from "./waiters/waitForControlPanelDeleted";
import { waitUntilRoutingControlCreated } from "./waiters/waitForRoutingControlCreated";
import { waitUntilRoutingControlDeleted } from "./waiters/waitForRoutingControlDeleted";

const commands = {
  CreateClusterCommand,
  CreateControlPanelCommand,
  CreateRoutingControlCommand,
  CreateSafetyRuleCommand,
  DeleteClusterCommand,
  DeleteControlPanelCommand,
  DeleteRoutingControlCommand,
  DeleteSafetyRuleCommand,
  DescribeClusterCommand,
  DescribeControlPanelCommand,
  DescribeRoutingControlCommand,
  DescribeSafetyRuleCommand,
  GetResourcePolicyCommand,
  ListAssociatedRoute53HealthChecksCommand,
  ListClustersCommand,
  ListControlPanelsCommand,
  ListRoutingControlsCommand,
  ListSafetyRulesCommand,
  ListTagsForResourceCommand,
  TagResourceCommand,
  UntagResourceCommand,
  UpdateClusterCommand,
  UpdateControlPanelCommand,
  UpdateRoutingControlCommand,
  UpdateSafetyRuleCommand,
};
const paginators = {
  paginateListAssociatedRoute53HealthChecks,
  paginateListClusters,
  paginateListControlPanels,
  paginateListRoutingControls,
  paginateListSafetyRules,
};
const waiters = {
  waitUntilClusterCreated,
  waitUntilClusterDeleted,
  waitUntilControlPanelCreated,
  waitUntilControlPanelDeleted,
  waitUntilRoutingControlCreated,
  waitUntilRoutingControlDeleted,
};

/**
 * @public
 */
export interface Route53RecoveryControlConfigRequestOptions extends __HttpHandlerOptions {
  metricsRecorder?: __MetricsRecorder<unknown>;
}

export interface Route53RecoveryControlConfig {
  /**
   * @see {@link CreateClusterCommand}
   */
  createCluster(
    args: CreateClusterCommandInput,
    options?: Route53RecoveryControlConfigRequestOptions
  ): Promise<CreateClusterCommandOutput>;
  createCluster(
    args: CreateClusterCommandInput,
    cb: (err: any, data?: CreateClusterCommandOutput) => void
  ): void;
  createCluster(
    args: CreateClusterCommandInput,
    options: Route53RecoveryControlConfigRequestOptions,
    cb: (err: any, data?: CreateClusterCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateControlPanelCommand}
   */
  createControlPanel(
    args: CreateControlPanelCommandInput,
    options?: Route53RecoveryControlConfigRequestOptions
  ): Promise<CreateControlPanelCommandOutput>;
  createControlPanel(
    args: CreateControlPanelCommandInput,
    cb: (err: any, data?: CreateControlPanelCommandOutput) => void
  ): void;
  createControlPanel(
    args: CreateControlPanelCommandInput,
    options: Route53RecoveryControlConfigRequestOptions,
    cb: (err: any, data?: CreateControlPanelCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateRoutingControlCommand}
   */
  createRoutingControl(
    args: CreateRoutingControlCommandInput,
    options?: Route53RecoveryControlConfigRequestOptions
  ): Promise<CreateRoutingControlCommandOutput>;
  createRoutingControl(
    args: CreateRoutingControlCommandInput,
    cb: (err: any, data?: CreateRoutingControlCommandOutput) => void
  ): void;
  createRoutingControl(
    args: CreateRoutingControlCommandInput,
    options: Route53RecoveryControlConfigRequestOptions,
    cb: (err: any, data?: CreateRoutingControlCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateSafetyRuleCommand}
   */
  createSafetyRule(): Promise<CreateSafetyRuleCommandOutput>;
  createSafetyRule(
    args: CreateSafetyRuleCommandInput,
    options?: Route53RecoveryControlConfigRequestOptions
  ): Promise<CreateSafetyRuleCommandOutput>;
  createSafetyRule(
    args: CreateSafetyRuleCommandInput,
    cb: (err: any, data?: CreateSafetyRuleCommandOutput) => void
  ): void;
  createSafetyRule(
    args: CreateSafetyRuleCommandInput,
    options: Route53RecoveryControlConfigRequestOptions,
    cb: (err: any, data?: CreateSafetyRuleCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteClusterCommand}
   */
  deleteCluster(
    args: DeleteClusterCommandInput,
    options?: Route53RecoveryControlConfigRequestOptions
  ): Promise<DeleteClusterCommandOutput>;
  deleteCluster(
    args: DeleteClusterCommandInput,
    cb: (err: any, data?: DeleteClusterCommandOutput) => void
  ): void;
  deleteCluster(
    args: DeleteClusterCommandInput,
    options: Route53RecoveryControlConfigRequestOptions,
    cb: (err: any, data?: DeleteClusterCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteControlPanelCommand}
   */
  deleteControlPanel(
    args: DeleteControlPanelCommandInput,
    options?: Route53RecoveryControlConfigRequestOptions
  ): Promise<DeleteControlPanelCommandOutput>;
  deleteControlPanel(
    args: DeleteControlPanelCommandInput,
    cb: (err: any, data?: DeleteControlPanelCommandOutput) => void
  ): void;
  deleteControlPanel(
    args: DeleteControlPanelCommandInput,
    options: Route53RecoveryControlConfigRequestOptions,
    cb: (err: any, data?: DeleteControlPanelCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteRoutingControlCommand}
   */
  deleteRoutingControl(
    args: DeleteRoutingControlCommandInput,
    options?: Route53RecoveryControlConfigRequestOptions
  ): Promise<DeleteRoutingControlCommandOutput>;
  deleteRoutingControl(
    args: DeleteRoutingControlCommandInput,
    cb: (err: any, data?: DeleteRoutingControlCommandOutput) => void
  ): void;
  deleteRoutingControl(
    args: DeleteRoutingControlCommandInput,
    options: Route53RecoveryControlConfigRequestOptions,
    cb: (err: any, data?: DeleteRoutingControlCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteSafetyRuleCommand}
   */
  deleteSafetyRule(
    args: DeleteSafetyRuleCommandInput,
    options?: Route53RecoveryControlConfigRequestOptions
  ): Promise<DeleteSafetyRuleCommandOutput>;
  deleteSafetyRule(
    args: DeleteSafetyRuleCommandInput,
    cb: (err: any, data?: DeleteSafetyRuleCommandOutput) => void
  ): void;
  deleteSafetyRule(
    args: DeleteSafetyRuleCommandInput,
    options: Route53RecoveryControlConfigRequestOptions,
    cb: (err: any, data?: DeleteSafetyRuleCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeClusterCommand}
   */
  describeCluster(
    args: DescribeClusterCommandInput,
    options?: Route53RecoveryControlConfigRequestOptions
  ): Promise<DescribeClusterCommandOutput>;
  describeCluster(
    args: DescribeClusterCommandInput,
    cb: (err: any, data?: DescribeClusterCommandOutput) => void
  ): void;
  describeCluster(
    args: DescribeClusterCommandInput,
    options: Route53RecoveryControlConfigRequestOptions,
    cb: (err: any, data?: DescribeClusterCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeControlPanelCommand}
   */
  describeControlPanel(
    args: DescribeControlPanelCommandInput,
    options?: Route53RecoveryControlConfigRequestOptions
  ): Promise<DescribeControlPanelCommandOutput>;
  describeControlPanel(
    args: DescribeControlPanelCommandInput,
    cb: (err: any, data?: DescribeControlPanelCommandOutput) => void
  ): void;
  describeControlPanel(
    args: DescribeControlPanelCommandInput,
    options: Route53RecoveryControlConfigRequestOptions,
    cb: (err: any, data?: DescribeControlPanelCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeRoutingControlCommand}
   */
  describeRoutingControl(
    args: DescribeRoutingControlCommandInput,
    options?: Route53RecoveryControlConfigRequestOptions
  ): Promise<DescribeRoutingControlCommandOutput>;
  describeRoutingControl(
    args: DescribeRoutingControlCommandInput,
    cb: (err: any, data?: DescribeRoutingControlCommandOutput) => void
  ): void;
  describeRoutingControl(
    args: DescribeRoutingControlCommandInput,
    options: Route53RecoveryControlConfigRequestOptions,
    cb: (err: any, data?: DescribeRoutingControlCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeSafetyRuleCommand}
   */
  describeSafetyRule(
    args: DescribeSafetyRuleCommandInput,
    options?: Route53RecoveryControlConfigRequestOptions
  ): Promise<DescribeSafetyRuleCommandOutput>;
  describeSafetyRule(
    args: DescribeSafetyRuleCommandInput,
    cb: (err: any, data?: DescribeSafetyRuleCommandOutput) => void
  ): void;
  describeSafetyRule(
    args: DescribeSafetyRuleCommandInput,
    options: Route53RecoveryControlConfigRequestOptions,
    cb: (err: any, data?: DescribeSafetyRuleCommandOutput) => void
  ): void;

  /**
   * @see {@link GetResourcePolicyCommand}
   */
  getResourcePolicy(
    args: GetResourcePolicyCommandInput,
    options?: Route53RecoveryControlConfigRequestOptions
  ): Promise<GetResourcePolicyCommandOutput>;
  getResourcePolicy(
    args: GetResourcePolicyCommandInput,
    cb: (err: any, data?: GetResourcePolicyCommandOutput) => void
  ): void;
  getResourcePolicy(
    args: GetResourcePolicyCommandInput,
    options: Route53RecoveryControlConfigRequestOptions,
    cb: (err: any, data?: GetResourcePolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link ListAssociatedRoute53HealthChecksCommand}
   */
  listAssociatedRoute53HealthChecks(
    args: ListAssociatedRoute53HealthChecksCommandInput,
    options?: Route53RecoveryControlConfigRequestOptions
  ): Promise<ListAssociatedRoute53HealthChecksCommandOutput>;
  listAssociatedRoute53HealthChecks(
    args: ListAssociatedRoute53HealthChecksCommandInput,
    cb: (err: any, data?: ListAssociatedRoute53HealthChecksCommandOutput) => void
  ): void;
  listAssociatedRoute53HealthChecks(
    args: ListAssociatedRoute53HealthChecksCommandInput,
    options: Route53RecoveryControlConfigRequestOptions,
    cb: (err: any, data?: ListAssociatedRoute53HealthChecksCommandOutput) => void
  ): void;

  /**
   * @see {@link ListClustersCommand}
   */
  listClusters(): Promise<ListClustersCommandOutput>;
  listClusters(
    args: ListClustersCommandInput,
    options?: Route53RecoveryControlConfigRequestOptions
  ): Promise<ListClustersCommandOutput>;
  listClusters(
    args: ListClustersCommandInput,
    cb: (err: any, data?: ListClustersCommandOutput) => void
  ): void;
  listClusters(
    args: ListClustersCommandInput,
    options: Route53RecoveryControlConfigRequestOptions,
    cb: (err: any, data?: ListClustersCommandOutput) => void
  ): void;

  /**
   * @see {@link ListControlPanelsCommand}
   */
  listControlPanels(): Promise<ListControlPanelsCommandOutput>;
  listControlPanels(
    args: ListControlPanelsCommandInput,
    options?: Route53RecoveryControlConfigRequestOptions
  ): Promise<ListControlPanelsCommandOutput>;
  listControlPanels(
    args: ListControlPanelsCommandInput,
    cb: (err: any, data?: ListControlPanelsCommandOutput) => void
  ): void;
  listControlPanels(
    args: ListControlPanelsCommandInput,
    options: Route53RecoveryControlConfigRequestOptions,
    cb: (err: any, data?: ListControlPanelsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListRoutingControlsCommand}
   */
  listRoutingControls(
    args: ListRoutingControlsCommandInput,
    options?: Route53RecoveryControlConfigRequestOptions
  ): Promise<ListRoutingControlsCommandOutput>;
  listRoutingControls(
    args: ListRoutingControlsCommandInput,
    cb: (err: any, data?: ListRoutingControlsCommandOutput) => void
  ): void;
  listRoutingControls(
    args: ListRoutingControlsCommandInput,
    options: Route53RecoveryControlConfigRequestOptions,
    cb: (err: any, data?: ListRoutingControlsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListSafetyRulesCommand}
   */
  listSafetyRules(
    args: ListSafetyRulesCommandInput,
    options?: Route53RecoveryControlConfigRequestOptions
  ): Promise<ListSafetyRulesCommandOutput>;
  listSafetyRules(
    args: ListSafetyRulesCommandInput,
    cb: (err: any, data?: ListSafetyRulesCommandOutput) => void
  ): void;
  listSafetyRules(
    args: ListSafetyRulesCommandInput,
    options: Route53RecoveryControlConfigRequestOptions,
    cb: (err: any, data?: ListSafetyRulesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListTagsForResourceCommand}
   */
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    options?: Route53RecoveryControlConfigRequestOptions
  ): Promise<ListTagsForResourceCommandOutput>;
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    cb: (err: any, data?: ListTagsForResourceCommandOutput) => void
  ): void;
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    options: Route53RecoveryControlConfigRequestOptions,
    cb: (err: any, data?: ListTagsForResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link TagResourceCommand}
   */
  tagResource(
    args: TagResourceCommandInput,
    options?: Route53RecoveryControlConfigRequestOptions
  ): Promise<TagResourceCommandOutput>;
  tagResource(
    args: TagResourceCommandInput,
    cb: (err: any, data?: TagResourceCommandOutput) => void
  ): void;
  tagResource(
    args: TagResourceCommandInput,
    options: Route53RecoveryControlConfigRequestOptions,
    cb: (err: any, data?: TagResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link UntagResourceCommand}
   */
  untagResource(
    args: UntagResourceCommandInput,
    options?: Route53RecoveryControlConfigRequestOptions
  ): Promise<UntagResourceCommandOutput>;
  untagResource(
    args: UntagResourceCommandInput,
    cb: (err: any, data?: UntagResourceCommandOutput) => void
  ): void;
  untagResource(
    args: UntagResourceCommandInput,
    options: Route53RecoveryControlConfigRequestOptions,
    cb: (err: any, data?: UntagResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateClusterCommand}
   */
  updateCluster(
    args: UpdateClusterCommandInput,
    options?: Route53RecoveryControlConfigRequestOptions
  ): Promise<UpdateClusterCommandOutput>;
  updateCluster(
    args: UpdateClusterCommandInput,
    cb: (err: any, data?: UpdateClusterCommandOutput) => void
  ): void;
  updateCluster(
    args: UpdateClusterCommandInput,
    options: Route53RecoveryControlConfigRequestOptions,
    cb: (err: any, data?: UpdateClusterCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateControlPanelCommand}
   */
  updateControlPanel(
    args: UpdateControlPanelCommandInput,
    options?: Route53RecoveryControlConfigRequestOptions
  ): Promise<UpdateControlPanelCommandOutput>;
  updateControlPanel(
    args: UpdateControlPanelCommandInput,
    cb: (err: any, data?: UpdateControlPanelCommandOutput) => void
  ): void;
  updateControlPanel(
    args: UpdateControlPanelCommandInput,
    options: Route53RecoveryControlConfigRequestOptions,
    cb: (err: any, data?: UpdateControlPanelCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateRoutingControlCommand}
   */
  updateRoutingControl(
    args: UpdateRoutingControlCommandInput,
    options?: Route53RecoveryControlConfigRequestOptions
  ): Promise<UpdateRoutingControlCommandOutput>;
  updateRoutingControl(
    args: UpdateRoutingControlCommandInput,
    cb: (err: any, data?: UpdateRoutingControlCommandOutput) => void
  ): void;
  updateRoutingControl(
    args: UpdateRoutingControlCommandInput,
    options: Route53RecoveryControlConfigRequestOptions,
    cb: (err: any, data?: UpdateRoutingControlCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateSafetyRuleCommand}
   */
  updateSafetyRule(): Promise<UpdateSafetyRuleCommandOutput>;
  updateSafetyRule(
    args: UpdateSafetyRuleCommandInput,
    options?: Route53RecoveryControlConfigRequestOptions
  ): Promise<UpdateSafetyRuleCommandOutput>;
  updateSafetyRule(
    args: UpdateSafetyRuleCommandInput,
    cb: (err: any, data?: UpdateSafetyRuleCommandOutput) => void
  ): void;
  updateSafetyRule(
    args: UpdateSafetyRuleCommandInput,
    options: Route53RecoveryControlConfigRequestOptions,
    cb: (err: any, data?: UpdateSafetyRuleCommandOutput) => void
  ): void;

  /**
   * @see {@link ListAssociatedRoute53HealthChecksCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListAssociatedRoute53HealthChecksCommandOutput}.
   */
  paginateListAssociatedRoute53HealthChecks(
    args: ListAssociatedRoute53HealthChecksCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListAssociatedRoute53HealthChecksCommandOutput, NonNullable<ListAssociatedRoute53HealthChecksCommandOutput["HealthCheckIds"]>[number]>;

  /**
   * @see {@link ListClustersCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListClustersCommandOutput}.
   */
  paginateListClusters(
    args?: ListClustersCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListClustersCommandOutput, NonNullable<ListClustersCommandOutput["Clusters"]>[number]>;

  /**
   * @see {@link ListControlPanelsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListControlPanelsCommandOutput}.
   */
  paginateListControlPanels(
    args?: ListControlPanelsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListControlPanelsCommandOutput, NonNullable<ListControlPanelsCommandOutput["ControlPanels"]>[number]>;

  /**
   * @see {@link ListRoutingControlsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListRoutingControlsCommandOutput}.
   */
  paginateListRoutingControls(
    args: ListRoutingControlsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListRoutingControlsCommandOutput, NonNullable<ListRoutingControlsCommandOutput["RoutingControls"]>[number]>;

  /**
   * @see {@link ListSafetyRulesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListSafetyRulesCommandOutput}.
   */
  paginateListSafetyRules(
    args: ListSafetyRulesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListSafetyRulesCommandOutput, NonNullable<ListSafetyRulesCommandOutput["SafetyRules"]>[number]>;

  /**
   * @see {@link DescribeClusterCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilClusterCreated(
    args: DescribeClusterCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<Route53RecoveryControlConfig>, "client">
  ): Promise<WaiterResult<DescribeClusterCommandOutput>>;

  /**
   * @see {@link DescribeClusterCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilClusterDeleted(
    args: DescribeClusterCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<Route53RecoveryControlConfig>, "client">
  ): Promise<WaiterResult<ResourceNotFoundException>>;

  /**
   * @see {@link DescribeControlPanelCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilControlPanelCreated(
    args: DescribeControlPanelCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<Route53RecoveryControlConfig>, "client">
  ): Promise<WaiterResult<DescribeControlPanelCommandOutput>>;

  /**
   * @see {@link DescribeControlPanelCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilControlPanelDeleted(
    args: DescribeControlPanelCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<Route53RecoveryControlConfig>, "client">
  ): Promise<WaiterResult<ResourceNotFoundException>>;

  /**
   * @see {@link DescribeRoutingControlCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilRoutingControlCreated(
    args: DescribeRoutingControlCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<Route53RecoveryControlConfig>, "client">
  ): Promise<WaiterResult<DescribeRoutingControlCommandOutput>>;

  /**
   * @see {@link DescribeRoutingControlCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilRoutingControlDeleted(
    args: DescribeRoutingControlCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<Route53RecoveryControlConfig>, "client">
  ): Promise<WaiterResult<ResourceNotFoundException>>;
}

/**
 * Recovery Control Configuration API Reference for Amazon Route 53 Application Recovery Controller
 *
 * @public
 */
export class Route53RecoveryControlConfig extends Route53RecoveryControlConfigClient implements Route53RecoveryControlConfig {}
createAggregatedClient(commands, Route53RecoveryControlConfig, { paginators, waiters });
