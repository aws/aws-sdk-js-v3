// smithy-typescript generated code
import { createAggregatedClient } from "@smithy/core/client";
import type { HttpHandlerOptions as __HttpHandlerOptions, MetricsRecorder as __MetricsRecorder } from "@smithy/types";

import {
  type AssociateWebACLCommandInput,
  type AssociateWebACLCommandOutput,
  AssociateWebACLCommand,
} from "./commands/AssociateWebACLCommand";
import {
  type CheckCapacityCommandInput,
  type CheckCapacityCommandOutput,
  CheckCapacityCommand,
} from "./commands/CheckCapacityCommand";
import {
  type CreateAPIKeyCommandInput,
  type CreateAPIKeyCommandOutput,
  CreateAPIKeyCommand,
} from "./commands/CreateAPIKeyCommand";
import {
  type CreateIPSetCommandInput,
  type CreateIPSetCommandOutput,
  CreateIPSetCommand,
} from "./commands/CreateIPSetCommand";
import {
  type CreateRegexPatternSetCommandInput,
  type CreateRegexPatternSetCommandOutput,
  CreateRegexPatternSetCommand,
} from "./commands/CreateRegexPatternSetCommand";
import {
  type CreateRuleGroupCommandInput,
  type CreateRuleGroupCommandOutput,
  CreateRuleGroupCommand,
} from "./commands/CreateRuleGroupCommand";
import {
  type CreateWebACLCommandInput,
  type CreateWebACLCommandOutput,
  CreateWebACLCommand,
} from "./commands/CreateWebACLCommand";
import {
  type DeleteAPIKeyCommandInput,
  type DeleteAPIKeyCommandOutput,
  DeleteAPIKeyCommand,
} from "./commands/DeleteAPIKeyCommand";
import {
  type DeleteFirewallManagerRuleGroupsCommandInput,
  type DeleteFirewallManagerRuleGroupsCommandOutput,
  DeleteFirewallManagerRuleGroupsCommand,
} from "./commands/DeleteFirewallManagerRuleGroupsCommand";
import {
  type DeleteIPSetCommandInput,
  type DeleteIPSetCommandOutput,
  DeleteIPSetCommand,
} from "./commands/DeleteIPSetCommand";
import {
  type DeleteLoggingConfigurationCommandInput,
  type DeleteLoggingConfigurationCommandOutput,
  DeleteLoggingConfigurationCommand,
} from "./commands/DeleteLoggingConfigurationCommand";
import {
  type DeletePermissionPolicyCommandInput,
  type DeletePermissionPolicyCommandOutput,
  DeletePermissionPolicyCommand,
} from "./commands/DeletePermissionPolicyCommand";
import {
  type DeleteRegexPatternSetCommandInput,
  type DeleteRegexPatternSetCommandOutput,
  DeleteRegexPatternSetCommand,
} from "./commands/DeleteRegexPatternSetCommand";
import {
  type DeleteRuleGroupCommandInput,
  type DeleteRuleGroupCommandOutput,
  DeleteRuleGroupCommand,
} from "./commands/DeleteRuleGroupCommand";
import {
  type DeleteWebACLCommandInput,
  type DeleteWebACLCommandOutput,
  DeleteWebACLCommand,
} from "./commands/DeleteWebACLCommand";
import {
  type DescribeAllManagedProductsCommandInput,
  type DescribeAllManagedProductsCommandOutput,
  DescribeAllManagedProductsCommand,
} from "./commands/DescribeAllManagedProductsCommand";
import {
  type DescribeManagedProductsByVendorCommandInput,
  type DescribeManagedProductsByVendorCommandOutput,
  DescribeManagedProductsByVendorCommand,
} from "./commands/DescribeManagedProductsByVendorCommand";
import {
  type DescribeManagedRuleGroupCommandInput,
  type DescribeManagedRuleGroupCommandOutput,
  DescribeManagedRuleGroupCommand,
} from "./commands/DescribeManagedRuleGroupCommand";
import {
  type DisassociateWebACLCommandInput,
  type DisassociateWebACLCommandOutput,
  DisassociateWebACLCommand,
} from "./commands/DisassociateWebACLCommand";
import {
  type GenerateMobileSdkReleaseUrlCommandInput,
  type GenerateMobileSdkReleaseUrlCommandOutput,
  GenerateMobileSdkReleaseUrlCommand,
} from "./commands/GenerateMobileSdkReleaseUrlCommand";
import {
  type GetDecryptedAPIKeyCommandInput,
  type GetDecryptedAPIKeyCommandOutput,
  GetDecryptedAPIKeyCommand,
} from "./commands/GetDecryptedAPIKeyCommand";
import {
  type GetEventActorCommandInput,
  type GetEventActorCommandOutput,
  GetEventActorCommand,
} from "./commands/GetEventActorCommand";
import { type GetEventCommandInput, type GetEventCommandOutput, GetEventCommand } from "./commands/GetEventCommand";
import { type GetIPSetCommandInput, type GetIPSetCommandOutput, GetIPSetCommand } from "./commands/GetIPSetCommand";
import {
  type GetLoggingConfigurationCommandInput,
  type GetLoggingConfigurationCommandOutput,
  GetLoggingConfigurationCommand,
} from "./commands/GetLoggingConfigurationCommand";
import {
  type GetManagedRuleSetCommandInput,
  type GetManagedRuleSetCommandOutput,
  GetManagedRuleSetCommand,
} from "./commands/GetManagedRuleSetCommand";
import {
  type GetMobileSdkReleaseCommandInput,
  type GetMobileSdkReleaseCommandOutput,
  GetMobileSdkReleaseCommand,
} from "./commands/GetMobileSdkReleaseCommand";
import {
  type GetPermissionPolicyCommandInput,
  type GetPermissionPolicyCommandOutput,
  GetPermissionPolicyCommand,
} from "./commands/GetPermissionPolicyCommand";
import {
  type GetRateBasedStatementManagedKeysCommandInput,
  type GetRateBasedStatementManagedKeysCommandOutput,
  GetRateBasedStatementManagedKeysCommand,
} from "./commands/GetRateBasedStatementManagedKeysCommand";
import {
  type GetRegexPatternSetCommandInput,
  type GetRegexPatternSetCommandOutput,
  GetRegexPatternSetCommand,
} from "./commands/GetRegexPatternSetCommand";
import {
  type GetRevenueStatisticsCommandInput,
  type GetRevenueStatisticsCommandOutput,
  GetRevenueStatisticsCommand,
} from "./commands/GetRevenueStatisticsCommand";
import {
  type GetRevenueStatisticsSummaryCommandInput,
  type GetRevenueStatisticsSummaryCommandOutput,
  GetRevenueStatisticsSummaryCommand,
} from "./commands/GetRevenueStatisticsSummaryCommand";
import {
  type GetRevenueStatisticsTimeSeriesCommandInput,
  type GetRevenueStatisticsTimeSeriesCommandOutput,
  GetRevenueStatisticsTimeSeriesCommand,
} from "./commands/GetRevenueStatisticsTimeSeriesCommand";
import {
  type GetRuleGroupCommandInput,
  type GetRuleGroupCommandOutput,
  GetRuleGroupCommand,
} from "./commands/GetRuleGroupCommand";
import {
  type GetSampledRequestsCommandInput,
  type GetSampledRequestsCommandOutput,
  GetSampledRequestsCommand,
} from "./commands/GetSampledRequestsCommand";
import {
  type GetTopPathStatisticsByTrafficCommandInput,
  type GetTopPathStatisticsByTrafficCommandOutput,
  GetTopPathStatisticsByTrafficCommand,
} from "./commands/GetTopPathStatisticsByTrafficCommand";
import { type GetWebACLCommandInput, type GetWebACLCommandOutput, GetWebACLCommand } from "./commands/GetWebACLCommand";
import {
  type GetWebACLForResourceCommandInput,
  type GetWebACLForResourceCommandOutput,
  GetWebACLForResourceCommand,
} from "./commands/GetWebACLForResourceCommand";
import {
  type ListAPIKeysCommandInput,
  type ListAPIKeysCommandOutput,
  ListAPIKeysCommand,
} from "./commands/ListAPIKeysCommand";
import {
  type ListAvailableManagedRuleGroupsCommandInput,
  type ListAvailableManagedRuleGroupsCommandOutput,
  ListAvailableManagedRuleGroupsCommand,
} from "./commands/ListAvailableManagedRuleGroupsCommand";
import {
  type ListAvailableManagedRuleGroupVersionsCommandInput,
  type ListAvailableManagedRuleGroupVersionsCommandOutput,
  ListAvailableManagedRuleGroupVersionsCommand,
} from "./commands/ListAvailableManagedRuleGroupVersionsCommand";
import {
  type ListEventActorsCommandInput,
  type ListEventActorsCommandOutput,
  ListEventActorsCommand,
} from "./commands/ListEventActorsCommand";
import {
  type ListEventsByWebACLCommandInput,
  type ListEventsByWebACLCommandOutput,
  ListEventsByWebACLCommand,
} from "./commands/ListEventsByWebACLCommand";
import {
  type ListEventsCommandInput,
  type ListEventsCommandOutput,
  ListEventsCommand,
} from "./commands/ListEventsCommand";
import {
  type ListIPSetsCommandInput,
  type ListIPSetsCommandOutput,
  ListIPSetsCommand,
} from "./commands/ListIPSetsCommand";
import {
  type ListLoggingConfigurationsCommandInput,
  type ListLoggingConfigurationsCommandOutput,
  ListLoggingConfigurationsCommand,
} from "./commands/ListLoggingConfigurationsCommand";
import {
  type ListManagedRuleSetsCommandInput,
  type ListManagedRuleSetsCommandOutput,
  ListManagedRuleSetsCommand,
} from "./commands/ListManagedRuleSetsCommand";
import {
  type ListMobileSdkReleasesCommandInput,
  type ListMobileSdkReleasesCommandOutput,
  ListMobileSdkReleasesCommand,
} from "./commands/ListMobileSdkReleasesCommand";
import {
  type ListRegexPatternSetsCommandInput,
  type ListRegexPatternSetsCommandOutput,
  ListRegexPatternSetsCommand,
} from "./commands/ListRegexPatternSetsCommand";
import {
  type ListResourcesForWebACLCommandInput,
  type ListResourcesForWebACLCommandOutput,
  ListResourcesForWebACLCommand,
} from "./commands/ListResourcesForWebACLCommand";
import {
  type ListRuleGroupsCommandInput,
  type ListRuleGroupsCommandOutput,
  ListRuleGroupsCommand,
} from "./commands/ListRuleGroupsCommand";
import {
  type ListSettlementRecordsCommandInput,
  type ListSettlementRecordsCommandOutput,
  ListSettlementRecordsCommand,
} from "./commands/ListSettlementRecordsCommand";
import {
  type ListTagsForResourceCommandInput,
  type ListTagsForResourceCommandOutput,
  ListTagsForResourceCommand,
} from "./commands/ListTagsForResourceCommand";
import {
  type ListWebACLsCommandInput,
  type ListWebACLsCommandOutput,
  ListWebACLsCommand,
} from "./commands/ListWebACLsCommand";
import {
  type PutLoggingConfigurationCommandInput,
  type PutLoggingConfigurationCommandOutput,
  PutLoggingConfigurationCommand,
} from "./commands/PutLoggingConfigurationCommand";
import {
  type PutManagedRuleSetVersionsCommandInput,
  type PutManagedRuleSetVersionsCommandOutput,
  PutManagedRuleSetVersionsCommand,
} from "./commands/PutManagedRuleSetVersionsCommand";
import {
  type PutPermissionPolicyCommandInput,
  type PutPermissionPolicyCommandOutput,
  PutPermissionPolicyCommand,
} from "./commands/PutPermissionPolicyCommand";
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
  type UpdateIPSetCommandInput,
  type UpdateIPSetCommandOutput,
  UpdateIPSetCommand,
} from "./commands/UpdateIPSetCommand";
import {
  type UpdateManagedRuleSetVersionExpiryDateCommandInput,
  type UpdateManagedRuleSetVersionExpiryDateCommandOutput,
  UpdateManagedRuleSetVersionExpiryDateCommand,
} from "./commands/UpdateManagedRuleSetVersionExpiryDateCommand";
import {
  type UpdateRegexPatternSetCommandInput,
  type UpdateRegexPatternSetCommandOutput,
  UpdateRegexPatternSetCommand,
} from "./commands/UpdateRegexPatternSetCommand";
import {
  type UpdateRuleGroupCommandInput,
  type UpdateRuleGroupCommandOutput,
  UpdateRuleGroupCommand,
} from "./commands/UpdateRuleGroupCommand";
import {
  type UpdateWebACLCommandInput,
  type UpdateWebACLCommandOutput,
  UpdateWebACLCommand,
} from "./commands/UpdateWebACLCommand";
import { WAFV2Client } from "./WAFV2Client";

