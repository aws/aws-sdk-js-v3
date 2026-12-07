// smithy-typescript generated code
import { createAggregatedClient } from "@smithy/core/client";
import type {
  HttpHandlerOptions as __HttpHandlerOptions,
  MetricsRecorder as __MetricsRecorder,
  PaginationConfiguration,
  Paginator,
} from "@smithy/types";

import {
  type AcceptHandshakeCommandInput,
  type AcceptHandshakeCommandOutput,
  AcceptHandshakeCommand,
} from "./commands/AcceptHandshakeCommand";
import {
  type AttachPolicyCommandInput,
  type AttachPolicyCommandOutput,
  AttachPolicyCommand,
} from "./commands/AttachPolicyCommand";
import {
  type CancelHandshakeCommandInput,
  type CancelHandshakeCommandOutput,
  CancelHandshakeCommand,
} from "./commands/CancelHandshakeCommand";
import {
  type CloseAccountCommandInput,
  type CloseAccountCommandOutput,
  CloseAccountCommand,
} from "./commands/CloseAccountCommand";
import {
  type CreateAccountCommandInput,
  type CreateAccountCommandOutput,
  CreateAccountCommand,
} from "./commands/CreateAccountCommand";
import {
  type CreateGovCloudAccountCommandInput,
  type CreateGovCloudAccountCommandOutput,
  CreateGovCloudAccountCommand,
} from "./commands/CreateGovCloudAccountCommand";
import {
  type CreateOrganizationalUnitCommandInput,
  type CreateOrganizationalUnitCommandOutput,
  CreateOrganizationalUnitCommand,
} from "./commands/CreateOrganizationalUnitCommand";
import {
  type CreateOrganizationCommandInput,
  type CreateOrganizationCommandOutput,
  CreateOrganizationCommand,
} from "./commands/CreateOrganizationCommand";
import {
  type CreatePolicyCommandInput,
  type CreatePolicyCommandOutput,
  CreatePolicyCommand,
} from "./commands/CreatePolicyCommand";
import {
  type DeclineHandshakeCommandInput,
  type DeclineHandshakeCommandOutput,
  DeclineHandshakeCommand,
} from "./commands/DeclineHandshakeCommand";
import {
  type DeleteOrganizationalUnitCommandInput,
  type DeleteOrganizationalUnitCommandOutput,
  DeleteOrganizationalUnitCommand,
} from "./commands/DeleteOrganizationalUnitCommand";
import {
  type DeleteOrganizationCommandInput,
  type DeleteOrganizationCommandOutput,
  DeleteOrganizationCommand,
} from "./commands/DeleteOrganizationCommand";
import {
  type DeletePolicyCommandInput,
  type DeletePolicyCommandOutput,
  DeletePolicyCommand,
} from "./commands/DeletePolicyCommand";
import {
  type DeleteResourcePolicyCommandInput,
  type DeleteResourcePolicyCommandOutput,
  DeleteResourcePolicyCommand,
} from "./commands/DeleteResourcePolicyCommand";
import {
  type DeregisterDelegatedAdministratorCommandInput,
  type DeregisterDelegatedAdministratorCommandOutput,
  DeregisterDelegatedAdministratorCommand,
} from "./commands/DeregisterDelegatedAdministratorCommand";
import {
  type DescribeAccountCommandInput,
  type DescribeAccountCommandOutput,
  DescribeAccountCommand,
} from "./commands/DescribeAccountCommand";
import {
  type DescribeCreateAccountStatusCommandInput,
  type DescribeCreateAccountStatusCommandOutput,
  DescribeCreateAccountStatusCommand,
} from "./commands/DescribeCreateAccountStatusCommand";
import {
  type DescribeEffectivePolicyCommandInput,
  type DescribeEffectivePolicyCommandOutput,
  DescribeEffectivePolicyCommand,
} from "./commands/DescribeEffectivePolicyCommand";
import {
  type DescribeHandshakeCommandInput,
  type DescribeHandshakeCommandOutput,
  DescribeHandshakeCommand,
} from "./commands/DescribeHandshakeCommand";
import {
  type DescribeOrganizationalUnitCommandInput,
  type DescribeOrganizationalUnitCommandOutput,
  DescribeOrganizationalUnitCommand,
} from "./commands/DescribeOrganizationalUnitCommand";
import {
  type DescribeOrganizationCommandInput,
  type DescribeOrganizationCommandOutput,
  DescribeOrganizationCommand,
} from "./commands/DescribeOrganizationCommand";
import {
  type DescribePolicyCommandInput,
  type DescribePolicyCommandOutput,
  DescribePolicyCommand,
} from "./commands/DescribePolicyCommand";
import {
  type DescribeResourcePolicyCommandInput,
  type DescribeResourcePolicyCommandOutput,
  DescribeResourcePolicyCommand,
} from "./commands/DescribeResourcePolicyCommand";
import {
  type DescribeResponsibilityTransferCommandInput,
  type DescribeResponsibilityTransferCommandOutput,
  DescribeResponsibilityTransferCommand,
} from "./commands/DescribeResponsibilityTransferCommand";
import {
  type DetachPolicyCommandInput,
  type DetachPolicyCommandOutput,
  DetachPolicyCommand,
} from "./commands/DetachPolicyCommand";
import {
  type DisableAWSServiceAccessCommandInput,
  type DisableAWSServiceAccessCommandOutput,
  DisableAWSServiceAccessCommand,
} from "./commands/DisableAWSServiceAccessCommand";
import {
  type DisablePolicyTypeCommandInput,
  type DisablePolicyTypeCommandOutput,
  DisablePolicyTypeCommand,
} from "./commands/DisablePolicyTypeCommand";
import {
  type EnableAllFeaturesCommandInput,
  type EnableAllFeaturesCommandOutput,
  EnableAllFeaturesCommand,
} from "./commands/EnableAllFeaturesCommand";
import {
  type EnableAWSServiceAccessCommandInput,
  type EnableAWSServiceAccessCommandOutput,
  EnableAWSServiceAccessCommand,
} from "./commands/EnableAWSServiceAccessCommand";
import {
  type EnablePolicyTypeCommandInput,
  type EnablePolicyTypeCommandOutput,
  EnablePolicyTypeCommand,
} from "./commands/EnablePolicyTypeCommand";
import {
  type InviteAccountToOrganizationCommandInput,
  type InviteAccountToOrganizationCommandOutput,
  InviteAccountToOrganizationCommand,
} from "./commands/InviteAccountToOrganizationCommand";
import {
  type InviteOrganizationToTransferResponsibilityCommandInput,
  type InviteOrganizationToTransferResponsibilityCommandOutput,
  InviteOrganizationToTransferResponsibilityCommand,
} from "./commands/InviteOrganizationToTransferResponsibilityCommand";
import {
  type LeaveOrganizationCommandInput,
  type LeaveOrganizationCommandOutput,
  LeaveOrganizationCommand,
} from "./commands/LeaveOrganizationCommand";
import {
  type ListAccountsCommandInput,
  type ListAccountsCommandOutput,
  ListAccountsCommand,
} from "./commands/ListAccountsCommand";
import {
  type ListAccountsForParentCommandInput,
  type ListAccountsForParentCommandOutput,
  ListAccountsForParentCommand,
} from "./commands/ListAccountsForParentCommand";
import {
  type ListAccountsWithInvalidEffectivePolicyCommandInput,
  type ListAccountsWithInvalidEffectivePolicyCommandOutput,
  ListAccountsWithInvalidEffectivePolicyCommand,
} from "./commands/ListAccountsWithInvalidEffectivePolicyCommand";
import {
  type ListAWSServiceAccessForOrganizationCommandInput,
  type ListAWSServiceAccessForOrganizationCommandOutput,
  ListAWSServiceAccessForOrganizationCommand,
} from "./commands/ListAWSServiceAccessForOrganizationCommand";
import {
  type ListChildrenCommandInput,
  type ListChildrenCommandOutput,
  ListChildrenCommand,
} from "./commands/ListChildrenCommand";
import {
  type ListCreateAccountStatusCommandInput,
  type ListCreateAccountStatusCommandOutput,
  ListCreateAccountStatusCommand,
} from "./commands/ListCreateAccountStatusCommand";
import {
  type ListDelegatedAdministratorsCommandInput,
  type ListDelegatedAdministratorsCommandOutput,
  ListDelegatedAdministratorsCommand,
} from "./commands/ListDelegatedAdministratorsCommand";
import {
  type ListDelegatedServicesForAccountCommandInput,
  type ListDelegatedServicesForAccountCommandOutput,
  ListDelegatedServicesForAccountCommand,
} from "./commands/ListDelegatedServicesForAccountCommand";
import {
  type ListEffectivePolicyValidationErrorsCommandInput,
  type ListEffectivePolicyValidationErrorsCommandOutput,
  ListEffectivePolicyValidationErrorsCommand,
} from "./commands/ListEffectivePolicyValidationErrorsCommand";
import {
  type ListHandshakesForAccountCommandInput,
  type ListHandshakesForAccountCommandOutput,
  ListHandshakesForAccountCommand,
} from "./commands/ListHandshakesForAccountCommand";
import {
  type ListHandshakesForOrganizationCommandInput,
  type ListHandshakesForOrganizationCommandOutput,
  ListHandshakesForOrganizationCommand,
} from "./commands/ListHandshakesForOrganizationCommand";
import {
  type ListInboundResponsibilityTransfersCommandInput,
  type ListInboundResponsibilityTransfersCommandOutput,
  ListInboundResponsibilityTransfersCommand,
} from "./commands/ListInboundResponsibilityTransfersCommand";
import {
  type ListOrganizationalUnitsForParentCommandInput,
  type ListOrganizationalUnitsForParentCommandOutput,
  ListOrganizationalUnitsForParentCommand,
} from "./commands/ListOrganizationalUnitsForParentCommand";
import {
  type ListOutboundResponsibilityTransfersCommandInput,
  type ListOutboundResponsibilityTransfersCommandOutput,
  ListOutboundResponsibilityTransfersCommand,
} from "./commands/ListOutboundResponsibilityTransfersCommand";
import {
  type ListParentsCommandInput,
  type ListParentsCommandOutput,
  ListParentsCommand,
} from "./commands/ListParentsCommand";
import {
  type ListPoliciesCommandInput,
  type ListPoliciesCommandOutput,
  ListPoliciesCommand,
} from "./commands/ListPoliciesCommand";
import {
  type ListPoliciesForTargetCommandInput,
  type ListPoliciesForTargetCommandOutput,
  ListPoliciesForTargetCommand,
} from "./commands/ListPoliciesForTargetCommand";
import { type ListRootsCommandInput, type ListRootsCommandOutput, ListRootsCommand } from "./commands/ListRootsCommand";
import {
  type ListTagsForResourceCommandInput,
  type ListTagsForResourceCommandOutput,
  ListTagsForResourceCommand,
} from "./commands/ListTagsForResourceCommand";
import {
  type ListTargetsForPolicyCommandInput,
  type ListTargetsForPolicyCommandOutput,
  ListTargetsForPolicyCommand,
} from "./commands/ListTargetsForPolicyCommand";
import {
  type MoveAccountCommandInput,
  type MoveAccountCommandOutput,
  MoveAccountCommand,
} from "./commands/MoveAccountCommand";
import {
  type PutResourcePolicyCommandInput,
  type PutResourcePolicyCommandOutput,
  PutResourcePolicyCommand,
} from "./commands/PutResourcePolicyCommand";
import {
  type RegisterDelegatedAdministratorCommandInput,
  type RegisterDelegatedAdministratorCommandOutput,
  RegisterDelegatedAdministratorCommand,
} from "./commands/RegisterDelegatedAdministratorCommand";
import {
  type RemoveAccountFromOrganizationCommandInput,
  type RemoveAccountFromOrganizationCommandOutput,
  RemoveAccountFromOrganizationCommand,
} from "./commands/RemoveAccountFromOrganizationCommand";
import {
  type ResendOneTimePasscodeCommandInput,
  type ResendOneTimePasscodeCommandOutput,
  ResendOneTimePasscodeCommand,
} from "./commands/ResendOneTimePasscodeCommand";
import {
  type TagResourceCommandInput,
  type TagResourceCommandOutput,
  TagResourceCommand,
} from "./commands/TagResourceCommand";
import {
  type TerminateResponsibilityTransferCommandInput,
  type TerminateResponsibilityTransferCommandOutput,
  TerminateResponsibilityTransferCommand,
} from "./commands/TerminateResponsibilityTransferCommand";
import {
  type UntagResourceCommandInput,
  type UntagResourceCommandOutput,
  UntagResourceCommand,
} from "./commands/UntagResourceCommand";
import {
  type UpdateOrganizationalUnitCommandInput,
  type UpdateOrganizationalUnitCommandOutput,
  UpdateOrganizationalUnitCommand,
} from "./commands/UpdateOrganizationalUnitCommand";
import {
  type UpdatePolicyCommandInput,
  type UpdatePolicyCommandOutput,
  UpdatePolicyCommand,
} from "./commands/UpdatePolicyCommand";
import {
  type UpdateResponsibilityTransferCommandInput,
  type UpdateResponsibilityTransferCommandOutput,
  UpdateResponsibilityTransferCommand,
} from "./commands/UpdateResponsibilityTransferCommand";
import { OrganizationsClient } from "./OrganizationsClient";
import { paginateListAccountsForParent } from "./pagination/ListAccountsForParentPaginator";
import { paginateListAccounts } from "./pagination/ListAccountsPaginator";
import {
  paginateListAccountsWithInvalidEffectivePolicy,
} from "./pagination/ListAccountsWithInvalidEffectivePolicyPaginator";
import { paginateListAWSServiceAccessForOrganization } from "./pagination/ListAWSServiceAccessForOrganizationPaginator";
import { paginateListChildren } from "./pagination/ListChildrenPaginator";
import { paginateListCreateAccountStatus } from "./pagination/ListCreateAccountStatusPaginator";
import { paginateListDelegatedAdministrators } from "./pagination/ListDelegatedAdministratorsPaginator";
import { paginateListDelegatedServicesForAccount } from "./pagination/ListDelegatedServicesForAccountPaginator";
import { paginateListEffectivePolicyValidationErrors } from "./pagination/ListEffectivePolicyValidationErrorsPaginator";
import { paginateListHandshakesForAccount } from "./pagination/ListHandshakesForAccountPaginator";
import { paginateListHandshakesForOrganization } from "./pagination/ListHandshakesForOrganizationPaginator";
import { paginateListOrganizationalUnitsForParent } from "./pagination/ListOrganizationalUnitsForParentPaginator";
import { paginateListParents } from "./pagination/ListParentsPaginator";
import { paginateListPoliciesForTarget } from "./pagination/ListPoliciesForTargetPaginator";
import { paginateListPolicies } from "./pagination/ListPoliciesPaginator";
import { paginateListRoots } from "./pagination/ListRootsPaginator";
import { paginateListTagsForResource } from "./pagination/ListTagsForResourcePaginator";
import { paginateListTargetsForPolicy } from "./pagination/ListTargetsForPolicyPaginator";