const commands = {
  AssociateWebACLCommand,
  CheckCapacityCommand,
  CreateAPIKeyCommand,
  CreateIPSetCommand,
  CreateRegexPatternSetCommand,
  CreateRuleGroupCommand,
  CreateWebACLCommand,
  DeleteAPIKeyCommand,
  DeleteFirewallManagerRuleGroupsCommand,
  DeleteIPSetCommand,
  DeleteLoggingConfigurationCommand,
  DeletePermissionPolicyCommand,
  DeleteRegexPatternSetCommand,
  DeleteRuleGroupCommand,
  DeleteWebACLCommand,
  DescribeAllManagedProductsCommand,
  DescribeManagedProductsByVendorCommand,
  DescribeManagedRuleGroupCommand,
  DisassociateWebACLCommand,
  GenerateMobileSdkReleaseUrlCommand,
  GetDecryptedAPIKeyCommand,
  GetEventCommand,
  GetEventActorCommand,
  GetIPSetCommand,
  GetLoggingConfigurationCommand,
  GetManagedRuleSetCommand,
  GetMobileSdkReleaseCommand,
  GetPermissionPolicyCommand,
  GetRateBasedStatementManagedKeysCommand,
  GetRegexPatternSetCommand,
  GetRevenueStatisticsCommand,
  GetRevenueStatisticsSummaryCommand,
  GetRevenueStatisticsTimeSeriesCommand,
  GetRuleGroupCommand,
  GetSampledRequestsCommand,
  GetTopPathStatisticsByTrafficCommand,
  GetWebACLCommand,
  GetWebACLForResourceCommand,
  ListAPIKeysCommand,
  ListAvailableManagedRuleGroupsCommand,
  ListAvailableManagedRuleGroupVersionsCommand,
  ListEventActorsCommand,
  ListEventsCommand,
  ListEventsByWebACLCommand,
  ListIPSetsCommand,
  ListLoggingConfigurationsCommand,
  ListManagedRuleSetsCommand,
  ListMobileSdkReleasesCommand,
  ListRegexPatternSetsCommand,
  ListResourcesForWebACLCommand,
  ListRuleGroupsCommand,
  ListSettlementRecordsCommand,
  ListTagsForResourceCommand,
  ListWebACLsCommand,
  PutLoggingConfigurationCommand,
  PutManagedRuleSetVersionsCommand,
  PutPermissionPolicyCommand,
  TagResourceCommand,
  UntagResourceCommand,
  UpdateIPSetCommand,
  UpdateManagedRuleSetVersionExpiryDateCommand,
  UpdateRegexPatternSetCommand,
  UpdateRuleGroupCommand,
  UpdateWebACLCommand,
};