const commands = {
  AcceptHandshakeCommand,
  AttachPolicyCommand,
  CancelHandshakeCommand,
  CloseAccountCommand,
  CreateAccountCommand,
  CreateGovCloudAccountCommand,
  CreateOrganizationCommand,
  CreateOrganizationalUnitCommand,
  CreatePolicyCommand,
  DeclineHandshakeCommand,
  DeleteOrganizationCommand,
  DeleteOrganizationalUnitCommand,
  DeletePolicyCommand,
  DeleteResourcePolicyCommand,
  DeregisterDelegatedAdministratorCommand,
  DescribeAccountCommand,
  DescribeCreateAccountStatusCommand,
  DescribeEffectivePolicyCommand,
  DescribeHandshakeCommand,
  DescribeOrganizationCommand,
  DescribeOrganizationalUnitCommand,
  DescribePolicyCommand,
  DescribeResourcePolicyCommand,
  DescribeResponsibilityTransferCommand,
  DetachPolicyCommand,
  DisableAWSServiceAccessCommand,
  DisablePolicyTypeCommand,
  EnableAllFeaturesCommand,
  EnableAWSServiceAccessCommand,
  EnablePolicyTypeCommand,
  InviteAccountToOrganizationCommand,
  InviteOrganizationToTransferResponsibilityCommand,
  LeaveOrganizationCommand,
  ListAccountsCommand,
  ListAccountsForParentCommand,
  ListAccountsWithInvalidEffectivePolicyCommand,
  ListAWSServiceAccessForOrganizationCommand,
  ListChildrenCommand,
  ListCreateAccountStatusCommand,
  ListDelegatedAdministratorsCommand,
  ListDelegatedServicesForAccountCommand,
  ListEffectivePolicyValidationErrorsCommand,
  ListHandshakesForAccountCommand,
  ListHandshakesForOrganizationCommand,
  ListInboundResponsibilityTransfersCommand,
  ListOrganizationalUnitsForParentCommand,
  ListOutboundResponsibilityTransfersCommand,
  ListParentsCommand,
  ListPoliciesCommand,
  ListPoliciesForTargetCommand,
  ListRootsCommand,
  ListTagsForResourceCommand,
  ListTargetsForPolicyCommand,
  MoveAccountCommand,
  PutResourcePolicyCommand,
  RegisterDelegatedAdministratorCommand,
  RemoveAccountFromOrganizationCommand,
  ResendOneTimePasscodeCommand,
  TagResourceCommand,
  TerminateResponsibilityTransferCommand,
  UntagResourceCommand,
  UpdateOrganizationalUnitCommand,
  UpdatePolicyCommand,
  UpdateResponsibilityTransferCommand,
};
const paginators = {
  paginateListAccounts,
  paginateListAccountsForParent,
  paginateListAccountsWithInvalidEffectivePolicy,
  paginateListAWSServiceAccessForOrganization,
  paginateListChildren,
  paginateListCreateAccountStatus,
  paginateListDelegatedAdministrators,
  paginateListDelegatedServicesForAccount,
  paginateListEffectivePolicyValidationErrors,
  paginateListHandshakesForAccount,
  paginateListHandshakesForOrganization,
  paginateListOrganizationalUnitsForParent,
  paginateListParents,
  paginateListPolicies,
  paginateListPoliciesForTarget,
  paginateListRoots,
  paginateListTagsForResource,
  paginateListTargetsForPolicy,
};

/**
 * @public
 */
export interface OrganizationsRequestOptions extends __HttpHandlerOptions {
  metricsRecorder?: __MetricsRecorder<unknown>;
}

export interface Organizations {
  /**
   * @see {@link AcceptHandshakeCommand}
   */
  acceptHandshake(
    args: AcceptHandshakeCommandInput,
    options?: OrganizationsRequestOptions
  ): Promise<AcceptHandshakeCommandOutput>;
  acceptHandshake(
    args: AcceptHandshakeCommandInput,
    cb: (err: any, data?: AcceptHandshakeCommandOutput) => void
  ): void;
  acceptHandshake(
    args: AcceptHandshakeCommandInput,
    options: OrganizationsRequestOptions,
    cb: (err: any, data?: AcceptHandshakeCommandOutput) => void
  ): void;

  /**
   * @see {@link AttachPolicyCommand}
   */
  attachPolicy(
    args: AttachPolicyCommandInput,
    options?: OrganizationsRequestOptions
  ): Promise<AttachPolicyCommandOutput>;
  attachPolicy(
    args: AttachPolicyCommandInput,
    cb: (err: any, data?: AttachPolicyCommandOutput) => void
  ): void;
  attachPolicy(
    args: AttachPolicyCommandInput,
    options: OrganizationsRequestOptions,
    cb: (err: any, data?: AttachPolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link CancelHandshakeCommand}
   */
  cancelHandshake(
    args: CancelHandshakeCommandInput,
    options?: OrganizationsRequestOptions
  ): Promise<CancelHandshakeCommandOutput>;
  cancelHandshake(
    args: CancelHandshakeCommandInput,
    cb: (err: any, data?: CancelHandshakeCommandOutput) => void
  ): void;
  cancelHandshake(
    args: CancelHandshakeCommandInput,
    options: OrganizationsRequestOptions,
    cb: (err: any, data?: CancelHandshakeCommandOutput) => void
  ): void;

  /**
   * @see {@link CloseAccountCommand}
   */
  closeAccount(
    args: CloseAccountCommandInput,
    options?: OrganizationsRequestOptions
  ): Promise<CloseAccountCommandOutput>;
  closeAccount(
    args: CloseAccountCommandInput,
    cb: (err: any, data?: CloseAccountCommandOutput) => void
  ): void;
  closeAccount(
    args: CloseAccountCommandInput,
    options: OrganizationsRequestOptions,
    cb: (err: any, data?: CloseAccountCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateAccountCommand}
   */
  createAccount(
    args: CreateAccountCommandInput,
    options?: OrganizationsRequestOptions
  ): Promise<CreateAccountCommandOutput>;
  createAccount(
    args: CreateAccountCommandInput,
    cb: (err: any, data?: CreateAccountCommandOutput) => void
  ): void;
  createAccount(
    args: CreateAccountCommandInput,
    options: OrganizationsRequestOptions,
    cb: (err: any, data?: CreateAccountCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateGovCloudAccountCommand}
   */
  createGovCloudAccount(
    args: CreateGovCloudAccountCommandInput,
    options?: OrganizationsRequestOptions
  ): Promise<CreateGovCloudAccountCommandOutput>;
  createGovCloudAccount(
    args: CreateGovCloudAccountCommandInput,
    cb: (err: any, data?: CreateGovCloudAccountCommandOutput) => void
  ): void;
  createGovCloudAccount(
    args: CreateGovCloudAccountCommandInput,
    options: OrganizationsRequestOptions,
    cb: (err: any, data?: CreateGovCloudAccountCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateOrganizationCommand}
   */
  createOrganization(): Promise<CreateOrganizationCommandOutput>;
  createOrganization(
    args: CreateOrganizationCommandInput,
    options?: OrganizationsRequestOptions
  ): Promise<CreateOrganizationCommandOutput>;
  createOrganization(
    args: CreateOrganizationCommandInput,
    cb: (err: any, data?: CreateOrganizationCommandOutput) => void
  ): void;
  createOrganization(
    args: CreateOrganizationCommandInput,
    options: OrganizationsRequestOptions,
    cb: (err: any, data?: CreateOrganizationCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateOrganizationalUnitCommand}
   */
  createOrganizationalUnit(
    args: CreateOrganizationalUnitCommandInput,
    options?: OrganizationsRequestOptions
  ): Promise<CreateOrganizationalUnitCommandOutput>;
  createOrganizationalUnit(
    args: CreateOrganizationalUnitCommandInput,
    cb: (err: any, data?: CreateOrganizationalUnitCommandOutput) => void
  ): void;
  createOrganizationalUnit(
    args: CreateOrganizationalUnitCommandInput,
    options: OrganizationsRequestOptions,
    cb: (err: any, data?: CreateOrganizationalUnitCommandOutput) => void
  ): void;

  /**
   * @see {@link CreatePolicyCommand}
   */
  createPolicy(
    args: CreatePolicyCommandInput,
    options?: OrganizationsRequestOptions
  ): Promise<CreatePolicyCommandOutput>;
  createPolicy(
    args: CreatePolicyCommandInput,
    cb: (err: any, data?: CreatePolicyCommandOutput) => void
  ): void;
  createPolicy(
    args: CreatePolicyCommandInput,
    options: OrganizationsRequestOptions,
    cb: (err: any, data?: CreatePolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link DeclineHandshakeCommand}
   */
  declineHandshake(
    args: DeclineHandshakeCommandInput,
    options?: OrganizationsRequestOptions
  ): Promise<DeclineHandshakeCommandOutput>;
  declineHandshake(
    args: DeclineHandshakeCommandInput,
    cb: (err: any, data?: DeclineHandshakeCommandOutput) => void
  ): void;
  declineHandshake(
    args: DeclineHandshakeCommandInput,
    options: OrganizationsRequestOptions,
    cb: (err: any, data?: DeclineHandshakeCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteOrganizationCommand}
   */
  deleteOrganization(): Promise<DeleteOrganizationCommandOutput>;
  deleteOrganization(
    args: DeleteOrganizationCommandInput,
    options?: OrganizationsRequestOptions
  ): Promise<DeleteOrganizationCommandOutput>;
  deleteOrganization(
    args: DeleteOrganizationCommandInput,
    cb: (err: any, data?: DeleteOrganizationCommandOutput) => void
  ): void;
  deleteOrganization(
    args: DeleteOrganizationCommandInput,
    options: OrganizationsRequestOptions,
    cb: (err: any, data?: DeleteOrganizationCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteOrganizationalUnitCommand}
   */
  deleteOrganizationalUnit(
    args: DeleteOrganizationalUnitCommandInput,
    options?: OrganizationsRequestOptions
  ): Promise<DeleteOrganizationalUnitCommandOutput>;
  deleteOrganizationalUnit(
    args: DeleteOrganizationalUnitCommandInput,
    cb: (err: any, data?: DeleteOrganizationalUnitCommandOutput) => void
  ): void;
  deleteOrganizationalUnit(
    args: DeleteOrganizationalUnitCommandInput,
    options: OrganizationsRequestOptions,
    cb: (err: any, data?: DeleteOrganizationalUnitCommandOutput) => void
  ): void;

  /**
   * @see {@link DeletePolicyCommand}
   */
  deletePolicy(
    args: DeletePolicyCommandInput,
    options?: OrganizationsRequestOptions
  ): Promise<DeletePolicyCommandOutput>;
  deletePolicy(
    args: DeletePolicyCommandInput,
    cb: (err: any, data?: DeletePolicyCommandOutput) => void
  ): void;
  deletePolicy(
    args: DeletePolicyCommandInput,
    options: OrganizationsRequestOptions,
    cb: (err: any, data?: DeletePolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteResourcePolicyCommand}
   */
  deleteResourcePolicy(): Promise<DeleteResourcePolicyCommandOutput>;
  deleteResourcePolicy(
    args: DeleteResourcePolicyCommandInput,
    options?: OrganizationsRequestOptions
  ): Promise<DeleteResourcePolicyCommandOutput>;
  deleteResourcePolicy(
    args: DeleteResourcePolicyCommandInput,
    cb: (err: any, data?: DeleteResourcePolicyCommandOutput) => void
  ): void;
  deleteResourcePolicy(
    args: DeleteResourcePolicyCommandInput,
    options: OrganizationsRequestOptions,
    cb: (err: any, data?: DeleteResourcePolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link DeregisterDelegatedAdministratorCommand}
   */
  deregisterDelegatedAdministrator(
    args: DeregisterDelegatedAdministratorCommandInput,
    options?: OrganizationsRequestOptions
  ): Promise<DeregisterDelegatedAdministratorCommandOutput>;
  deregisterDelegatedAdministrator(
    args: DeregisterDelegatedAdministratorCommandInput,
    cb: (err: any, data?: DeregisterDelegatedAdministratorCommandOutput) => void
  ): void;
  deregisterDelegatedAdministrator(
    args: DeregisterDelegatedAdministratorCommandInput,
    options: OrganizationsRequestOptions,
    cb: (err: any, data?: DeregisterDelegatedAdministratorCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeAccountCommand}
   */
  describeAccount(
    args: DescribeAccountCommandInput,
    options?: OrganizationsRequestOptions
  ): Promise<DescribeAccountCommandOutput>;
  describeAccount(
    args: DescribeAccountCommandInput,
    cb: (err: any, data?: DescribeAccountCommandOutput) => void
  ): void;
  describeAccount(
    args: DescribeAccountCommandInput,
    options: OrganizationsRequestOptions,
    cb: (err: any, data?: DescribeAccountCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeCreateAccountStatusCommand}
   */
  describeCreateAccountStatus(
    args: DescribeCreateAccountStatusCommandInput,
    options?: OrganizationsRequestOptions
  ): Promise<DescribeCreateAccountStatusCommandOutput>;
  describeCreateAccountStatus(
    args: DescribeCreateAccountStatusCommandInput,
    cb: (err: any, data?: DescribeCreateAccountStatusCommandOutput) => void
  ): void;
  describeCreateAccountStatus(
    args: DescribeCreateAccountStatusCommandInput,
    options: OrganizationsRequestOptions,
    cb: (err: any, data?: DescribeCreateAccountStatusCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeEffectivePolicyCommand}
   */
  describeEffectivePolicy(
    args: DescribeEffectivePolicyCommandInput,
    options?: OrganizationsRequestOptions
  ): Promise<DescribeEffectivePolicyCommandOutput>;
  describeEffectivePolicy(
    args: DescribeEffectivePolicyCommandInput,
    cb: (err: any, data?: DescribeEffectivePolicyCommandOutput) => void
  ): void;
  describeEffectivePolicy(
    args: DescribeEffectivePolicyCommandInput,
    options: OrganizationsRequestOptions,
    cb: (err: any, data?: DescribeEffectivePolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeHandshakeCommand}
   */
  describeHandshake(
    args: DescribeHandshakeCommandInput,
    options?: OrganizationsRequestOptions
  ): Promise<DescribeHandshakeCommandOutput>;
  describeHandshake(
    args: DescribeHandshakeCommandInput,
    cb: (err: any, data?: DescribeHandshakeCommandOutput) => void
  ): void;
  describeHandshake(
    args: DescribeHandshakeCommandInput,
    options: OrganizationsRequestOptions,
    cb: (err: any, data?: DescribeHandshakeCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeOrganizationCommand}
   */
  describeOrganization(): Promise<DescribeOrganizationCommandOutput>;
  describeOrganization(
    args: DescribeOrganizationCommandInput,
    options?: OrganizationsRequestOptions
  ): Promise<DescribeOrganizationCommandOutput>;
  describeOrganization(
    args: DescribeOrganizationCommandInput,
    cb: (err: any, data?: DescribeOrganizationCommandOutput) => void
  ): void;
  describeOrganization(
    args: DescribeOrganizationCommandInput,
    options: OrganizationsRequestOptions,
    cb: (err: any, data?: DescribeOrganizationCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeOrganizationalUnitCommand}
   */
  describeOrganizationalUnit(
    args: DescribeOrganizationalUnitCommandInput,
    options?: OrganizationsRequestOptions
  ): Promise<DescribeOrganizationalUnitCommandOutput>;
  describeOrganizationalUnit(
    args: DescribeOrganizationalUnitCommandInput,
    cb: (err: any, data?: DescribeOrganizationalUnitCommandOutput) => void
  ): void;
  describeOrganizationalUnit(
    args: DescribeOrganizationalUnitCommandInput,
    options: OrganizationsRequestOptions,
    cb: (err: any, data?: DescribeOrganizationalUnitCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribePolicyCommand}
   */
  describePolicy(
    args: DescribePolicyCommandInput,
    options?: OrganizationsRequestOptions
  ): Promise<DescribePolicyCommandOutput>;
  describePolicy(
    args: DescribePolicyCommandInput,
    cb: (err: any, data?: DescribePolicyCommandOutput) => void
  ): void;
  describePolicy(
    args: DescribePolicyCommandInput,
    options: OrganizationsRequestOptions,
    cb: (err: any, data?: DescribePolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeResourcePolicyCommand}
   */
  describeResourcePolicy(): Promise<DescribeResourcePolicyCommandOutput>;
  describeResourcePolicy(
    args: DescribeResourcePolicyCommandInput,
    options?: OrganizationsRequestOptions
  ): Promise<DescribeResourcePolicyCommandOutput>;
  describeResourcePolicy(
    args: DescribeResourcePolicyCommandInput,
    cb: (err: any, data?: DescribeResourcePolicyCommandOutput) => void
  ): void;
  describeResourcePolicy(
    args: DescribeResourcePolicyCommandInput,
    options: OrganizationsRequestOptions,
    cb: (err: any, data?: DescribeResourcePolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeResponsibilityTransferCommand}
   */
  describeResponsibilityTransfer(
    args: DescribeResponsibilityTransferCommandInput,
    options?: OrganizationsRequestOptions
  ): Promise<DescribeResponsibilityTransferCommandOutput>;
  describeResponsibilityTransfer(
    args: DescribeResponsibilityTransferCommandInput,
    cb: (err: any, data?: DescribeResponsibilityTransferCommandOutput) => void
  ): void;
  describeResponsibilityTransfer(
    args: DescribeResponsibilityTransferCommandInput,
    options: OrganizationsRequestOptions,
    cb: (err: any, data?: DescribeResponsibilityTransferCommandOutput) => void
  ): void;

  /**
   * @see {@link DetachPolicyCommand}
   */
  detachPolicy(
    args: DetachPolicyCommandInput,
    options?: OrganizationsRequestOptions
  ): Promise<DetachPolicyCommandOutput>;
  detachPolicy(
    args: DetachPolicyCommandInput,
    cb: (err: any, data?: DetachPolicyCommandOutput) => void
  ): void;
  detachPolicy(
    args: DetachPolicyCommandInput,
    options: OrganizationsRequestOptions,
    cb: (err: any, data?: DetachPolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link DisableAWSServiceAccessCommand}
   */
  disableAWSServiceAccess(
    args: DisableAWSServiceAccessCommandInput,
    options?: OrganizationsRequestOptions
  ): Promise<DisableAWSServiceAccessCommandOutput>;
  disableAWSServiceAccess(
    args: DisableAWSServiceAccessCommandInput,
    cb: (err: any, data?: DisableAWSServiceAccessCommandOutput) => void
  ): void;
  disableAWSServiceAccess(
    args: DisableAWSServiceAccessCommandInput,
    options: OrganizationsRequestOptions,
    cb: (err: any, data?: DisableAWSServiceAccessCommandOutput) => void
  ): void;

  /**
   * @see {@link DisablePolicyTypeCommand}
   */
  disablePolicyType(
    args: DisablePolicyTypeCommandInput,
    options?: OrganizationsRequestOptions
  ): Promise<DisablePolicyTypeCommandOutput>;
  disablePolicyType(
    args: DisablePolicyTypeCommandInput,
    cb: (err: any, data?: DisablePolicyTypeCommandOutput) => void
  ): void;
  disablePolicyType(
    args: DisablePolicyTypeCommandInput,
    options: OrganizationsRequestOptions,
    cb: (err: any, data?: DisablePolicyTypeCommandOutput) => void
  ): void;

  /**
   * @see {@link EnableAllFeaturesCommand}
   */
  enableAllFeatures(): Promise<EnableAllFeaturesCommandOutput>;
  enableAllFeatures(
    args: EnableAllFeaturesCommandInput,
    options?: OrganizationsRequestOptions
  ): Promise<EnableAllFeaturesCommandOutput>;
  enableAllFeatures(
    args: EnableAllFeaturesCommandInput,
    cb: (err: any, data?: EnableAllFeaturesCommandOutput) => void
  ): void;
  enableAllFeatures(
    args: EnableAllFeaturesCommandInput,
    options: OrganizationsRequestOptions,
    cb: (err: any, data?: EnableAllFeaturesCommandOutput) => void
  ): void;

  /**
   * @see {@link EnableAWSServiceAccessCommand}
   */
  enableAWSServiceAccess(
    args: EnableAWSServiceAccessCommandInput,
    options?: OrganizationsRequestOptions
  ): Promise<EnableAWSServiceAccessCommandOutput>;
  enableAWSServiceAccess(
    args: EnableAWSServiceAccessCommandInput,
    cb: (err: any, data?: EnableAWSServiceAccessCommandOutput) => void
  ): void;
  enableAWSServiceAccess(
    args: EnableAWSServiceAccessCommandInput,
    options: OrganizationsRequestOptions,
    cb: (err: any, data?: EnableAWSServiceAccessCommandOutput) => void
  ): void;

  /**
   * @see {@link EnablePolicyTypeCommand}
   */
  enablePolicyType(
    args: EnablePolicyTypeCommandInput,
    options?: OrganizationsRequestOptions
  ): Promise<EnablePolicyTypeCommandOutput>;
  enablePolicyType(
    args: EnablePolicyTypeCommandInput,
    cb: (err: any, data?: EnablePolicyTypeCommandOutput) => void
  ): void;
  enablePolicyType(
    args: EnablePolicyTypeCommandInput,
    options: OrganizationsRequestOptions,
    cb: (err: any, data?: EnablePolicyTypeCommandOutput) => void
  ): void;

  /**
   * @see {@link InviteAccountToOrganizationCommand}
   */
  inviteAccountToOrganization(
    args: InviteAccountToOrganizationCommandInput,
    options?: OrganizationsRequestOptions
  ): Promise<InviteAccountToOrganizationCommandOutput>;
  inviteAccountToOrganization(
    args: InviteAccountToOrganizationCommandInput,
    cb: (err: any, data?: InviteAccountToOrganizationCommandOutput) => void
  ): void;
  inviteAccountToOrganization(
    args: InviteAccountToOrganizationCommandInput,
    options: OrganizationsRequestOptions,
    cb: (err: any, data?: InviteAccountToOrganizationCommandOutput) => void
  ): void;

  /**
   * @see {@link InviteOrganizationToTransferResponsibilityCommand}
   */
  inviteOrganizationToTransferResponsibility(
    args: InviteOrganizationToTransferResponsibilityCommandInput,
    options?: OrganizationsRequestOptions
  ): Promise<InviteOrganizationToTransferResponsibilityCommandOutput>;
  inviteOrganizationToTransferResponsibility(
    args: InviteOrganizationToTransferResponsibilityCommandInput,
    cb: (err: any, data?: InviteOrganizationToTransferResponsibilityCommandOutput) => void
  ): void;
  inviteOrganizationToTransferResponsibility(
    args: InviteOrganizationToTransferResponsibilityCommandInput,
    options: OrganizationsRequestOptions,
    cb: (err: any, data?: InviteOrganizationToTransferResponsibilityCommandOutput) => void
  ): void;

  /**
   * @see {@link LeaveOrganizationCommand}
   */
  leaveOrganization(): Promise<LeaveOrganizationCommandOutput>;
  leaveOrganization(
    args: LeaveOrganizationCommandInput,
    options?: OrganizationsRequestOptions
  ): Promise<LeaveOrganizationCommandOutput>;
  leaveOrganization(
    args: LeaveOrganizationCommandInput,
    cb: (err: any, data?: LeaveOrganizationCommandOutput) => void
  ): void;
  leaveOrganization(
    args: LeaveOrganizationCommandInput,
    options: OrganizationsRequestOptions,
    cb: (err: any, data?: LeaveOrganizationCommandOutput) => void
  ): void;

  /**
   * @see {@link ListAccountsCommand}
   */
  listAccounts(): Promise<ListAccountsCommandOutput>;
  listAccounts(
    args: ListAccountsCommandInput,
    options?: OrganizationsRequestOptions
  ): Promise<ListAccountsCommandOutput>;
  listAccounts(
    args: ListAccountsCommandInput,
    cb: (err: any, data?: ListAccountsCommandOutput) => void
  ): void;
  listAccounts(
    args: ListAccountsCommandInput,
    options: OrganizationsRequestOptions,
    cb: (err: any, data?: ListAccountsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListAccountsForParentCommand}
   */
  listAccountsForParent(
    args: ListAccountsForParentCommandInput,
    options?: OrganizationsRequestOptions
  ): Promise<ListAccountsForParentCommandOutput>;
  listAccountsForParent(
    args: ListAccountsForParentCommandInput,
    cb: (err: any, data?: ListAccountsForParentCommandOutput) => void
  ): void;
  listAccountsForParent(
    args: ListAccountsForParentCommandInput,
    options: OrganizationsRequestOptions,
    cb: (err: any, data?: ListAccountsForParentCommandOutput) => void
  ): void;

  /**
   * @see {@link ListAccountsWithInvalidEffectivePolicyCommand}
   */
  listAccountsWithInvalidEffectivePolicy(
    args: ListAccountsWithInvalidEffectivePolicyCommandInput,
    options?: OrganizationsRequestOptions
  ): Promise<ListAccountsWithInvalidEffectivePolicyCommandOutput>;
  listAccountsWithInvalidEffectivePolicy(
    args: ListAccountsWithInvalidEffectivePolicyCommandInput,
    cb: (err: any, data?: ListAccountsWithInvalidEffectivePolicyCommandOutput) => void
  ): void;
  listAccountsWithInvalidEffectivePolicy(
    args: ListAccountsWithInvalidEffectivePolicyCommandInput,
    options: OrganizationsRequestOptions,
    cb: (err: any, data?: ListAccountsWithInvalidEffectivePolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link ListAWSServiceAccessForOrganizationCommand}
   */
  listAWSServiceAccessForOrganization(): Promise<ListAWSServiceAccessForOrganizationCommandOutput>;
  listAWSServiceAccessForOrganization(
    args: ListAWSServiceAccessForOrganizationCommandInput,
    options?: OrganizationsRequestOptions
  ): Promise<ListAWSServiceAccessForOrganizationCommandOutput>;
  listAWSServiceAccessForOrganization(
    args: ListAWSServiceAccessForOrganizationCommandInput,
    cb: (err: any, data?: ListAWSServiceAccessForOrganizationCommandOutput) => void
  ): void;
  listAWSServiceAccessForOrganization(
    args: ListAWSServiceAccessForOrganizationCommandInput,
    options: OrganizationsRequestOptions,
    cb: (err: any, data?: ListAWSServiceAccessForOrganizationCommandOutput) => void
  ): void;

  /**
   * @see {@link ListChildrenCommand}
   */
  listChildren(
    args: ListChildrenCommandInput,
    options?: OrganizationsRequestOptions
  ): Promise<ListChildrenCommandOutput>;
  listChildren(
    args: ListChildrenCommandInput,
    cb: (err: any, data?: ListChildrenCommandOutput) => void
  ): void;
  listChildren(
    args: ListChildrenCommandInput,
    options: OrganizationsRequestOptions,
    cb: (err: any, data?: ListChildrenCommandOutput) => void
  ): void;

  /**
   * @see {@link ListCreateAccountStatusCommand}
   */
  listCreateAccountStatus(): Promise<ListCreateAccountStatusCommandOutput>;
  listCreateAccountStatus(
    args: ListCreateAccountStatusCommandInput,
    options?: OrganizationsRequestOptions
  ): Promise<ListCreateAccountStatusCommandOutput>;
  listCreateAccountStatus(
    args: ListCreateAccountStatusCommandInput,
    cb: (err: any, data?: ListCreateAccountStatusCommandOutput) => void
  ): void;
  listCreateAccountStatus(
    args: ListCreateAccountStatusCommandInput,
    options: OrganizationsRequestOptions,
    cb: (err: any, data?: ListCreateAccountStatusCommandOutput) => void
  ): void;

  /**
   * @see {@link ListDelegatedAdministratorsCommand}
   */
  listDelegatedAdministrators(): Promise<ListDelegatedAdministratorsCommandOutput>;
  listDelegatedAdministrators(
    args: ListDelegatedAdministratorsCommandInput,
    options?: OrganizationsRequestOptions
  ): Promise<ListDelegatedAdministratorsCommandOutput>;
  listDelegatedAdministrators(
    args: ListDelegatedAdministratorsCommandInput,
    cb: (err: any, data?: ListDelegatedAdministratorsCommandOutput) => void
  ): void;
  listDelegatedAdministrators(
    args: ListDelegatedAdministratorsCommandInput,
    options: OrganizationsRequestOptions,
    cb: (err: any, data?: ListDelegatedAdministratorsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListDelegatedServicesForAccountCommand}
   */
  listDelegatedServicesForAccount(
    args: ListDelegatedServicesForAccountCommandInput,
    options?: OrganizationsRequestOptions
  ): Promise<ListDelegatedServicesForAccountCommandOutput>;
  listDelegatedServicesForAccount(
    args: ListDelegatedServicesForAccountCommandInput,
    cb: (err: any, data?: ListDelegatedServicesForAccountCommandOutput) => void
  ): void;
  listDelegatedServicesForAccount(
    args: ListDelegatedServicesForAccountCommandInput,
    options: OrganizationsRequestOptions,
    cb: (err: any, data?: ListDelegatedServicesForAccountCommandOutput) => void
  ): void;

  /**
   * @see {@link ListEffectivePolicyValidationErrorsCommand}
   */
  listEffectivePolicyValidationErrors(
    args: ListEffectivePolicyValidationErrorsCommandInput,
    options?: OrganizationsRequestOptions
  ): Promise<ListEffectivePolicyValidationErrorsCommandOutput>;
  listEffectivePolicyValidationErrors(
    args: ListEffectivePolicyValidationErrorsCommandInput,
    cb: (err: any, data?: ListEffectivePolicyValidationErrorsCommandOutput) => void
  ): void;
  listEffectivePolicyValidationErrors(
    args: ListEffectivePolicyValidationErrorsCommandInput,
    options: OrganizationsRequestOptions,
    cb: (err: any, data?: ListEffectivePolicyValidationErrorsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListHandshakesForAccountCommand}
   */
  listHandshakesForAccount(): Promise<ListHandshakesForAccountCommandOutput>;
  listHandshakesForAccount(
    args: ListHandshakesForAccountCommandInput,
    options?: OrganizationsRequestOptions
  ): Promise<ListHandshakesForAccountCommandOutput>;
  listHandshakesForAccount(
    args: ListHandshakesForAccountCommandInput,
    cb: (err: any, data?: ListHandshakesForAccountCommandOutput) => void
  ): void;
  listHandshakesForAccount(
    args: ListHandshakesForAccountCommandInput,
    options: OrganizationsRequestOptions,
    cb: (err: any, data?: ListHandshakesForAccountCommandOutput) => void
  ): void;

  /**
   * @see {@link ListHandshakesForOrganizationCommand}
   */
  listHandshakesForOrganization(): Promise<ListHandshakesForOrganizationCommandOutput>;
  listHandshakesForOrganization(
    args: ListHandshakesForOrganizationCommandInput,
    options?: OrganizationsRequestOptions
  ): Promise<ListHandshakesForOrganizationCommandOutput>;
  listHandshakesForOrganization(
    args: ListHandshakesForOrganizationCommandInput,
    cb: (err: any, data?: ListHandshakesForOrganizationCommandOutput) => void
  ): void;
  listHandshakesForOrganization(
    args: ListHandshakesForOrganizationCommandInput,
    options: OrganizationsRequestOptions,
    cb: (err: any, data?: ListHandshakesForOrganizationCommandOutput) => void
  ): void;

  /**
   * @see {@link ListInboundResponsibilityTransfersCommand}
   */
  listInboundResponsibilityTransfers(
    args: ListInboundResponsibilityTransfersCommandInput,
    options?: OrganizationsRequestOptions
  ): Promise<ListInboundResponsibilityTransfersCommandOutput>;
  listInboundResponsibilityTransfers(
    args: ListInboundResponsibilityTransfersCommandInput,
    cb: (err: any, data?: ListInboundResponsibilityTransfersCommandOutput) => void
  ): void;
  listInboundResponsibilityTransfers(
    args: ListInboundResponsibilityTransfersCommandInput,
    options: OrganizationsRequestOptions,
    cb: (err: any, data?: ListInboundResponsibilityTransfersCommandOutput) => void
  ): void;

  /**
   * @see {@link ListOrganizationalUnitsForParentCommand}
   */
  listOrganizationalUnitsForParent(
    args: ListOrganizationalUnitsForParentCommandInput,
    options?: OrganizationsRequestOptions
  ): Promise<ListOrganizationalUnitsForParentCommandOutput>;
  listOrganizationalUnitsForParent(
    args: ListOrganizationalUnitsForParentCommandInput,
    cb: (err: any, data?: ListOrganizationalUnitsForParentCommandOutput) => void
  ): void;
  listOrganizationalUnitsForParent(
    args: ListOrganizationalUnitsForParentCommandInput,
    options: OrganizationsRequestOptions,
    cb: (err: any, data?: ListOrganizationalUnitsForParentCommandOutput) => void
  ): void;

  /**
   * @see {@link ListOutboundResponsibilityTransfersCommand}
   */
  listOutboundResponsibilityTransfers(
    args: ListOutboundResponsibilityTransfersCommandInput,
    options?: OrganizationsRequestOptions
  ): Promise<ListOutboundResponsibilityTransfersCommandOutput>;
  listOutboundResponsibilityTransfers(
    args: ListOutboundResponsibilityTransfersCommandInput,
    cb: (err: any, data?: ListOutboundResponsibilityTransfersCommandOutput) => void
  ): void;
  listOutboundResponsibilityTransfers(
    args: ListOutboundResponsibilityTransfersCommandInput,
    options: OrganizationsRequestOptions,
    cb: (err: any, data?: ListOutboundResponsibilityTransfersCommandOutput) => void
  ): void;

  /**
   * @see {@link ListParentsCommand}
   */
  listParents(
    args: ListParentsCommandInput,
    options?: OrganizationsRequestOptions
  ): Promise<ListParentsCommandOutput>;
  listParents(
    args: ListParentsCommandInput,
    cb: (err: any, data?: ListParentsCommandOutput) => void
  ): void;
  listParents(
    args: ListParentsCommandInput,
    options: OrganizationsRequestOptions,
    cb: (err: any, data?: ListParentsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListPoliciesCommand}
   */
  listPolicies(
    args: ListPoliciesCommandInput,
    options?: OrganizationsRequestOptions
  ): Promise<ListPoliciesCommandOutput>;
  listPolicies(
    args: ListPoliciesCommandInput,
    cb: (err: any, data?: ListPoliciesCommandOutput) => void
  ): void;
  listPolicies(
    args: ListPoliciesCommandInput,
    options: OrganizationsRequestOptions,
    cb: (err: any, data?: ListPoliciesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListPoliciesForTargetCommand}
   */
  listPoliciesForTarget(
    args: ListPoliciesForTargetCommandInput,
    options?: OrganizationsRequestOptions
  ): Promise<ListPoliciesForTargetCommandOutput>;
  listPoliciesForTarget(
    args: ListPoliciesForTargetCommandInput,
    cb: (err: any, data?: ListPoliciesForTargetCommandOutput) => void
  ): void;
  listPoliciesForTarget(
    args: ListPoliciesForTargetCommandInput,
    options: OrganizationsRequestOptions,
    cb: (err: any, data?: ListPoliciesForTargetCommandOutput) => void
  ): void;

  /**
   * @see {@link ListRootsCommand}
   */
  listRoots(): Promise<ListRootsCommandOutput>;
  listRoots(
    args: ListRootsCommandInput,
    options?: OrganizationsRequestOptions
  ): Promise<ListRootsCommandOutput>;
  listRoots(
    args: ListRootsCommandInput,
    cb: (err: any, data?: ListRootsCommandOutput) => void
  ): void;
  listRoots(
    args: ListRootsCommandInput,
    options: OrganizationsRequestOptions,
    cb: (err: any, data?: ListRootsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListTagsForResourceCommand}
   */
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    options?: OrganizationsRequestOptions
  ): Promise<ListTagsForResourceCommandOutput>;
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    cb: (err: any, data?: ListTagsForResourceCommandOutput) => void
  ): void;
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    options: OrganizationsRequestOptions,
    cb: (err: any, data?: ListTagsForResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link ListTargetsForPolicyCommand}
   */
  listTargetsForPolicy(
    args: ListTargetsForPolicyCommandInput,
    options?: OrganizationsRequestOptions
  ): Promise<ListTargetsForPolicyCommandOutput>;
  listTargetsForPolicy(
    args: ListTargetsForPolicyCommandInput,
    cb: (err: any, data?: ListTargetsForPolicyCommandOutput) => void
  ): void;
  listTargetsForPolicy(
    args: ListTargetsForPolicyCommandInput,
    options: OrganizationsRequestOptions,
    cb: (err: any, data?: ListTargetsForPolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link MoveAccountCommand}
   */
  moveAccount(
    args: MoveAccountCommandInput,
    options?: OrganizationsRequestOptions
  ): Promise<MoveAccountCommandOutput>;
  moveAccount(
    args: MoveAccountCommandInput,
    cb: (err: any, data?: MoveAccountCommandOutput) => void
  ): void;
  moveAccount(
    args: MoveAccountCommandInput,
    options: OrganizationsRequestOptions,
    cb: (err: any, data?: MoveAccountCommandOutput) => void
  ): void;

  /**
   * @see {@link PutResourcePolicyCommand}
   */
  putResourcePolicy(
    args: PutResourcePolicyCommandInput,
    options?: OrganizationsRequestOptions
  ): Promise<PutResourcePolicyCommandOutput>;
  putResourcePolicy(
    args: PutResourcePolicyCommandInput,
    cb: (err: any, data?: PutResourcePolicyCommandOutput) => void
  ): void;
  putResourcePolicy(
    args: PutResourcePolicyCommandInput,
    options: OrganizationsRequestOptions,
    cb: (err: any, data?: PutResourcePolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link RegisterDelegatedAdministratorCommand}
   */
  registerDelegatedAdministrator(
    args: RegisterDelegatedAdministratorCommandInput,
    options?: OrganizationsRequestOptions
  ): Promise<RegisterDelegatedAdministratorCommandOutput>;
  registerDelegatedAdministrator(
    args: RegisterDelegatedAdministratorCommandInput,
    cb: (err: any, data?: RegisterDelegatedAdministratorCommandOutput) => void
  ): void;
  registerDelegatedAdministrator(
    args: RegisterDelegatedAdministratorCommandInput,
    options: OrganizationsRequestOptions,
    cb: (err: any, data?: RegisterDelegatedAdministratorCommandOutput) => void
  ): void;

  /**
   * @see {@link RemoveAccountFromOrganizationCommand}
   */
  removeAccountFromOrganization(
    args: RemoveAccountFromOrganizationCommandInput,
    options?: OrganizationsRequestOptions
  ): Promise<RemoveAccountFromOrganizationCommandOutput>;
  removeAccountFromOrganization(
    args: RemoveAccountFromOrganizationCommandInput,
    cb: (err: any, data?: RemoveAccountFromOrganizationCommandOutput) => void
  ): void;
  removeAccountFromOrganization(
    args: RemoveAccountFromOrganizationCommandInput,
    options: OrganizationsRequestOptions,
    cb: (err: any, data?: RemoveAccountFromOrganizationCommandOutput) => void
  ): void;

  /**
   * @see {@link ResendOneTimePasscodeCommand}
   */
  resendOneTimePasscode(
    args: ResendOneTimePasscodeCommandInput,
    options?: OrganizationsRequestOptions
  ): Promise<ResendOneTimePasscodeCommandOutput>;
  resendOneTimePasscode(
    args: ResendOneTimePasscodeCommandInput,
    cb: (err: any, data?: ResendOneTimePasscodeCommandOutput) => void
  ): void;
  resendOneTimePasscode(
    args: ResendOneTimePasscodeCommandInput,
    options: OrganizationsRequestOptions,
    cb: (err: any, data?: ResendOneTimePasscodeCommandOutput) => void
  ): void;

  /**
   * @see {@link TagResourceCommand}
   */
  tagResource(
    args: TagResourceCommandInput,
    options?: OrganizationsRequestOptions
  ): Promise<TagResourceCommandOutput>;
  tagResource(
    args: TagResourceCommandInput,
    cb: (err: any, data?: TagResourceCommandOutput) => void
  ): void;
  tagResource(
    args: TagResourceCommandInput,
    options: OrganizationsRequestOptions,
    cb: (err: any, data?: TagResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link TerminateResponsibilityTransferCommand}
   */
  terminateResponsibilityTransfer(
    args: TerminateResponsibilityTransferCommandInput,
    options?: OrganizationsRequestOptions
  ): Promise<TerminateResponsibilityTransferCommandOutput>;
  terminateResponsibilityTransfer(
    args: TerminateResponsibilityTransferCommandInput,
    cb: (err: any, data?: TerminateResponsibilityTransferCommandOutput) => void
  ): void;
  terminateResponsibilityTransfer(
    args: TerminateResponsibilityTransferCommandInput,
    options: OrganizationsRequestOptions,
    cb: (err: any, data?: TerminateResponsibilityTransferCommandOutput) => void
  ): void;

  /**
   * @see {@link UntagResourceCommand}
   */
  untagResource(
    args: UntagResourceCommandInput,
    options?: OrganizationsRequestOptions
  ): Promise<UntagResourceCommandOutput>;
  untagResource(
    args: UntagResourceCommandInput,
    cb: (err: any, data?: UntagResourceCommandOutput) => void
  ): void;
  untagResource(
    args: UntagResourceCommandInput,
    options: OrganizationsRequestOptions,
    cb: (err: any, data?: UntagResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateOrganizationalUnitCommand}
   */
  updateOrganizationalUnit(
    args: UpdateOrganizationalUnitCommandInput,
    options?: OrganizationsRequestOptions
  ): Promise<UpdateOrganizationalUnitCommandOutput>;
  updateOrganizationalUnit(
    args: UpdateOrganizationalUnitCommandInput,
    cb: (err: any, data?: UpdateOrganizationalUnitCommandOutput) => void
  ): void;
  updateOrganizationalUnit(
    args: UpdateOrganizationalUnitCommandInput,
    options: OrganizationsRequestOptions,
    cb: (err: any, data?: UpdateOrganizationalUnitCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdatePolicyCommand}
   */
  updatePolicy(
    args: UpdatePolicyCommandInput,
    options?: OrganizationsRequestOptions
  ): Promise<UpdatePolicyCommandOutput>;
  updatePolicy(
    args: UpdatePolicyCommandInput,
    cb: (err: any, data?: UpdatePolicyCommandOutput) => void
  ): void;
  updatePolicy(
    args: UpdatePolicyCommandInput,
    options: OrganizationsRequestOptions,
    cb: (err: any, data?: UpdatePolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateResponsibilityTransferCommand}
   */
  updateResponsibilityTransfer(
    args: UpdateResponsibilityTransferCommandInput,
    options?: OrganizationsRequestOptions
  ): Promise<UpdateResponsibilityTransferCommandOutput>;
  updateResponsibilityTransfer(
    args: UpdateResponsibilityTransferCommandInput,
    cb: (err: any, data?: UpdateResponsibilityTransferCommandOutput) => void
  ): void;
  updateResponsibilityTransfer(
    args: UpdateResponsibilityTransferCommandInput,
    options: OrganizationsRequestOptions,
    cb: (err: any, data?: UpdateResponsibilityTransferCommandOutput) => void
  ): void;

  /**
   * @see {@link ListAccountsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListAccountsCommandOutput}.
   */
  paginateListAccounts(
    args?: ListAccountsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<ListAccountsCommandOutput>;

  /**
   * @see {@link ListAccountsForParentCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListAccountsForParentCommandOutput}.
   */
  paginateListAccountsForParent(
    args: ListAccountsForParentCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<ListAccountsForParentCommandOutput>;

  /**
   * @see {@link ListAccountsWithInvalidEffectivePolicyCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListAccountsWithInvalidEffectivePolicyCommandOutput}.
   */
  paginateListAccountsWithInvalidEffectivePolicy(
    args: ListAccountsWithInvalidEffectivePolicyCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<ListAccountsWithInvalidEffectivePolicyCommandOutput>;

  /**
   * @see {@link ListAWSServiceAccessForOrganizationCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListAWSServiceAccessForOrganizationCommandOutput}.
   */
  paginateListAWSServiceAccessForOrganization(
    args?: ListAWSServiceAccessForOrganizationCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<ListAWSServiceAccessForOrganizationCommandOutput>;

  /**
   * @see {@link ListChildrenCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListChildrenCommandOutput}.
   */
  paginateListChildren(
    args: ListChildrenCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<ListChildrenCommandOutput>;

  /**
   * @see {@link ListCreateAccountStatusCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListCreateAccountStatusCommandOutput}.
   */
  paginateListCreateAccountStatus(
    args?: ListCreateAccountStatusCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<ListCreateAccountStatusCommandOutput>;

  /**
   * @see {@link ListDelegatedAdministratorsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListDelegatedAdministratorsCommandOutput}.
   */
  paginateListDelegatedAdministrators(
    args?: ListDelegatedAdministratorsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<ListDelegatedAdministratorsCommandOutput>;

  /**
   * @see {@link ListDelegatedServicesForAccountCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListDelegatedServicesForAccountCommandOutput}.
   */
  paginateListDelegatedServicesForAccount(
    args: ListDelegatedServicesForAccountCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<ListDelegatedServicesForAccountCommandOutput>;

  /**
   * @see {@link ListEffectivePolicyValidationErrorsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListEffectivePolicyValidationErrorsCommandOutput}.
   */
  paginateListEffectivePolicyValidationErrors(
    args: ListEffectivePolicyValidationErrorsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<ListEffectivePolicyValidationErrorsCommandOutput>;

  /**
   * @see {@link ListHandshakesForAccountCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListHandshakesForAccountCommandOutput}.
   */
  paginateListHandshakesForAccount(
    args?: ListHandshakesForAccountCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<ListHandshakesForAccountCommandOutput>;

  /**
   * @see {@link ListHandshakesForOrganizationCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListHandshakesForOrganizationCommandOutput}.
   */
  paginateListHandshakesForOrganization(
    args?: ListHandshakesForOrganizationCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<ListHandshakesForOrganizationCommandOutput>;

  /**
   * @see {@link ListOrganizationalUnitsForParentCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListOrganizationalUnitsForParentCommandOutput}.
   */
  paginateListOrganizationalUnitsForParent(
    args: ListOrganizationalUnitsForParentCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<ListOrganizationalUnitsForParentCommandOutput>;

  /**
   * @see {@link ListParentsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListParentsCommandOutput}.
   */
  paginateListParents(
    args: ListParentsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<ListParentsCommandOutput>;

  /**
   * @see {@link ListPoliciesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListPoliciesCommandOutput}.
   */
  paginateListPolicies(
    args: ListPoliciesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<ListPoliciesCommandOutput>;

  /**
   * @see {@link ListPoliciesForTargetCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListPoliciesForTargetCommandOutput}.
   */
  paginateListPoliciesForTarget(
    args: ListPoliciesForTargetCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<ListPoliciesForTargetCommandOutput>;

  /**
   * @see {@link ListRootsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListRootsCommandOutput}.
   */
  paginateListRoots(
    args?: ListRootsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<ListRootsCommandOutput>;

  /**
   * @see {@link ListTagsForResourceCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListTagsForResourceCommandOutput}.
   */
  paginateListTagsForResource(
    args: ListTagsForResourceCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<ListTagsForResourceCommandOutput>;

  /**
   * @see {@link ListTargetsForPolicyCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListTargetsForPolicyCommandOutput}.
   */
  paginateListTargetsForPolicy(
    args: ListTargetsForPolicyCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<ListTargetsForPolicyCommandOutput>;
}

/**
 * <p>Organizations is a web service that enables you to consolidate your multiple
 *             Amazon Web Services accounts into an <i>organization</i> and centrally manage your
 *             accounts and their resources.</p>
 *          <p>This guide provides descriptions of the Organizations API. For more
 *             information about using this service, see the <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_introduction.html">Organizations User Guide</a>.</p>
 *          <p>
 *             <b>API version</b>
 *          </p>
 *          <p>This version of the Organizations API Reference documents the Organizations API version
 *             2016-11-28.</p>
 *          <note>
 *             <p>As an alternative to using the API directly, you can use one of the Amazon Web Services SDKs,
 *                 which consist of libraries and sample code for various programming languages and
 *                 platforms (Java, Ruby, .NET, iOS, Android, and more). The SDKs provide a convenient
 *                 way to create programmatic access to Organizations. For example, the SDKs take care of
 *                 cryptographically signing requests, managing errors, and retrying requests
 *                 automatically. For more information about the Amazon Web Services SDKs, including how to download
 *                 and install them, see <a href="http://aws.amazon.com/tools/">Tools for Amazon Web
 *                     Services</a>.</p>
 *          </note>
 *          <p>We recommend that you use the Amazon Web Services SDKs to make programmatic API calls to Organizations.
 *             However, you also can use the Organizations Query API to make direct calls to the Organizations web
 *             service. To learn more about the Organizations Query API, see <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_query-requests.html">Calling the API by making HTTP Query
 *                 requests</a> in the <i>Organizations User Guide</i>. Organizations supports GET and
 *             POST requests for all actions. That is, the API doesn't require you to use GET for some
 *             actions and POST for others. However, GET requests are subject to the limitation size of
 *             a URL. Therefore, for operations that require larger sizes, use a POST request.</p>
 *          <p>
 *             <b>Signing requests</b>
 *          </p>
 *          <p>When you send HTTP requests to Amazon Web Services, sign the requests so that Amazon Web Services can identify
 *             who sent them. You sign requests with your Amazon Web Services access key, which consists of an access
 *             key ID and a secret access key. We strongly recommend that you don't create an access
 *             key for your root account. Anyone who has the access key for your root account has
 *             unrestricted access to all the resources in your account. Instead, create an access key
 *             for an IAM user that has administrative permissions. As another option, use Amazon Web Services
 *             Security Token Service (Amazon Web Services STS) to generate temporary security credentials, and use
 *             those credentials to sign requests.</p>
 *          <p>To sign requests, we recommend that you use <a href="https://docs.aws.amazon.com/general/latest/gr/signature-version-4.html">Signature Version 4</a>. If you
 *             have an existing application that uses Signature Version 2, you don't have to update it
 *             to use Signature Version 4. However, some operations now require Signature Version 4.
 *             The documentation for operations that require version 4 indicate this
 *             requirement.</p>
 *          <p>When you use the Command Line Interface (CLI) or one of the Amazon Web Services SDKs to make requests to
 *             Amazon Web Services, these tools automatically sign the requests for you with the access key that you
 *             specify when you configure the tools.</p>
 *          <p>In this release, each organization can have only one root.</p>
 *          <p>
 *             <b>Support and feedback for Organizations</b>
 *          </p>
 *          <p>We welcome your feedback. You can post your feedback and questions in the <a href="https://forums.aws.amazon.com/forum.jspa?forumID=219">Organizations support
 *                 forum</a>. For more information about the Amazon Web Services Support forums, see <a href="https://forums.aws.amazon.com/help.jspa">Forums Help</a>.</p>
 *          <p>
 *             <b>Endpoint to call When using the CLI or the Amazon Web Services
 *                 SDK</b>
 *          </p>
 *          <p>For the current release of Organizations, specify the <code>us-east-1</code> region
 *             for all Amazon Web Services API and CLI calls made from the commercial Amazon Web Services Regions outside of
 *             China. If calling from one of the Amazon Web Services Regions in China, then specify
 *                 <code>cn-northwest-1</code>. You can do this in the CLI by using these parameters
 *             and commands:</p>
 *          <ul>
 *             <li>
 *                <p>Use the following parameter with each command to specify both the endpoint and
 *                     its region:</p>
 *                <p>
 *                   <code>--endpoint-url https://organizations.us-east-1.amazonaws.com</code>
 *                   <i>(from commercial Amazon Web Services Regions outside of China)</i>
 *                </p>
 *                <p>or</p>
 *                <p>
 *                   <code>--endpoint-url
 *                         https://organizations.cn-northwest-1.amazonaws.com.cn</code>
 *                   <i>(from Amazon Web Services Regions in China)</i>
 *                </p>
 *             </li>
 *             <li>
 *                <p>Use the default endpoint, but configure your default region with this
 *                     command:</p>
 *                <p>
 *                   <code>aws configure set default.region us-east-1</code>
 *                   <i>(from commercial Amazon Web Services Regions outside of China)</i>
 *                </p>
 *                <p>or</p>
 *                <p>
 *                   <code>aws configure set default.region cn-northwest-1</code>
 *                   <i>(from Amazon Web Services Regions in China)</i>
 *                </p>
 *             </li>
 *             <li>
 *                <p>Use the following parameter with each command to specify the endpoint:</p>
 *                <p>
 *                   <code>--region us-east-1</code>
 *                   <i>(from commercial Amazon Web Services Regions outside of China)</i>
 *                </p>
 *                <p>or</p>
 *                <p>
 *                   <code>--region cn-northwest-1</code>
 *                   <i>(from Amazon Web Services Regions in China)</i>
 *                </p>
 *             </li>
 *          </ul>
 *          <p>
 *             <b>How examples are presented</b>
 *          </p>
 *          <p>The JSON returned by the Organizations service as response to your requests arrives as a
 *             single long string without line breaks or formatting whitespace. The examples in this
 *             guide include both line breaks and whitespace to improve readability. When example input
 *             parameters also would result in long strings that would extend beyond the screen, we
 *             insert line breaks to enhance readability. Always submit the input as a single JSON text
 *             string.</p>
 *          <p>
 *             <b>Recording API Requests</b>
 *          </p>
 *          <p>Organizations supports CloudTrail, a service that records Amazon Web Services API calls for your
 *             Amazon Web Services account and delivers log files to an Amazon S3 bucket. By using information collected
 *             by CloudTrail, you can determine which requests the Organizations service received, who made the
 *             request and when, and so on. For more about Organizations and its support for CloudTrail, see
 *                 <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_security_incident-response.html#orgs_cloudtrail-integration">Logging
 *                 Organizations API calls with CloudTrail</a> in the
 *             <i>Organizations User Guide</i>. To learn more about CloudTrail, including how to turn it
 *             on and find your log files, see the <a href="https://docs.aws.amazon.com/awscloudtrail/latest/userguide/what_is_cloud_trail_top_level.html">CloudTrail User Guide</a>.</p>
 * @public
 */
export class Organizations extends OrganizationsClient implements Organizations {}
createAggregatedClient(commands, Organizations, { paginators });