/**
 * @public
 */
export interface WAFV2RequestOptions extends __HttpHandlerOptions {
  metricsRecorder?: __MetricsRecorder<unknown>;
}

export interface WAFV2 {
  /**
   * @see {@link AssociateWebACLCommand}
   */
  associateWebACL(
    args: AssociateWebACLCommandInput,
    options?: WAFV2RequestOptions
  ): Promise<AssociateWebACLCommandOutput>;
  associateWebACL(
    args: AssociateWebACLCommandInput,
    cb: (err: any, data?: AssociateWebACLCommandOutput) => void
  ): void;
  associateWebACL(
    args: AssociateWebACLCommandInput,
    options: WAFV2RequestOptions,
    cb: (err: any, data?: AssociateWebACLCommandOutput) => void
  ): void;

  /**
   * @see {@link CheckCapacityCommand}
   */
  checkCapacity(
    args: CheckCapacityCommandInput,
    options?: WAFV2RequestOptions
  ): Promise<CheckCapacityCommandOutput>;
  checkCapacity(
    args: CheckCapacityCommandInput,
    cb: (err: any, data?: CheckCapacityCommandOutput) => void
  ): void;
  checkCapacity(
    args: CheckCapacityCommandInput,
    options: WAFV2RequestOptions,
    cb: (err: any, data?: CheckCapacityCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateAPIKeyCommand}
   */
  createAPIKey(
    args: CreateAPIKeyCommandInput,
    options?: WAFV2RequestOptions
  ): Promise<CreateAPIKeyCommandOutput>;
  createAPIKey(
    args: CreateAPIKeyCommandInput,
    cb: (err: any, data?: CreateAPIKeyCommandOutput) => void
  ): void;
  createAPIKey(
    args: CreateAPIKeyCommandInput,
    options: WAFV2RequestOptions,
    cb: (err: any, data?: CreateAPIKeyCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateIPSetCommand}
   */
  createIPSet(
    args: CreateIPSetCommandInput,
    options?: WAFV2RequestOptions
  ): Promise<CreateIPSetCommandOutput>;
  createIPSet(
    args: CreateIPSetCommandInput,
    cb: (err: any, data?: CreateIPSetCommandOutput) => void
  ): void;
  createIPSet(
    args: CreateIPSetCommandInput,
    options: WAFV2RequestOptions,
    cb: (err: any, data?: CreateIPSetCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateRegexPatternSetCommand}
   */
  createRegexPatternSet(
    args: CreateRegexPatternSetCommandInput,
    options?: WAFV2RequestOptions
  ): Promise<CreateRegexPatternSetCommandOutput>;
  createRegexPatternSet(
    args: CreateRegexPatternSetCommandInput,
    cb: (err: any, data?: CreateRegexPatternSetCommandOutput) => void
  ): void;
  createRegexPatternSet(
    args: CreateRegexPatternSetCommandInput,
    options: WAFV2RequestOptions,
    cb: (err: any, data?: CreateRegexPatternSetCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateRuleGroupCommand}
   */
  createRuleGroup(
    args: CreateRuleGroupCommandInput,
    options?: WAFV2RequestOptions
  ): Promise<CreateRuleGroupCommandOutput>;
  createRuleGroup(
    args: CreateRuleGroupCommandInput,
    cb: (err: any, data?: CreateRuleGroupCommandOutput) => void
  ): void;
  createRuleGroup(
    args: CreateRuleGroupCommandInput,
    options: WAFV2RequestOptions,
    cb: (err: any, data?: CreateRuleGroupCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateWebACLCommand}
   */
  createWebACL(
    args: CreateWebACLCommandInput,
    options?: WAFV2RequestOptions
  ): Promise<CreateWebACLCommandOutput>;
  createWebACL(
    args: CreateWebACLCommandInput,
    cb: (err: any, data?: CreateWebACLCommandOutput) => void
  ): void;
  createWebACL(
    args: CreateWebACLCommandInput,
    options: WAFV2RequestOptions,
    cb: (err: any, data?: CreateWebACLCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteAPIKeyCommand}
   */
  deleteAPIKey(
    args: DeleteAPIKeyCommandInput,
    options?: WAFV2RequestOptions
  ): Promise<DeleteAPIKeyCommandOutput>;
  deleteAPIKey(
    args: DeleteAPIKeyCommandInput,
    cb: (err: any, data?: DeleteAPIKeyCommandOutput) => void
  ): void;
  deleteAPIKey(
    args: DeleteAPIKeyCommandInput,
    options: WAFV2RequestOptions,
    cb: (err: any, data?: DeleteAPIKeyCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteFirewallManagerRuleGroupsCommand}
   */
  deleteFirewallManagerRuleGroups(
    args: DeleteFirewallManagerRuleGroupsCommandInput,
    options?: WAFV2RequestOptions
  ): Promise<DeleteFirewallManagerRuleGroupsCommandOutput>;
  deleteFirewallManagerRuleGroups(
    args: DeleteFirewallManagerRuleGroupsCommandInput,
    cb: (err: any, data?: DeleteFirewallManagerRuleGroupsCommandOutput) => void
  ): void;
  deleteFirewallManagerRuleGroups(
    args: DeleteFirewallManagerRuleGroupsCommandInput,
    options: WAFV2RequestOptions,
    cb: (err: any, data?: DeleteFirewallManagerRuleGroupsCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteIPSetCommand}
   */
  deleteIPSet(
    args: DeleteIPSetCommandInput,
    options?: WAFV2RequestOptions
  ): Promise<DeleteIPSetCommandOutput>;
  deleteIPSet(
    args: DeleteIPSetCommandInput,
    cb: (err: any, data?: DeleteIPSetCommandOutput) => void
  ): void;
  deleteIPSet(
    args: DeleteIPSetCommandInput,
    options: WAFV2RequestOptions,
    cb: (err: any, data?: DeleteIPSetCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteLoggingConfigurationCommand}
   */
  deleteLoggingConfiguration(
    args: DeleteLoggingConfigurationCommandInput,
    options?: WAFV2RequestOptions
  ): Promise<DeleteLoggingConfigurationCommandOutput>;
  deleteLoggingConfiguration(
    args: DeleteLoggingConfigurationCommandInput,
    cb: (err: any, data?: DeleteLoggingConfigurationCommandOutput) => void
  ): void;
  deleteLoggingConfiguration(
    args: DeleteLoggingConfigurationCommandInput,
    options: WAFV2RequestOptions,
    cb: (err: any, data?: DeleteLoggingConfigurationCommandOutput) => void
  ): void;

  /**
   * @see {@link DeletePermissionPolicyCommand}
   */
  deletePermissionPolicy(
    args: DeletePermissionPolicyCommandInput,
    options?: WAFV2RequestOptions
  ): Promise<DeletePermissionPolicyCommandOutput>;
  deletePermissionPolicy(
    args: DeletePermissionPolicyCommandInput,
    cb: (err: any, data?: DeletePermissionPolicyCommandOutput) => void
  ): void;
  deletePermissionPolicy(
    args: DeletePermissionPolicyCommandInput,
    options: WAFV2RequestOptions,
    cb: (err: any, data?: DeletePermissionPolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteRegexPatternSetCommand}
   */
  deleteRegexPatternSet(
    args: DeleteRegexPatternSetCommandInput,
    options?: WAFV2RequestOptions
  ): Promise<DeleteRegexPatternSetCommandOutput>;
  deleteRegexPatternSet(
    args: DeleteRegexPatternSetCommandInput,
    cb: (err: any, data?: DeleteRegexPatternSetCommandOutput) => void
  ): void;
  deleteRegexPatternSet(
    args: DeleteRegexPatternSetCommandInput,
    options: WAFV2RequestOptions,
    cb: (err: any, data?: DeleteRegexPatternSetCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteRuleGroupCommand}
   */
  deleteRuleGroup(
    args: DeleteRuleGroupCommandInput,
    options?: WAFV2RequestOptions
  ): Promise<DeleteRuleGroupCommandOutput>;
  deleteRuleGroup(
    args: DeleteRuleGroupCommandInput,
    cb: (err: any, data?: DeleteRuleGroupCommandOutput) => void
  ): void;
  deleteRuleGroup(
    args: DeleteRuleGroupCommandInput,
    options: WAFV2RequestOptions,
    cb: (err: any, data?: DeleteRuleGroupCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteWebACLCommand}
   */
  deleteWebACL(
    args: DeleteWebACLCommandInput,
    options?: WAFV2RequestOptions
  ): Promise<DeleteWebACLCommandOutput>;
  deleteWebACL(
    args: DeleteWebACLCommandInput,
    cb: (err: any, data?: DeleteWebACLCommandOutput) => void
  ): void;
  deleteWebACL(
    args: DeleteWebACLCommandInput,
    options: WAFV2RequestOptions,
    cb: (err: any, data?: DeleteWebACLCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeAllManagedProductsCommand}
   */
  describeAllManagedProducts(
    args: DescribeAllManagedProductsCommandInput,
    options?: WAFV2RequestOptions
  ): Promise<DescribeAllManagedProductsCommandOutput>;
  describeAllManagedProducts(
    args: DescribeAllManagedProductsCommandInput,
    cb: (err: any, data?: DescribeAllManagedProductsCommandOutput) => void
  ): void;
  describeAllManagedProducts(
    args: DescribeAllManagedProductsCommandInput,
    options: WAFV2RequestOptions,
    cb: (err: any, data?: DescribeAllManagedProductsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeManagedProductsByVendorCommand}
   */
  describeManagedProductsByVendor(
    args: DescribeManagedProductsByVendorCommandInput,
    options?: WAFV2RequestOptions
  ): Promise<DescribeManagedProductsByVendorCommandOutput>;
  describeManagedProductsByVendor(
    args: DescribeManagedProductsByVendorCommandInput,
    cb: (err: any, data?: DescribeManagedProductsByVendorCommandOutput) => void
  ): void;
  describeManagedProductsByVendor(
    args: DescribeManagedProductsByVendorCommandInput,
    options: WAFV2RequestOptions,
    cb: (err: any, data?: DescribeManagedProductsByVendorCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeManagedRuleGroupCommand}
   */
  describeManagedRuleGroup(
    args: DescribeManagedRuleGroupCommandInput,
    options?: WAFV2RequestOptions
  ): Promise<DescribeManagedRuleGroupCommandOutput>;
  describeManagedRuleGroup(
    args: DescribeManagedRuleGroupCommandInput,
    cb: (err: any, data?: DescribeManagedRuleGroupCommandOutput) => void
  ): void;
  describeManagedRuleGroup(
    args: DescribeManagedRuleGroupCommandInput,
    options: WAFV2RequestOptions,
    cb: (err: any, data?: DescribeManagedRuleGroupCommandOutput) => void
  ): void;

  /**
   * @see {@link DisassociateWebACLCommand}
   */
  disassociateWebACL(
    args: DisassociateWebACLCommandInput,
    options?: WAFV2RequestOptions
  ): Promise<DisassociateWebACLCommandOutput>;
  disassociateWebACL(
    args: DisassociateWebACLCommandInput,
    cb: (err: any, data?: DisassociateWebACLCommandOutput) => void
  ): void;
  disassociateWebACL(
    args: DisassociateWebACLCommandInput,
    options: WAFV2RequestOptions,
    cb: (err: any, data?: DisassociateWebACLCommandOutput) => void
  ): void;

  /**
   * @see {@link GenerateMobileSdkReleaseUrlCommand}
   */
  generateMobileSdkReleaseUrl(
    args: GenerateMobileSdkReleaseUrlCommandInput,
    options?: WAFV2RequestOptions
  ): Promise<GenerateMobileSdkReleaseUrlCommandOutput>;
  generateMobileSdkReleaseUrl(
    args: GenerateMobileSdkReleaseUrlCommandInput,
    cb: (err: any, data?: GenerateMobileSdkReleaseUrlCommandOutput) => void
  ): void;
  generateMobileSdkReleaseUrl(
    args: GenerateMobileSdkReleaseUrlCommandInput,
    options: WAFV2RequestOptions,
    cb: (err: any, data?: GenerateMobileSdkReleaseUrlCommandOutput) => void
  ): void;

  /**
   * @see {@link GetDecryptedAPIKeyCommand}
   */
  getDecryptedAPIKey(
    args: GetDecryptedAPIKeyCommandInput,
    options?: WAFV2RequestOptions
  ): Promise<GetDecryptedAPIKeyCommandOutput>;
  getDecryptedAPIKey(
    args: GetDecryptedAPIKeyCommandInput,
    cb: (err: any, data?: GetDecryptedAPIKeyCommandOutput) => void
  ): void;
  getDecryptedAPIKey(
    args: GetDecryptedAPIKeyCommandInput,
    options: WAFV2RequestOptions,
    cb: (err: any, data?: GetDecryptedAPIKeyCommandOutput) => void
  ): void;

  /**
   * @see {@link GetEventCommand}
   */
  getEvent(
    args: GetEventCommandInput,
    options?: WAFV2RequestOptions
  ): Promise<GetEventCommandOutput>;
  getEvent(
    args: GetEventCommandInput,
    cb: (err: any, data?: GetEventCommandOutput) => void
  ): void;
  getEvent(
    args: GetEventCommandInput,
    options: WAFV2RequestOptions,
    cb: (err: any, data?: GetEventCommandOutput) => void
  ): void;

  /**
   * @see {@link GetEventActorCommand}
   */
  getEventActor(
    args: GetEventActorCommandInput,
    options?: WAFV2RequestOptions
  ): Promise<GetEventActorCommandOutput>;
  getEventActor(
    args: GetEventActorCommandInput,
    cb: (err: any, data?: GetEventActorCommandOutput) => void
  ): void;
  getEventActor(
    args: GetEventActorCommandInput,
    options: WAFV2RequestOptions,
    cb: (err: any, data?: GetEventActorCommandOutput) => void
  ): void;

  /**
   * @see {@link GetIPSetCommand}
   */
  getIPSet(
    args: GetIPSetCommandInput,
    options?: WAFV2RequestOptions
  ): Promise<GetIPSetCommandOutput>;
  getIPSet(
    args: GetIPSetCommandInput,
    cb: (err: any, data?: GetIPSetCommandOutput) => void
  ): void;
  getIPSet(
    args: GetIPSetCommandInput,
    options: WAFV2RequestOptions,
    cb: (err: any, data?: GetIPSetCommandOutput) => void
  ): void;

  /**
   * @see {@link GetLoggingConfigurationCommand}
   */
  getLoggingConfiguration(
    args: GetLoggingConfigurationCommandInput,
    options?: WAFV2RequestOptions
  ): Promise<GetLoggingConfigurationCommandOutput>;
  getLoggingConfiguration(
    args: GetLoggingConfigurationCommandInput,
    cb: (err: any, data?: GetLoggingConfigurationCommandOutput) => void
  ): void;
  getLoggingConfiguration(
    args: GetLoggingConfigurationCommandInput,
    options: WAFV2RequestOptions,
    cb: (err: any, data?: GetLoggingConfigurationCommandOutput) => void
  ): void;

  /**
   * @see {@link GetManagedRuleSetCommand}
   */
  getManagedRuleSet(
    args: GetManagedRuleSetCommandInput,
    options?: WAFV2RequestOptions
  ): Promise<GetManagedRuleSetCommandOutput>;
  getManagedRuleSet(
    args: GetManagedRuleSetCommandInput,
    cb: (err: any, data?: GetManagedRuleSetCommandOutput) => void
  ): void;
  getManagedRuleSet(
    args: GetManagedRuleSetCommandInput,
    options: WAFV2RequestOptions,
    cb: (err: any, data?: GetManagedRuleSetCommandOutput) => void
  ): void;

  /**
   * @see {@link GetMobileSdkReleaseCommand}
   */
  getMobileSdkRelease(
    args: GetMobileSdkReleaseCommandInput,
    options?: WAFV2RequestOptions
  ): Promise<GetMobileSdkReleaseCommandOutput>;
  getMobileSdkRelease(
    args: GetMobileSdkReleaseCommandInput,
    cb: (err: any, data?: GetMobileSdkReleaseCommandOutput) => void
  ): void;
  getMobileSdkRelease(
    args: GetMobileSdkReleaseCommandInput,
    options: WAFV2RequestOptions,
    cb: (err: any, data?: GetMobileSdkReleaseCommandOutput) => void
  ): void;

  /**
   * @see {@link GetPermissionPolicyCommand}
   */
  getPermissionPolicy(
    args: GetPermissionPolicyCommandInput,
    options?: WAFV2RequestOptions
  ): Promise<GetPermissionPolicyCommandOutput>;
  getPermissionPolicy(
    args: GetPermissionPolicyCommandInput,
    cb: (err: any, data?: GetPermissionPolicyCommandOutput) => void
  ): void;
  getPermissionPolicy(
    args: GetPermissionPolicyCommandInput,
    options: WAFV2RequestOptions,
    cb: (err: any, data?: GetPermissionPolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link GetRateBasedStatementManagedKeysCommand}
   */
  getRateBasedStatementManagedKeys(
    args: GetRateBasedStatementManagedKeysCommandInput,
    options?: WAFV2RequestOptions
  ): Promise<GetRateBasedStatementManagedKeysCommandOutput>;
  getRateBasedStatementManagedKeys(
    args: GetRateBasedStatementManagedKeysCommandInput,
    cb: (err: any, data?: GetRateBasedStatementManagedKeysCommandOutput) => void
  ): void;
  getRateBasedStatementManagedKeys(
    args: GetRateBasedStatementManagedKeysCommandInput,
    options: WAFV2RequestOptions,
    cb: (err: any, data?: GetRateBasedStatementManagedKeysCommandOutput) => void
  ): void;

  /**
   * @see {@link GetRegexPatternSetCommand}
   */
  getRegexPatternSet(
    args: GetRegexPatternSetCommandInput,
    options?: WAFV2RequestOptions
  ): Promise<GetRegexPatternSetCommandOutput>;
  getRegexPatternSet(
    args: GetRegexPatternSetCommandInput,
    cb: (err: any, data?: GetRegexPatternSetCommandOutput) => void
  ): void;
  getRegexPatternSet(
    args: GetRegexPatternSetCommandInput,
    options: WAFV2RequestOptions,
    cb: (err: any, data?: GetRegexPatternSetCommandOutput) => void
  ): void;

  /**
   * @see {@link GetRevenueStatisticsCommand}
   */
  getRevenueStatistics(
    args: GetRevenueStatisticsCommandInput,
    options?: WAFV2RequestOptions
  ): Promise<GetRevenueStatisticsCommandOutput>;
  getRevenueStatistics(
    args: GetRevenueStatisticsCommandInput,
    cb: (err: any, data?: GetRevenueStatisticsCommandOutput) => void
  ): void;
  getRevenueStatistics(
    args: GetRevenueStatisticsCommandInput,
    options: WAFV2RequestOptions,
    cb: (err: any, data?: GetRevenueStatisticsCommandOutput) => void
  ): void;

  /**
   * @see {@link GetRevenueStatisticsSummaryCommand}
   */
  getRevenueStatisticsSummary(
    args: GetRevenueStatisticsSummaryCommandInput,
    options?: WAFV2RequestOptions
  ): Promise<GetRevenueStatisticsSummaryCommandOutput>;
  getRevenueStatisticsSummary(
    args: GetRevenueStatisticsSummaryCommandInput,
    cb: (err: any, data?: GetRevenueStatisticsSummaryCommandOutput) => void
  ): void;
  getRevenueStatisticsSummary(
    args: GetRevenueStatisticsSummaryCommandInput,
    options: WAFV2RequestOptions,
    cb: (err: any, data?: GetRevenueStatisticsSummaryCommandOutput) => void
  ): void;

  /**
   * @see {@link GetRevenueStatisticsTimeSeriesCommand}
   */
  getRevenueStatisticsTimeSeries(
    args: GetRevenueStatisticsTimeSeriesCommandInput,
    options?: WAFV2RequestOptions
  ): Promise<GetRevenueStatisticsTimeSeriesCommandOutput>;
  getRevenueStatisticsTimeSeries(
    args: GetRevenueStatisticsTimeSeriesCommandInput,
    cb: (err: any, data?: GetRevenueStatisticsTimeSeriesCommandOutput) => void
  ): void;
  getRevenueStatisticsTimeSeries(
    args: GetRevenueStatisticsTimeSeriesCommandInput,
    options: WAFV2RequestOptions,
    cb: (err: any, data?: GetRevenueStatisticsTimeSeriesCommandOutput) => void
  ): void;

  /**
   * @see {@link GetRuleGroupCommand}
   */
  getRuleGroup(): Promise<GetRuleGroupCommandOutput>;
  getRuleGroup(
    args: GetRuleGroupCommandInput,
    options?: WAFV2RequestOptions
  ): Promise<GetRuleGroupCommandOutput>;
  getRuleGroup(
    args: GetRuleGroupCommandInput,
    cb: (err: any, data?: GetRuleGroupCommandOutput) => void
  ): void;
  getRuleGroup(
    args: GetRuleGroupCommandInput,
    options: WAFV2RequestOptions,
    cb: (err: any, data?: GetRuleGroupCommandOutput) => void
  ): void;

  /**
   * @see {@link GetSampledRequestsCommand}
   */
  getSampledRequests(
    args: GetSampledRequestsCommandInput,
    options?: WAFV2RequestOptions
  ): Promise<GetSampledRequestsCommandOutput>;
  getSampledRequests(
    args: GetSampledRequestsCommandInput,
    cb: (err: any, data?: GetSampledRequestsCommandOutput) => void
  ): void;
  getSampledRequests(
    args: GetSampledRequestsCommandInput,
    options: WAFV2RequestOptions,
    cb: (err: any, data?: GetSampledRequestsCommandOutput) => void
  ): void;

  /**
   * @see {@link GetTopPathStatisticsByTrafficCommand}
   */
  getTopPathStatisticsByTraffic(
    args: GetTopPathStatisticsByTrafficCommandInput,
    options?: WAFV2RequestOptions
  ): Promise<GetTopPathStatisticsByTrafficCommandOutput>;
  getTopPathStatisticsByTraffic(
    args: GetTopPathStatisticsByTrafficCommandInput,
    cb: (err: any, data?: GetTopPathStatisticsByTrafficCommandOutput) => void
  ): void;
  getTopPathStatisticsByTraffic(
    args: GetTopPathStatisticsByTrafficCommandInput,
    options: WAFV2RequestOptions,
    cb: (err: any, data?: GetTopPathStatisticsByTrafficCommandOutput) => void
  ): void;

  /**
   * @see {@link GetWebACLCommand}
   */
  getWebACL(): Promise<GetWebACLCommandOutput>;
  getWebACL(
    args: GetWebACLCommandInput,
    options?: WAFV2RequestOptions
  ): Promise<GetWebACLCommandOutput>;
  getWebACL(
    args: GetWebACLCommandInput,
    cb: (err: any, data?: GetWebACLCommandOutput) => void
  ): void;
  getWebACL(
    args: GetWebACLCommandInput,
    options: WAFV2RequestOptions,
    cb: (err: any, data?: GetWebACLCommandOutput) => void
  ): void;

  /**
   * @see {@link GetWebACLForResourceCommand}
   */
  getWebACLForResource(
    args: GetWebACLForResourceCommandInput,
    options?: WAFV2RequestOptions
  ): Promise<GetWebACLForResourceCommandOutput>;
  getWebACLForResource(
    args: GetWebACLForResourceCommandInput,
    cb: (err: any, data?: GetWebACLForResourceCommandOutput) => void
  ): void;
  getWebACLForResource(
    args: GetWebACLForResourceCommandInput,
    options: WAFV2RequestOptions,
    cb: (err: any, data?: GetWebACLForResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link ListAPIKeysCommand}
   */
  listAPIKeys(
    args: ListAPIKeysCommandInput,
    options?: WAFV2RequestOptions
  ): Promise<ListAPIKeysCommandOutput>;
  listAPIKeys(
    args: ListAPIKeysCommandInput,
    cb: (err: any, data?: ListAPIKeysCommandOutput) => void
  ): void;
  listAPIKeys(
    args: ListAPIKeysCommandInput,
    options: WAFV2RequestOptions,
    cb: (err: any, data?: ListAPIKeysCommandOutput) => void
  ): void;

  /**
   * @see {@link ListAvailableManagedRuleGroupsCommand}
   */
  listAvailableManagedRuleGroups(
    args: ListAvailableManagedRuleGroupsCommandInput,
    options?: WAFV2RequestOptions
  ): Promise<ListAvailableManagedRuleGroupsCommandOutput>;
  listAvailableManagedRuleGroups(
    args: ListAvailableManagedRuleGroupsCommandInput,
    cb: (err: any, data?: ListAvailableManagedRuleGroupsCommandOutput) => void
  ): void;
  listAvailableManagedRuleGroups(
    args: ListAvailableManagedRuleGroupsCommandInput,
    options: WAFV2RequestOptions,
    cb: (err: any, data?: ListAvailableManagedRuleGroupsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListAvailableManagedRuleGroupVersionsCommand}
   */
  listAvailableManagedRuleGroupVersions(
    args: ListAvailableManagedRuleGroupVersionsCommandInput,
    options?: WAFV2RequestOptions
  ): Promise<ListAvailableManagedRuleGroupVersionsCommandOutput>;
  listAvailableManagedRuleGroupVersions(
    args: ListAvailableManagedRuleGroupVersionsCommandInput,
    cb: (err: any, data?: ListAvailableManagedRuleGroupVersionsCommandOutput) => void
  ): void;
  listAvailableManagedRuleGroupVersions(
    args: ListAvailableManagedRuleGroupVersionsCommandInput,
    options: WAFV2RequestOptions,
    cb: (err: any, data?: ListAvailableManagedRuleGroupVersionsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListEventActorsCommand}
   */
  listEventActors(
    args: ListEventActorsCommandInput,
    options?: WAFV2RequestOptions
  ): Promise<ListEventActorsCommandOutput>;
  listEventActors(
    args: ListEventActorsCommandInput,
    cb: (err: any, data?: ListEventActorsCommandOutput) => void
  ): void;
  listEventActors(
    args: ListEventActorsCommandInput,
    options: WAFV2RequestOptions,
    cb: (err: any, data?: ListEventActorsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListEventsCommand}
   */
  listEvents(
    args: ListEventsCommandInput,
    options?: WAFV2RequestOptions
  ): Promise<ListEventsCommandOutput>;
  listEvents(
    args: ListEventsCommandInput,
    cb: (err: any, data?: ListEventsCommandOutput) => void
  ): void;
  listEvents(
    args: ListEventsCommandInput,
    options: WAFV2RequestOptions,
    cb: (err: any, data?: ListEventsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListEventsByWebACLCommand}
   */
  listEventsByWebACL(
    args: ListEventsByWebACLCommandInput,
    options?: WAFV2RequestOptions
  ): Promise<ListEventsByWebACLCommandOutput>;
  listEventsByWebACL(
    args: ListEventsByWebACLCommandInput,
    cb: (err: any, data?: ListEventsByWebACLCommandOutput) => void
  ): void;
  listEventsByWebACL(
    args: ListEventsByWebACLCommandInput,
    options: WAFV2RequestOptions,
    cb: (err: any, data?: ListEventsByWebACLCommandOutput) => void
  ): void;

  /**
   * @see {@link ListIPSetsCommand}
   */
  listIPSets(
    args: ListIPSetsCommandInput,
    options?: WAFV2RequestOptions
  ): Promise<ListIPSetsCommandOutput>;
  listIPSets(
    args: ListIPSetsCommandInput,
    cb: (err: any, data?: ListIPSetsCommandOutput) => void
  ): void;
  listIPSets(
    args: ListIPSetsCommandInput,
    options: WAFV2RequestOptions,
    cb: (err: any, data?: ListIPSetsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListLoggingConfigurationsCommand}
   */
  listLoggingConfigurations(
    args: ListLoggingConfigurationsCommandInput,
    options?: WAFV2RequestOptions
  ): Promise<ListLoggingConfigurationsCommandOutput>;
  listLoggingConfigurations(
    args: ListLoggingConfigurationsCommandInput,
    cb: (err: any, data?: ListLoggingConfigurationsCommandOutput) => void
  ): void;
  listLoggingConfigurations(
    args: ListLoggingConfigurationsCommandInput,
    options: WAFV2RequestOptions,
    cb: (err: any, data?: ListLoggingConfigurationsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListManagedRuleSetsCommand}
   */
  listManagedRuleSets(
    args: ListManagedRuleSetsCommandInput,
    options?: WAFV2RequestOptions
  ): Promise<ListManagedRuleSetsCommandOutput>;
  listManagedRuleSets(
    args: ListManagedRuleSetsCommandInput,
    cb: (err: any, data?: ListManagedRuleSetsCommandOutput) => void
  ): void;
  listManagedRuleSets(
    args: ListManagedRuleSetsCommandInput,
    options: WAFV2RequestOptions,
    cb: (err: any, data?: ListManagedRuleSetsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListMobileSdkReleasesCommand}
   */
  listMobileSdkReleases(
    args: ListMobileSdkReleasesCommandInput,
    options?: WAFV2RequestOptions
  ): Promise<ListMobileSdkReleasesCommandOutput>;
  listMobileSdkReleases(
    args: ListMobileSdkReleasesCommandInput,
    cb: (err: any, data?: ListMobileSdkReleasesCommandOutput) => void
  ): void;
  listMobileSdkReleases(
    args: ListMobileSdkReleasesCommandInput,
    options: WAFV2RequestOptions,
    cb: (err: any, data?: ListMobileSdkReleasesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListRegexPatternSetsCommand}
   */
  listRegexPatternSets(
    args: ListRegexPatternSetsCommandInput,
    options?: WAFV2RequestOptions
  ): Promise<ListRegexPatternSetsCommandOutput>;
  listRegexPatternSets(
    args: ListRegexPatternSetsCommandInput,
    cb: (err: any, data?: ListRegexPatternSetsCommandOutput) => void
  ): void;
  listRegexPatternSets(
    args: ListRegexPatternSetsCommandInput,
    options: WAFV2RequestOptions,
    cb: (err: any, data?: ListRegexPatternSetsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListResourcesForWebACLCommand}
   */
  listResourcesForWebACL(
    args: ListResourcesForWebACLCommandInput,
    options?: WAFV2RequestOptions
  ): Promise<ListResourcesForWebACLCommandOutput>;
  listResourcesForWebACL(
    args: ListResourcesForWebACLCommandInput,
    cb: (err: any, data?: ListResourcesForWebACLCommandOutput) => void
  ): void;
  listResourcesForWebACL(
    args: ListResourcesForWebACLCommandInput,
    options: WAFV2RequestOptions,
    cb: (err: any, data?: ListResourcesForWebACLCommandOutput) => void
  ): void;

  /**
   * @see {@link ListRuleGroupsCommand}
   */
  listRuleGroups(
    args: ListRuleGroupsCommandInput,
    options?: WAFV2RequestOptions
  ): Promise<ListRuleGroupsCommandOutput>;
  listRuleGroups(
    args: ListRuleGroupsCommandInput,
    cb: (err: any, data?: ListRuleGroupsCommandOutput) => void
  ): void;
  listRuleGroups(
    args: ListRuleGroupsCommandInput,
    options: WAFV2RequestOptions,
    cb: (err: any, data?: ListRuleGroupsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListSettlementRecordsCommand}
   */
  listSettlementRecords(
    args: ListSettlementRecordsCommandInput,
    options?: WAFV2RequestOptions
  ): Promise<ListSettlementRecordsCommandOutput>;
  listSettlementRecords(
    args: ListSettlementRecordsCommandInput,
    cb: (err: any, data?: ListSettlementRecordsCommandOutput) => void
  ): void;
  listSettlementRecords(
    args: ListSettlementRecordsCommandInput,
    options: WAFV2RequestOptions,
    cb: (err: any, data?: ListSettlementRecordsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListTagsForResourceCommand}
   */
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    options?: WAFV2RequestOptions
  ): Promise<ListTagsForResourceCommandOutput>;
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    cb: (err: any, data?: ListTagsForResourceCommandOutput) => void
  ): void;
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    options: WAFV2RequestOptions,
    cb: (err: any, data?: ListTagsForResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link ListWebACLsCommand}
   */
  listWebACLs(
    args: ListWebACLsCommandInput,
    options?: WAFV2RequestOptions
  ): Promise<ListWebACLsCommandOutput>;
  listWebACLs(
    args: ListWebACLsCommandInput,
    cb: (err: any, data?: ListWebACLsCommandOutput) => void
  ): void;
  listWebACLs(
    args: ListWebACLsCommandInput,
    options: WAFV2RequestOptions,
    cb: (err: any, data?: ListWebACLsCommandOutput) => void
  ): void;

  /**
   * @see {@link PutLoggingConfigurationCommand}
   */
  putLoggingConfiguration(
    args: PutLoggingConfigurationCommandInput,
    options?: WAFV2RequestOptions
  ): Promise<PutLoggingConfigurationCommandOutput>;
  putLoggingConfiguration(
    args: PutLoggingConfigurationCommandInput,
    cb: (err: any, data?: PutLoggingConfigurationCommandOutput) => void
  ): void;
  putLoggingConfiguration(
    args: PutLoggingConfigurationCommandInput,
    options: WAFV2RequestOptions,
    cb: (err: any, data?: PutLoggingConfigurationCommandOutput) => void
  ): void;

  /**
   * @see {@link PutManagedRuleSetVersionsCommand}
   */
  putManagedRuleSetVersions(
    args: PutManagedRuleSetVersionsCommandInput,
    options?: WAFV2RequestOptions
  ): Promise<PutManagedRuleSetVersionsCommandOutput>;
  putManagedRuleSetVersions(
    args: PutManagedRuleSetVersionsCommandInput,
    cb: (err: any, data?: PutManagedRuleSetVersionsCommandOutput) => void
  ): void;
  putManagedRuleSetVersions(
    args: PutManagedRuleSetVersionsCommandInput,
    options: WAFV2RequestOptions,
    cb: (err: any, data?: PutManagedRuleSetVersionsCommandOutput) => void
  ): void;

  /**
   * @see {@link PutPermissionPolicyCommand}
   */
  putPermissionPolicy(
    args: PutPermissionPolicyCommandInput,
    options?: WAFV2RequestOptions
  ): Promise<PutPermissionPolicyCommandOutput>;
  putPermissionPolicy(
    args: PutPermissionPolicyCommandInput,
    cb: (err: any, data?: PutPermissionPolicyCommandOutput) => void
  ): void;
  putPermissionPolicy(
    args: PutPermissionPolicyCommandInput,
    options: WAFV2RequestOptions,
    cb: (err: any, data?: PutPermissionPolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link TagResourceCommand}
   */
  tagResource(
    args: TagResourceCommandInput,
    options?: WAFV2RequestOptions
  ): Promise<TagResourceCommandOutput>;
  tagResource(
    args: TagResourceCommandInput,
    cb: (err: any, data?: TagResourceCommandOutput) => void
  ): void;
  tagResource(
    args: TagResourceCommandInput,
    options: WAFV2RequestOptions,
    cb: (err: any, data?: TagResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link UntagResourceCommand}
   */
  untagResource(
    args: UntagResourceCommandInput,
    options?: WAFV2RequestOptions
  ): Promise<UntagResourceCommandOutput>;
  untagResource(
    args: UntagResourceCommandInput,
    cb: (err: any, data?: UntagResourceCommandOutput) => void
  ): void;
  untagResource(
    args: UntagResourceCommandInput,
    options: WAFV2RequestOptions,
    cb: (err: any, data?: UntagResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateIPSetCommand}
   */
  updateIPSet(
    args: UpdateIPSetCommandInput,
    options?: WAFV2RequestOptions
  ): Promise<UpdateIPSetCommandOutput>;
  updateIPSet(
    args: UpdateIPSetCommandInput,
    cb: (err: any, data?: UpdateIPSetCommandOutput) => void
  ): void;
  updateIPSet(
    args: UpdateIPSetCommandInput,
    options: WAFV2RequestOptions,
    cb: (err: any, data?: UpdateIPSetCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateManagedRuleSetVersionExpiryDateCommand}
   */
  updateManagedRuleSetVersionExpiryDate(
    args: UpdateManagedRuleSetVersionExpiryDateCommandInput,
    options?: WAFV2RequestOptions
  ): Promise<UpdateManagedRuleSetVersionExpiryDateCommandOutput>;
  updateManagedRuleSetVersionExpiryDate(
    args: UpdateManagedRuleSetVersionExpiryDateCommandInput,
    cb: (err: any, data?: UpdateManagedRuleSetVersionExpiryDateCommandOutput) => void
  ): void;
  updateManagedRuleSetVersionExpiryDate(
    args: UpdateManagedRuleSetVersionExpiryDateCommandInput,
    options: WAFV2RequestOptions,
    cb: (err: any, data?: UpdateManagedRuleSetVersionExpiryDateCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateRegexPatternSetCommand}
   */
  updateRegexPatternSet(
    args: UpdateRegexPatternSetCommandInput,
    options?: WAFV2RequestOptions
  ): Promise<UpdateRegexPatternSetCommandOutput>;
  updateRegexPatternSet(
    args: UpdateRegexPatternSetCommandInput,
    cb: (err: any, data?: UpdateRegexPatternSetCommandOutput) => void
  ): void;
  updateRegexPatternSet(
    args: UpdateRegexPatternSetCommandInput,
    options: WAFV2RequestOptions,
    cb: (err: any, data?: UpdateRegexPatternSetCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateRuleGroupCommand}
   */
  updateRuleGroup(
    args: UpdateRuleGroupCommandInput,
    options?: WAFV2RequestOptions
  ): Promise<UpdateRuleGroupCommandOutput>;
  updateRuleGroup(
    args: UpdateRuleGroupCommandInput,
    cb: (err: any, data?: UpdateRuleGroupCommandOutput) => void
  ): void;
  updateRuleGroup(
    args: UpdateRuleGroupCommandInput,
    options: WAFV2RequestOptions,
    cb: (err: any, data?: UpdateRuleGroupCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateWebACLCommand}
   */
  updateWebACL(
    args: UpdateWebACLCommandInput,
    options?: WAFV2RequestOptions
  ): Promise<UpdateWebACLCommandOutput>;
  updateWebACL(
    args: UpdateWebACLCommandInput,
    cb: (err: any, data?: UpdateWebACLCommandOutput) => void
  ): void;
  updateWebACL(
    args: UpdateWebACLCommandInput,
    options: WAFV2RequestOptions,
    cb: (err: any, data?: UpdateWebACLCommandOutput) => void
  ): void;
}

/**
 * <fullname>WAF </fullname>
 *          <note>
 *             <p>This is the latest version of the <b>WAF</b> API,
 *             released in November, 2019. The names of the entities that you use to access this API,
 *             like endpoints and namespaces, all have the versioning information added, like "V2" or
 *             "v2", to distinguish from the prior version. We recommend migrating your resources to
 *             this version, because it has a number of significant improvements.</p>
 *             <p>If you used WAF prior to this release, you can't use this WAFV2 API to access any
 *             WAF resources that you created before. WAF Classic support will end on September 30, 2025. </p>
 *             <p>For information about WAF, including how to migrate your WAF Classic resources to this version,
 *             see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">WAF Developer Guide</a>. </p>
 *          </note>
 *          <p>WAF is a web application firewall that lets you monitor the HTTP and HTTPS
 *          requests that are forwarded to a protected resource. Protected resource types include Amazon CloudFront distribution, Amazon API Gateway REST API, Application Load Balancer, Elastic Load Balancing for Envoy proxy, AppSync
 *       GraphQL API, Amazon Cognito user pool, App Runner service, Amplify application, Amazon Web Services Amplify Gen 3 application, and Amazon Web Services Verified Access instance. WAF also lets you control access to your content,
 *       to protect the Amazon Web Services resource that WAF is monitoring. Based on conditions that
 *          you specify, such as the IP addresses that requests originate from or the values of query
 *          strings, the protected resource responds to requests with either the requested content, an HTTP 403 status code
 *          (Forbidden), or with a custom response. </p>
 *          <p>This API guide is for developers who need detailed information about WAF API actions,
 *          data types, and errors. For detailed information about WAF features and guidance for configuring and using
 *          WAF, see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/what-is-aws-waf.html">WAF Developer
 *          Guide</a>.</p>
 *          <p>You can make calls using the endpoints listed in <a href="https://docs.aws.amazon.com/general/latest/gr/waf.html">WAF endpoints and quotas</a>. </p>
 *          <ul>
 *             <li>
 *                <p>For regional resources, you can use any of the endpoints in the list.
 *                A regional application can be an Application Load Balancer (ALB), an Elastic Load Balancing for Envoy proxy, an Amazon API Gateway REST API, an AppSync GraphQL API, an Amazon Cognito user pool, an App Runner service, or an Amazon Web Services Verified Access instance. </p>
 *             </li>
 *             <li>
 *                <p>For Amazon CloudFront and Amplify, you must use the API endpoint listed for
 *                US East (N. Virginia): us-east-1.</p>
 *             </li>
 *          </ul>
 *          <p>Alternatively, you can use one of the Amazon Web Services SDKs to access an API that's tailored to the
 *          programming language or platform that you're using. For more information, see <a href="http://aws.amazon.com/tools/#SDKs">Amazon Web Services SDKs</a>.</p>
 * @public
 */
export class WAFV2 extends WAFV2Client implements WAFV2 {}
createAggregatedClient(commands, WAFV2);
