// smithy-typescript generated code
import { type WaiterResult, createAggregatedClient } from "@smithy/core/client";
import type {
  HttpHandlerOptions as __HttpHandlerOptions,
  ItemsPaginator,
  MetricsRecorder as __MetricsRecorder,
  PaginationConfiguration,
  Paginator,
  WaiterConfiguration,
} from "@smithy/types";

import {
  type AcceptDelegationRequestCommandInput,
  type AcceptDelegationRequestCommandOutput,
  AcceptDelegationRequestCommand,
} from "./commands/AcceptDelegationRequestCommand";
import {
  type AcquireRoleCommandInput,
  type AcquireRoleCommandOutput,
  AcquireRoleCommand,
} from "./commands/AcquireRoleCommand";
import {
  type AddClientIDToOpenIDConnectProviderCommandInput,
  type AddClientIDToOpenIDConnectProviderCommandOutput,
  AddClientIDToOpenIDConnectProviderCommand,
} from "./commands/AddClientIDToOpenIDConnectProviderCommand";
import {
  type AddRoleToInstanceProfileCommandInput,
  type AddRoleToInstanceProfileCommandOutput,
  AddRoleToInstanceProfileCommand,
} from "./commands/AddRoleToInstanceProfileCommand";
import {
  type AddUserToGroupCommandInput,
  type AddUserToGroupCommandOutput,
  AddUserToGroupCommand,
} from "./commands/AddUserToGroupCommand";
import {
  type AssociateDelegationRequestCommandInput,
  type AssociateDelegationRequestCommandOutput,
  AssociateDelegationRequestCommand,
} from "./commands/AssociateDelegationRequestCommand";
import {
  type AttachGroupPolicyCommandInput,
  type AttachGroupPolicyCommandOutput,
  AttachGroupPolicyCommand,
} from "./commands/AttachGroupPolicyCommand";
import {
  type AttachRolePolicyCommandInput,
  type AttachRolePolicyCommandOutput,
  AttachRolePolicyCommand,
} from "./commands/AttachRolePolicyCommand";
import {
  type AttachUserPolicyCommandInput,
  type AttachUserPolicyCommandOutput,
  AttachUserPolicyCommand,
} from "./commands/AttachUserPolicyCommand";
import {
  type ChangePasswordCommandInput,
  type ChangePasswordCommandOutput,
  ChangePasswordCommand,
} from "./commands/ChangePasswordCommand";
import {
  type CreateAccessKeyCommandInput,
  type CreateAccessKeyCommandOutput,
  CreateAccessKeyCommand,
} from "./commands/CreateAccessKeyCommand";
import {
  type CreateAccountAliasCommandInput,
  type CreateAccountAliasCommandOutput,
  CreateAccountAliasCommand,
} from "./commands/CreateAccountAliasCommand";
import {
  type CreateDelegationRequestCommandInput,
  type CreateDelegationRequestCommandOutput,
  CreateDelegationRequestCommand,
} from "./commands/CreateDelegationRequestCommand";
import {
  type CreateGroupCommandInput,
  type CreateGroupCommandOutput,
  CreateGroupCommand,
} from "./commands/CreateGroupCommand";
import {
  type CreateInstanceProfileCommandInput,
  type CreateInstanceProfileCommandOutput,
  CreateInstanceProfileCommand,
} from "./commands/CreateInstanceProfileCommand";
import {
  type CreateLoginProfileCommandInput,
  type CreateLoginProfileCommandOutput,
  CreateLoginProfileCommand,
} from "./commands/CreateLoginProfileCommand";
import {
  type CreateOpenIDConnectProviderCommandInput,
  type CreateOpenIDConnectProviderCommandOutput,
  CreateOpenIDConnectProviderCommand,
} from "./commands/CreateOpenIDConnectProviderCommand";
import {
  type CreatePolicyCommandInput,
  type CreatePolicyCommandOutput,
  CreatePolicyCommand,
} from "./commands/CreatePolicyCommand";
import {
  type CreatePolicyVersionCommandInput,
  type CreatePolicyVersionCommandOutput,
  CreatePolicyVersionCommand,
} from "./commands/CreatePolicyVersionCommand";
import {
  type CreateRoleCommandInput,
  type CreateRoleCommandOutput,
  CreateRoleCommand,
} from "./commands/CreateRoleCommand";
import {
  type CreateSAMLProviderCommandInput,
  type CreateSAMLProviderCommandOutput,
  CreateSAMLProviderCommand,
} from "./commands/CreateSAMLProviderCommand";
import {
  type CreateServiceLinkedRoleCommandInput,
  type CreateServiceLinkedRoleCommandOutput,
  CreateServiceLinkedRoleCommand,
} from "./commands/CreateServiceLinkedRoleCommand";
import {
  type CreateServiceSpecificCredentialCommandInput,
  type CreateServiceSpecificCredentialCommandOutput,
  CreateServiceSpecificCredentialCommand,
} from "./commands/CreateServiceSpecificCredentialCommand";
import {
  type CreateUserCommandInput,
  type CreateUserCommandOutput,
  CreateUserCommand,
} from "./commands/CreateUserCommand";
import {
  type CreateVirtualMFADeviceCommandInput,
  type CreateVirtualMFADeviceCommandOutput,
  CreateVirtualMFADeviceCommand,
} from "./commands/CreateVirtualMFADeviceCommand";
import {
  type CreateWorkloadIdentityProviderCommandInput,
  type CreateWorkloadIdentityProviderCommandOutput,
  CreateWorkloadIdentityProviderCommand,
} from "./commands/CreateWorkloadIdentityProviderCommand";
import {
  type CreateWorkloadIdentityProviderOutboundSignerCommandInput,
  type CreateWorkloadIdentityProviderOutboundSignerCommandOutput,
  CreateWorkloadIdentityProviderOutboundSignerCommand,
} from "./commands/CreateWorkloadIdentityProviderOutboundSignerCommand";
import {
  type CreateWorkloadIdentityTemplateCommandInput,
  type CreateWorkloadIdentityTemplateCommandOutput,
  CreateWorkloadIdentityTemplateCommand,
} from "./commands/CreateWorkloadIdentityTemplateCommand";
import {
  type DeactivateMFADeviceCommandInput,
  type DeactivateMFADeviceCommandOutput,
  DeactivateMFADeviceCommand,
} from "./commands/DeactivateMFADeviceCommand";
import {
  type DeleteAccessKeyCommandInput,
  type DeleteAccessKeyCommandOutput,
  DeleteAccessKeyCommand,
} from "./commands/DeleteAccessKeyCommand";
import {
  type DeleteAccountAliasCommandInput,
  type DeleteAccountAliasCommandOutput,
  DeleteAccountAliasCommand,
} from "./commands/DeleteAccountAliasCommand";
import {
  type DeleteAccountPasswordPolicyCommandInput,
  type DeleteAccountPasswordPolicyCommandOutput,
  DeleteAccountPasswordPolicyCommand,
} from "./commands/DeleteAccountPasswordPolicyCommand";
import {
  type DeleteGroupCommandInput,
  type DeleteGroupCommandOutput,
  DeleteGroupCommand,
} from "./commands/DeleteGroupCommand";
import {
  type DeleteGroupPolicyCommandInput,
  type DeleteGroupPolicyCommandOutput,
  DeleteGroupPolicyCommand,
} from "./commands/DeleteGroupPolicyCommand";
import {
  type DeleteInstanceProfileCommandInput,
  type DeleteInstanceProfileCommandOutput,
  DeleteInstanceProfileCommand,
} from "./commands/DeleteInstanceProfileCommand";
import {
  type DeleteLoginProfileCommandInput,
  type DeleteLoginProfileCommandOutput,
  DeleteLoginProfileCommand,
} from "./commands/DeleteLoginProfileCommand";
import {
  type DeleteOpenIDConnectProviderCommandInput,
  type DeleteOpenIDConnectProviderCommandOutput,
  DeleteOpenIDConnectProviderCommand,
} from "./commands/DeleteOpenIDConnectProviderCommand";
import {
  type DeletePolicyCommandInput,
  type DeletePolicyCommandOutput,
  DeletePolicyCommand,
} from "./commands/DeletePolicyCommand";
import {
  type DeletePolicyVersionCommandInput,
  type DeletePolicyVersionCommandOutput,
  DeletePolicyVersionCommand,
} from "./commands/DeletePolicyVersionCommand";
import {
  type DeleteRoleCommandInput,
  type DeleteRoleCommandOutput,
  DeleteRoleCommand,
} from "./commands/DeleteRoleCommand";
import {
  type DeleteRolePermissionsBoundaryCommandInput,
  type DeleteRolePermissionsBoundaryCommandOutput,
  DeleteRolePermissionsBoundaryCommand,
} from "./commands/DeleteRolePermissionsBoundaryCommand";
import {
  type DeleteRolePolicyCommandInput,
  type DeleteRolePolicyCommandOutput,
  DeleteRolePolicyCommand,
} from "./commands/DeleteRolePolicyCommand";
import {
  type DeleteSAMLProviderCommandInput,
  type DeleteSAMLProviderCommandOutput,
  DeleteSAMLProviderCommand,
} from "./commands/DeleteSAMLProviderCommand";
import {
  type DeleteServerCertificateCommandInput,
  type DeleteServerCertificateCommandOutput,
  DeleteServerCertificateCommand,
} from "./commands/DeleteServerCertificateCommand";
import {
  type DeleteServiceLinkedRoleCommandInput,
  type DeleteServiceLinkedRoleCommandOutput,
  DeleteServiceLinkedRoleCommand,
} from "./commands/DeleteServiceLinkedRoleCommand";
import {
  type DeleteServiceSpecificCredentialCommandInput,
  type DeleteServiceSpecificCredentialCommandOutput,
  DeleteServiceSpecificCredentialCommand,
} from "./commands/DeleteServiceSpecificCredentialCommand";
import {
  type DeleteSigningCertificateCommandInput,
  type DeleteSigningCertificateCommandOutput,
  DeleteSigningCertificateCommand,
} from "./commands/DeleteSigningCertificateCommand";
import {
  type DeleteSSHPublicKeyCommandInput,
  type DeleteSSHPublicKeyCommandOutput,
  DeleteSSHPublicKeyCommand,
} from "./commands/DeleteSSHPublicKeyCommand";
import {
  type DeleteUserCommandInput,
  type DeleteUserCommandOutput,
  DeleteUserCommand,
} from "./commands/DeleteUserCommand";
import {
  type DeleteUserPermissionsBoundaryCommandInput,
  type DeleteUserPermissionsBoundaryCommandOutput,
  DeleteUserPermissionsBoundaryCommand,
} from "./commands/DeleteUserPermissionsBoundaryCommand";
import {
  type DeleteUserPolicyCommandInput,
  type DeleteUserPolicyCommandOutput,
  DeleteUserPolicyCommand,
} from "./commands/DeleteUserPolicyCommand";
import {
  type DeleteVirtualMFADeviceCommandInput,
  type DeleteVirtualMFADeviceCommandOutput,
  DeleteVirtualMFADeviceCommand,
} from "./commands/DeleteVirtualMFADeviceCommand";
import {
  type DeleteWorkloadIdentityProviderCommandInput,
  type DeleteWorkloadIdentityProviderCommandOutput,
  DeleteWorkloadIdentityProviderCommand,
} from "./commands/DeleteWorkloadIdentityProviderCommand";
import {
  type DeleteWorkloadIdentityProviderOutboundSignerCommandInput,
  type DeleteWorkloadIdentityProviderOutboundSignerCommandOutput,
  DeleteWorkloadIdentityProviderOutboundSignerCommand,
} from "./commands/DeleteWorkloadIdentityProviderOutboundSignerCommand";
import {
  type DeleteWorkloadIdentityProviderResourcePolicyCommandInput,
  type DeleteWorkloadIdentityProviderResourcePolicyCommandOutput,
  DeleteWorkloadIdentityProviderResourcePolicyCommand,
} from "./commands/DeleteWorkloadIdentityProviderResourcePolicyCommand";
import {
  type DeleteWorkloadIdentityTemplateAttestationPolicyCommandInput,
  type DeleteWorkloadIdentityTemplateAttestationPolicyCommandOutput,
  DeleteWorkloadIdentityTemplateAttestationPolicyCommand,
} from "./commands/DeleteWorkloadIdentityTemplateAttestationPolicyCommand";
import {
  type DeleteWorkloadIdentityTemplateCommandInput,
  type DeleteWorkloadIdentityTemplateCommandOutput,
  DeleteWorkloadIdentityTemplateCommand,
} from "./commands/DeleteWorkloadIdentityTemplateCommand";
import {
  type DetachGroupPolicyCommandInput,
  type DetachGroupPolicyCommandOutput,
  DetachGroupPolicyCommand,
} from "./commands/DetachGroupPolicyCommand";
import {
  type DetachRolePolicyCommandInput,
  type DetachRolePolicyCommandOutput,
  DetachRolePolicyCommand,
} from "./commands/DetachRolePolicyCommand";
import {
  type DetachUserPolicyCommandInput,
  type DetachUserPolicyCommandOutput,
  DetachUserPolicyCommand,
} from "./commands/DetachUserPolicyCommand";
import {
  type DisableOrganizationLevelResourcesCommandInput,
  type DisableOrganizationLevelResourcesCommandOutput,
  DisableOrganizationLevelResourcesCommand,
} from "./commands/DisableOrganizationLevelResourcesCommand";
import {
  type DisableOrganizationsRootCredentialsManagementCommandInput,
  type DisableOrganizationsRootCredentialsManagementCommandOutput,
  DisableOrganizationsRootCredentialsManagementCommand,
} from "./commands/DisableOrganizationsRootCredentialsManagementCommand";
import {
  type DisableOrganizationsRootSessionsCommandInput,
  type DisableOrganizationsRootSessionsCommandOutput,
  DisableOrganizationsRootSessionsCommand,
} from "./commands/DisableOrganizationsRootSessionsCommand";
import {
  type DisableOutboundWebIdentityFederationCommandInput,
  type DisableOutboundWebIdentityFederationCommandOutput,
  DisableOutboundWebIdentityFederationCommand,
} from "./commands/DisableOutboundWebIdentityFederationCommand";
import {
  type DisableWorkloadIdentityProviderOutboundSignerCommandInput,
  type DisableWorkloadIdentityProviderOutboundSignerCommandOutput,
  DisableWorkloadIdentityProviderOutboundSignerCommand,
} from "./commands/DisableWorkloadIdentityProviderOutboundSignerCommand";
import {
  type EnableMFADeviceCommandInput,
  type EnableMFADeviceCommandOutput,
  EnableMFADeviceCommand,
} from "./commands/EnableMFADeviceCommand";
import {
  type EnableOrganizationLevelResourcesCommandInput,
  type EnableOrganizationLevelResourcesCommandOutput,
  EnableOrganizationLevelResourcesCommand,
} from "./commands/EnableOrganizationLevelResourcesCommand";
import {
  type EnableOrganizationsRootCredentialsManagementCommandInput,
  type EnableOrganizationsRootCredentialsManagementCommandOutput,
  EnableOrganizationsRootCredentialsManagementCommand,
} from "./commands/EnableOrganizationsRootCredentialsManagementCommand";
import {
  type EnableOrganizationsRootSessionsCommandInput,
  type EnableOrganizationsRootSessionsCommandOutput,
  EnableOrganizationsRootSessionsCommand,
} from "./commands/EnableOrganizationsRootSessionsCommand";
import {
  type EnableOutboundWebIdentityFederationCommandInput,
  type EnableOutboundWebIdentityFederationCommandOutput,
  EnableOutboundWebIdentityFederationCommand,
} from "./commands/EnableOutboundWebIdentityFederationCommand";
import {
  type EnableWorkloadIdentityProviderOutboundSignerCommandInput,
  type EnableWorkloadIdentityProviderOutboundSignerCommandOutput,
  EnableWorkloadIdentityProviderOutboundSignerCommand,
} from "./commands/EnableWorkloadIdentityProviderOutboundSignerCommand";
import {
  type GenerateCredentialReportCommandInput,
  type GenerateCredentialReportCommandOutput,
  GenerateCredentialReportCommand,
} from "./commands/GenerateCredentialReportCommand";
import {
  type GenerateOrganizationsAccessReportCommandInput,
  type GenerateOrganizationsAccessReportCommandOutput,
  GenerateOrganizationsAccessReportCommand,
} from "./commands/GenerateOrganizationsAccessReportCommand";
import {
  type GenerateServiceLastAccessedDetailsCommandInput,
  type GenerateServiceLastAccessedDetailsCommandOutput,
  GenerateServiceLastAccessedDetailsCommand,
} from "./commands/GenerateServiceLastAccessedDetailsCommand";
import {
  type GetAccessKeyLastUsedCommandInput,
  type GetAccessKeyLastUsedCommandOutput,
  GetAccessKeyLastUsedCommand,
} from "./commands/GetAccessKeyLastUsedCommand";
import {
  type GetAccountAuthorizationDetailsCommandInput,
  type GetAccountAuthorizationDetailsCommandOutput,
  GetAccountAuthorizationDetailsCommand,
} from "./commands/GetAccountAuthorizationDetailsCommand";
import {
  type GetAccountPasswordPolicyCommandInput,
  type GetAccountPasswordPolicyCommandOutput,
  GetAccountPasswordPolicyCommand,
} from "./commands/GetAccountPasswordPolicyCommand";
import {
  type GetAccountPropertiesCommandInput,
  type GetAccountPropertiesCommandOutput,
  GetAccountPropertiesCommand,
} from "./commands/GetAccountPropertiesCommand";
import {
  type GetAccountSummaryCommandInput,
  type GetAccountSummaryCommandOutput,
  GetAccountSummaryCommand,
} from "./commands/GetAccountSummaryCommand";
import {
  type GetContextKeysForCustomPolicyCommandInput,
  type GetContextKeysForCustomPolicyCommandOutput,
  GetContextKeysForCustomPolicyCommand,
} from "./commands/GetContextKeysForCustomPolicyCommand";
import {
  type GetContextKeysForPrincipalPolicyCommandInput,
  type GetContextKeysForPrincipalPolicyCommandOutput,
  GetContextKeysForPrincipalPolicyCommand,
} from "./commands/GetContextKeysForPrincipalPolicyCommand";
import {
  type GetCredentialReportCommandInput,
  type GetCredentialReportCommandOutput,
  GetCredentialReportCommand,
} from "./commands/GetCredentialReportCommand";
import {
  type GetDelegationRequestCommandInput,
  type GetDelegationRequestCommandOutput,
  GetDelegationRequestCommand,
} from "./commands/GetDelegationRequestCommand";
import { type GetGroupCommandInput, type GetGroupCommandOutput, GetGroupCommand } from "./commands/GetGroupCommand";
import {
  type GetGroupPolicyCommandInput,
  type GetGroupPolicyCommandOutput,
  GetGroupPolicyCommand,
} from "./commands/GetGroupPolicyCommand";
import {
  type GetHumanReadableSummaryCommandInput,
  type GetHumanReadableSummaryCommandOutput,
  GetHumanReadableSummaryCommand,
} from "./commands/GetHumanReadableSummaryCommand";
import {
  type GetInstanceProfileCommandInput,
  type GetInstanceProfileCommandOutput,
  GetInstanceProfileCommand,
} from "./commands/GetInstanceProfileCommand";
import {
  type GetLoginProfileCommandInput,
  type GetLoginProfileCommandOutput,
  GetLoginProfileCommand,
} from "./commands/GetLoginProfileCommand";
import {
  type GetMFADeviceCommandInput,
  type GetMFADeviceCommandOutput,
  GetMFADeviceCommand,
} from "./commands/GetMFADeviceCommand";
import {
  type GetOpenIDConnectProviderCommandInput,
  type GetOpenIDConnectProviderCommandOutput,
  GetOpenIDConnectProviderCommand,
} from "./commands/GetOpenIDConnectProviderCommand";
import {
  type GetOrganizationsAccessReportCommandInput,
  type GetOrganizationsAccessReportCommandOutput,
  GetOrganizationsAccessReportCommand,
} from "./commands/GetOrganizationsAccessReportCommand";
import {
  type GetOutboundWebIdentityFederationInfoCommandInput,
  type GetOutboundWebIdentityFederationInfoCommandOutput,
  GetOutboundWebIdentityFederationInfoCommand,
} from "./commands/GetOutboundWebIdentityFederationInfoCommand";
import { type GetPolicyCommandInput, type GetPolicyCommandOutput, GetPolicyCommand } from "./commands/GetPolicyCommand";
import {
  type GetPolicyVersionCommandInput,
  type GetPolicyVersionCommandOutput,
  GetPolicyVersionCommand,
} from "./commands/GetPolicyVersionCommand";
import { type GetRoleCommandInput, type GetRoleCommandOutput, GetRoleCommand } from "./commands/GetRoleCommand";
import {
  type GetRolePolicyCommandInput,
  type GetRolePolicyCommandOutput,
  GetRolePolicyCommand,
} from "./commands/GetRolePolicyCommand";
import {
  type GetRoleTemplateVersionCommandInput,
  type GetRoleTemplateVersionCommandOutput,
  GetRoleTemplateVersionCommand,
} from "./commands/GetRoleTemplateVersionCommand";
import {
  type GetSAMLProviderCommandInput,
  type GetSAMLProviderCommandOutput,
  GetSAMLProviderCommand,
} from "./commands/GetSAMLProviderCommand";
import {
  type GetServerCertificateCommandInput,
  type GetServerCertificateCommandOutput,
  GetServerCertificateCommand,
} from "./commands/GetServerCertificateCommand";
import {
  type GetServiceLastAccessedDetailsCommandInput,
  type GetServiceLastAccessedDetailsCommandOutput,
  GetServiceLastAccessedDetailsCommand,
} from "./commands/GetServiceLastAccessedDetailsCommand";
import {
  type GetServiceLastAccessedDetailsWithEntitiesCommandInput,
  type GetServiceLastAccessedDetailsWithEntitiesCommandOutput,
  GetServiceLastAccessedDetailsWithEntitiesCommand,
} from "./commands/GetServiceLastAccessedDetailsWithEntitiesCommand";
import {
  type GetServiceLinkedRoleDeletionStatusCommandInput,
  type GetServiceLinkedRoleDeletionStatusCommandOutput,
  GetServiceLinkedRoleDeletionStatusCommand,
} from "./commands/GetServiceLinkedRoleDeletionStatusCommand";
import {
  type GetSSHPublicKeyCommandInput,
  type GetSSHPublicKeyCommandOutput,
  GetSSHPublicKeyCommand,
} from "./commands/GetSSHPublicKeyCommand";
import { type GetUserCommandInput, type GetUserCommandOutput, GetUserCommand } from "./commands/GetUserCommand";
import {
  type GetUserPolicyCommandInput,
  type GetUserPolicyCommandOutput,
  GetUserPolicyCommand,
} from "./commands/GetUserPolicyCommand";
import {
  type GetWorkloadIdentityProviderCommandInput,
  type GetWorkloadIdentityProviderCommandOutput,
  GetWorkloadIdentityProviderCommand,
} from "./commands/GetWorkloadIdentityProviderCommand";
import {
  type GetWorkloadIdentityProviderDeletionStatusCommandInput,
  type GetWorkloadIdentityProviderDeletionStatusCommandOutput,
  GetWorkloadIdentityProviderDeletionStatusCommand,
} from "./commands/GetWorkloadIdentityProviderDeletionStatusCommand";
import {
  type GetWorkloadIdentityProviderResourcePolicyCommandInput,
  type GetWorkloadIdentityProviderResourcePolicyCommandOutput,
  GetWorkloadIdentityProviderResourcePolicyCommand,
} from "./commands/GetWorkloadIdentityProviderResourcePolicyCommand";
import {
  type GetWorkloadIdentityTemplateAttestationPolicyCommandInput,
  type GetWorkloadIdentityTemplateAttestationPolicyCommandOutput,
  GetWorkloadIdentityTemplateAttestationPolicyCommand,
} from "./commands/GetWorkloadIdentityTemplateAttestationPolicyCommand";
import {
  type GetWorkloadIdentityTemplateCommandInput,
  type GetWorkloadIdentityTemplateCommandOutput,
  GetWorkloadIdentityTemplateCommand,
} from "./commands/GetWorkloadIdentityTemplateCommand";
import {
  type ListAccessKeysCommandInput,
  type ListAccessKeysCommandOutput,
  ListAccessKeysCommand,
} from "./commands/ListAccessKeysCommand";
import {
  type ListAccountAliasesCommandInput,
  type ListAccountAliasesCommandOutput,
  ListAccountAliasesCommand,
} from "./commands/ListAccountAliasesCommand";
import {
  type ListAttachedGroupPoliciesCommandInput,
  type ListAttachedGroupPoliciesCommandOutput,
  ListAttachedGroupPoliciesCommand,
} from "./commands/ListAttachedGroupPoliciesCommand";
import {
  type ListAttachedRolePoliciesCommandInput,
  type ListAttachedRolePoliciesCommandOutput,
  ListAttachedRolePoliciesCommand,
} from "./commands/ListAttachedRolePoliciesCommand";
import {
  type ListAttachedUserPoliciesCommandInput,
  type ListAttachedUserPoliciesCommandOutput,
  ListAttachedUserPoliciesCommand,
} from "./commands/ListAttachedUserPoliciesCommand";
import {
  type ListDelegationRequestsCommandInput,
  type ListDelegationRequestsCommandOutput,
  ListDelegationRequestsCommand,
} from "./commands/ListDelegationRequestsCommand";
import {
  type ListEntitiesForPolicyCommandInput,
  type ListEntitiesForPolicyCommandOutput,
  ListEntitiesForPolicyCommand,
} from "./commands/ListEntitiesForPolicyCommand";
import {
  type ListGroupPoliciesCommandInput,
  type ListGroupPoliciesCommandOutput,
  ListGroupPoliciesCommand,
} from "./commands/ListGroupPoliciesCommand";
import {
  type ListGroupsCommandInput,
  type ListGroupsCommandOutput,
  ListGroupsCommand,
} from "./commands/ListGroupsCommand";
import {
  type ListGroupsForUserCommandInput,
  type ListGroupsForUserCommandOutput,
  ListGroupsForUserCommand,
} from "./commands/ListGroupsForUserCommand";
import {
  type ListInstanceProfilesCommandInput,
  type ListInstanceProfilesCommandOutput,
  ListInstanceProfilesCommand,
} from "./commands/ListInstanceProfilesCommand";
import {
  type ListInstanceProfilesForRoleCommandInput,
  type ListInstanceProfilesForRoleCommandOutput,
  ListInstanceProfilesForRoleCommand,
} from "./commands/ListInstanceProfilesForRoleCommand";
import {
  type ListInstanceProfileTagsCommandInput,
  type ListInstanceProfileTagsCommandOutput,
  ListInstanceProfileTagsCommand,
} from "./commands/ListInstanceProfileTagsCommand";
import {
  type ListMFADevicesCommandInput,
  type ListMFADevicesCommandOutput,
  ListMFADevicesCommand,
} from "./commands/ListMFADevicesCommand";
import {
  type ListMFADeviceTagsCommandInput,
  type ListMFADeviceTagsCommandOutput,
  ListMFADeviceTagsCommand,
} from "./commands/ListMFADeviceTagsCommand";
import {
  type ListOpenIDConnectProvidersCommandInput,
  type ListOpenIDConnectProvidersCommandOutput,
  ListOpenIDConnectProvidersCommand,
} from "./commands/ListOpenIDConnectProvidersCommand";
import {
  type ListOpenIDConnectProviderTagsCommandInput,
  type ListOpenIDConnectProviderTagsCommandOutput,
  ListOpenIDConnectProviderTagsCommand,
} from "./commands/ListOpenIDConnectProviderTagsCommand";
import {
  type ListOrganizationsFeaturesCommandInput,
  type ListOrganizationsFeaturesCommandOutput,
  ListOrganizationsFeaturesCommand,
} from "./commands/ListOrganizationsFeaturesCommand";
import {
  type ListPoliciesCommandInput,
  type ListPoliciesCommandOutput,
  ListPoliciesCommand,
} from "./commands/ListPoliciesCommand";
import {
  type ListPoliciesGrantingServiceAccessCommandInput,
  type ListPoliciesGrantingServiceAccessCommandOutput,
  ListPoliciesGrantingServiceAccessCommand,
} from "./commands/ListPoliciesGrantingServiceAccessCommand";
import {
  type ListPolicyTagsCommandInput,
  type ListPolicyTagsCommandOutput,
  ListPolicyTagsCommand,
} from "./commands/ListPolicyTagsCommand";
import {
  type ListPolicyVersionsCommandInput,
  type ListPolicyVersionsCommandOutput,
  ListPolicyVersionsCommand,
} from "./commands/ListPolicyVersionsCommand";
import {
  type ListRolePoliciesCommandInput,
  type ListRolePoliciesCommandOutput,
  ListRolePoliciesCommand,
} from "./commands/ListRolePoliciesCommand";
import { type ListRolesCommandInput, type ListRolesCommandOutput, ListRolesCommand } from "./commands/ListRolesCommand";
import {
  type ListRoleTagsCommandInput,
  type ListRoleTagsCommandOutput,
  ListRoleTagsCommand,
} from "./commands/ListRoleTagsCommand";
import {
  type ListSAMLProvidersCommandInput,
  type ListSAMLProvidersCommandOutput,
  ListSAMLProvidersCommand,
} from "./commands/ListSAMLProvidersCommand";
import {
  type ListSAMLProviderTagsCommandInput,
  type ListSAMLProviderTagsCommandOutput,
  ListSAMLProviderTagsCommand,
} from "./commands/ListSAMLProviderTagsCommand";
import {
  type ListServerCertificatesCommandInput,
  type ListServerCertificatesCommandOutput,
  ListServerCertificatesCommand,
} from "./commands/ListServerCertificatesCommand";
import {
  type ListServerCertificateTagsCommandInput,
  type ListServerCertificateTagsCommandOutput,
  ListServerCertificateTagsCommand,
} from "./commands/ListServerCertificateTagsCommand";
import {
  type ListServiceSpecificCredentialsCommandInput,
  type ListServiceSpecificCredentialsCommandOutput,
  ListServiceSpecificCredentialsCommand,
} from "./commands/ListServiceSpecificCredentialsCommand";
import {
  type ListSigningCertificatesCommandInput,
  type ListSigningCertificatesCommandOutput,
  ListSigningCertificatesCommand,
} from "./commands/ListSigningCertificatesCommand";
import {
  type ListSSHPublicKeysCommandInput,
  type ListSSHPublicKeysCommandOutput,
  ListSSHPublicKeysCommand,
} from "./commands/ListSSHPublicKeysCommand";
import {
  type ListUserPoliciesCommandInput,
  type ListUserPoliciesCommandOutput,
  ListUserPoliciesCommand,
} from "./commands/ListUserPoliciesCommand";
import { type ListUsersCommandInput, type ListUsersCommandOutput, ListUsersCommand } from "./commands/ListUsersCommand";
import {
  type ListUserTagsCommandInput,
  type ListUserTagsCommandOutput,
  ListUserTagsCommand,
} from "./commands/ListUserTagsCommand";
import {
  type ListVirtualMFADevicesCommandInput,
  type ListVirtualMFADevicesCommandOutput,
  ListVirtualMFADevicesCommand,
} from "./commands/ListVirtualMFADevicesCommand";
import {
  type ListWorkloadIdentityProviderOutboundSignersCommandInput,
  type ListWorkloadIdentityProviderOutboundSignersCommandOutput,
  ListWorkloadIdentityProviderOutboundSignersCommand,
} from "./commands/ListWorkloadIdentityProviderOutboundSignersCommand";
import {
  type ListWorkloadIdentityProvidersCommandInput,
  type ListWorkloadIdentityProvidersCommandOutput,
  ListWorkloadIdentityProvidersCommand,
} from "./commands/ListWorkloadIdentityProvidersCommand";
import {
  type ListWorkloadIdentityProviderTagsCommandInput,
  type ListWorkloadIdentityProviderTagsCommandOutput,
  ListWorkloadIdentityProviderTagsCommand,
} from "./commands/ListWorkloadIdentityProviderTagsCommand";
import {
  type ListWorkloadIdentityTemplatesCommandInput,
  type ListWorkloadIdentityTemplatesCommandOutput,
  ListWorkloadIdentityTemplatesCommand,
} from "./commands/ListWorkloadIdentityTemplatesCommand";
import {
  type ListWorkloadIdentityTemplateTagsCommandInput,
  type ListWorkloadIdentityTemplateTagsCommandOutput,
  ListWorkloadIdentityTemplateTagsCommand,
} from "./commands/ListWorkloadIdentityTemplateTagsCommand";
import {
  type PutAccountPropertiesCommandInput,
  type PutAccountPropertiesCommandOutput,
  PutAccountPropertiesCommand,
} from "./commands/PutAccountPropertiesCommand";
import {
  type PutGroupPolicyCommandInput,
  type PutGroupPolicyCommandOutput,
  PutGroupPolicyCommand,
} from "./commands/PutGroupPolicyCommand";
import {
  type PutRolePermissionsBoundaryCommandInput,
  type PutRolePermissionsBoundaryCommandOutput,
  PutRolePermissionsBoundaryCommand,
} from "./commands/PutRolePermissionsBoundaryCommand";
import {
  type PutRolePolicyCommandInput,
  type PutRolePolicyCommandOutput,
  PutRolePolicyCommand,
} from "./commands/PutRolePolicyCommand";
import {
  type PutUserPermissionsBoundaryCommandInput,
  type PutUserPermissionsBoundaryCommandOutput,
  PutUserPermissionsBoundaryCommand,
} from "./commands/PutUserPermissionsBoundaryCommand";
import {
  type PutUserPolicyCommandInput,
  type PutUserPolicyCommandOutput,
  PutUserPolicyCommand,
} from "./commands/PutUserPolicyCommand";
import {
  type PutWorkloadIdentityProviderResourcePolicyCommandInput,
  type PutWorkloadIdentityProviderResourcePolicyCommandOutput,
  PutWorkloadIdentityProviderResourcePolicyCommand,
} from "./commands/PutWorkloadIdentityProviderResourcePolicyCommand";
import {
  type PutWorkloadIdentityTemplateAttestationPolicyCommandInput,
  type PutWorkloadIdentityTemplateAttestationPolicyCommandOutput,
  PutWorkloadIdentityTemplateAttestationPolicyCommand,
} from "./commands/PutWorkloadIdentityTemplateAttestationPolicyCommand";
import {
  type RejectDelegationRequestCommandInput,
  type RejectDelegationRequestCommandOutput,
  RejectDelegationRequestCommand,
} from "./commands/RejectDelegationRequestCommand";
import {
  type RemoveClientIDFromOpenIDConnectProviderCommandInput,
  type RemoveClientIDFromOpenIDConnectProviderCommandOutput,
  RemoveClientIDFromOpenIDConnectProviderCommand,
} from "./commands/RemoveClientIDFromOpenIDConnectProviderCommand";
import {
  type RemoveRoleFromInstanceProfileCommandInput,
  type RemoveRoleFromInstanceProfileCommandOutput,
  RemoveRoleFromInstanceProfileCommand,
} from "./commands/RemoveRoleFromInstanceProfileCommand";
import {
  type RemoveUserFromGroupCommandInput,
  type RemoveUserFromGroupCommandOutput,
  RemoveUserFromGroupCommand,
} from "./commands/RemoveUserFromGroupCommand";
import {
  type ResetServiceSpecificCredentialCommandInput,
  type ResetServiceSpecificCredentialCommandOutput,
  ResetServiceSpecificCredentialCommand,
} from "./commands/ResetServiceSpecificCredentialCommand";
import {
  type ResyncMFADeviceCommandInput,
  type ResyncMFADeviceCommandOutput,
  ResyncMFADeviceCommand,
} from "./commands/ResyncMFADeviceCommand";
import {
  type SendDelegationTokenCommandInput,
  type SendDelegationTokenCommandOutput,
  SendDelegationTokenCommand,
} from "./commands/SendDelegationTokenCommand";
import {
  type SetDefaultPolicyVersionCommandInput,
  type SetDefaultPolicyVersionCommandOutput,
  SetDefaultPolicyVersionCommand,
} from "./commands/SetDefaultPolicyVersionCommand";
import {
  type SetSecurityTokenServicePreferencesCommandInput,
  type SetSecurityTokenServicePreferencesCommandOutput,
  SetSecurityTokenServicePreferencesCommand,
} from "./commands/SetSecurityTokenServicePreferencesCommand";
import {
  type SimulateCustomPolicyCommandInput,
  type SimulateCustomPolicyCommandOutput,
  SimulateCustomPolicyCommand,
} from "./commands/SimulateCustomPolicyCommand";
import {
  type SimulatePrincipalPolicyCommandInput,
  type SimulatePrincipalPolicyCommandOutput,
  SimulatePrincipalPolicyCommand,
} from "./commands/SimulatePrincipalPolicyCommand";
import {
  type TagInstanceProfileCommandInput,
  type TagInstanceProfileCommandOutput,
  TagInstanceProfileCommand,
} from "./commands/TagInstanceProfileCommand";
import {
  type TagMFADeviceCommandInput,
  type TagMFADeviceCommandOutput,
  TagMFADeviceCommand,
} from "./commands/TagMFADeviceCommand";
import {
  type TagOpenIDConnectProviderCommandInput,
  type TagOpenIDConnectProviderCommandOutput,
  TagOpenIDConnectProviderCommand,
} from "./commands/TagOpenIDConnectProviderCommand";
import { type TagPolicyCommandInput, type TagPolicyCommandOutput, TagPolicyCommand } from "./commands/TagPolicyCommand";
import { type TagRoleCommandInput, type TagRoleCommandOutput, TagRoleCommand } from "./commands/TagRoleCommand";
import {
  type TagSAMLProviderCommandInput,
  type TagSAMLProviderCommandOutput,
  TagSAMLProviderCommand,
} from "./commands/TagSAMLProviderCommand";
import {
  type TagServerCertificateCommandInput,
  type TagServerCertificateCommandOutput,
  TagServerCertificateCommand,
} from "./commands/TagServerCertificateCommand";
import { type TagUserCommandInput, type TagUserCommandOutput, TagUserCommand } from "./commands/TagUserCommand";
import {
  type TagWorkloadIdentityProviderCommandInput,
  type TagWorkloadIdentityProviderCommandOutput,
  TagWorkloadIdentityProviderCommand,
} from "./commands/TagWorkloadIdentityProviderCommand";
import {
  type TagWorkloadIdentityTemplateCommandInput,
  type TagWorkloadIdentityTemplateCommandOutput,
  TagWorkloadIdentityTemplateCommand,
} from "./commands/TagWorkloadIdentityTemplateCommand";
import {
  type UntagInstanceProfileCommandInput,
  type UntagInstanceProfileCommandOutput,
  UntagInstanceProfileCommand,
} from "./commands/UntagInstanceProfileCommand";
import {
  type UntagMFADeviceCommandInput,
  type UntagMFADeviceCommandOutput,
  UntagMFADeviceCommand,
} from "./commands/UntagMFADeviceCommand";
import {
  type UntagOpenIDConnectProviderCommandInput,
  type UntagOpenIDConnectProviderCommandOutput,
  UntagOpenIDConnectProviderCommand,
} from "./commands/UntagOpenIDConnectProviderCommand";
import {
  type UntagPolicyCommandInput,
  type UntagPolicyCommandOutput,
  UntagPolicyCommand,
} from "./commands/UntagPolicyCommand";
import { type UntagRoleCommandInput, type UntagRoleCommandOutput, UntagRoleCommand } from "./commands/UntagRoleCommand";
import {
  type UntagSAMLProviderCommandInput,
  type UntagSAMLProviderCommandOutput,
  UntagSAMLProviderCommand,
} from "./commands/UntagSAMLProviderCommand";
import {
  type UntagServerCertificateCommandInput,
  type UntagServerCertificateCommandOutput,
  UntagServerCertificateCommand,
} from "./commands/UntagServerCertificateCommand";
import { type UntagUserCommandInput, type UntagUserCommandOutput, UntagUserCommand } from "./commands/UntagUserCommand";
import {
  type UntagWorkloadIdentityProviderCommandInput,
  type UntagWorkloadIdentityProviderCommandOutput,
  UntagWorkloadIdentityProviderCommand,
} from "./commands/UntagWorkloadIdentityProviderCommand";
import {
  type UntagWorkloadIdentityTemplateCommandInput,
  type UntagWorkloadIdentityTemplateCommandOutput,
  UntagWorkloadIdentityTemplateCommand,
} from "./commands/UntagWorkloadIdentityTemplateCommand";
import {
  type UpdateAccessKeyCommandInput,
  type UpdateAccessKeyCommandOutput,
  UpdateAccessKeyCommand,
} from "./commands/UpdateAccessKeyCommand";
import {
  type UpdateAccountPasswordPolicyCommandInput,
  type UpdateAccountPasswordPolicyCommandOutput,
  UpdateAccountPasswordPolicyCommand,
} from "./commands/UpdateAccountPasswordPolicyCommand";
import {
  type UpdateAssumeRolePolicyCommandInput,
  type UpdateAssumeRolePolicyCommandOutput,
  UpdateAssumeRolePolicyCommand,
} from "./commands/UpdateAssumeRolePolicyCommand";
import {
  type UpdateDelegationRequestCommandInput,
  type UpdateDelegationRequestCommandOutput,
  UpdateDelegationRequestCommand,
} from "./commands/UpdateDelegationRequestCommand";
import {
  type UpdateGroupCommandInput,
  type UpdateGroupCommandOutput,
  UpdateGroupCommand,
} from "./commands/UpdateGroupCommand";
import {
  type UpdateLoginProfileCommandInput,
  type UpdateLoginProfileCommandOutput,
  UpdateLoginProfileCommand,
} from "./commands/UpdateLoginProfileCommand";
import {
  type UpdateOpenIDConnectProviderCommandInput,
  type UpdateOpenIDConnectProviderCommandOutput,
  UpdateOpenIDConnectProviderCommand,
} from "./commands/UpdateOpenIDConnectProviderCommand";
import {
  type UpdateOpenIDConnectProviderThumbprintCommandInput,
  type UpdateOpenIDConnectProviderThumbprintCommandOutput,
  UpdateOpenIDConnectProviderThumbprintCommand,
} from "./commands/UpdateOpenIDConnectProviderThumbprintCommand";
import {
  type UpdateRoleCommandInput,
  type UpdateRoleCommandOutput,
  UpdateRoleCommand,
} from "./commands/UpdateRoleCommand";
import {
  type UpdateRoleDescriptionCommandInput,
  type UpdateRoleDescriptionCommandOutput,
  UpdateRoleDescriptionCommand,
} from "./commands/UpdateRoleDescriptionCommand";
import {
  type UpdateSAMLProviderCommandInput,
  type UpdateSAMLProviderCommandOutput,
  UpdateSAMLProviderCommand,
} from "./commands/UpdateSAMLProviderCommand";
import {
  type UpdateServerCertificateCommandInput,
  type UpdateServerCertificateCommandOutput,
  UpdateServerCertificateCommand,
} from "./commands/UpdateServerCertificateCommand";
import {
  type UpdateServiceSpecificCredentialCommandInput,
  type UpdateServiceSpecificCredentialCommandOutput,
  UpdateServiceSpecificCredentialCommand,
} from "./commands/UpdateServiceSpecificCredentialCommand";
import {
  type UpdateSigningCertificateCommandInput,
  type UpdateSigningCertificateCommandOutput,
  UpdateSigningCertificateCommand,
} from "./commands/UpdateSigningCertificateCommand";
import {
  type UpdateSSHPublicKeyCommandInput,
  type UpdateSSHPublicKeyCommandOutput,
  UpdateSSHPublicKeyCommand,
} from "./commands/UpdateSSHPublicKeyCommand";
import {
  type UpdateUserCommandInput,
  type UpdateUserCommandOutput,
  UpdateUserCommand,
} from "./commands/UpdateUserCommand";
import {
  type UpdateWorkloadIdentityProviderOutboundSignerCommandInput,
  type UpdateWorkloadIdentityProviderOutboundSignerCommandOutput,
  UpdateWorkloadIdentityProviderOutboundSignerCommand,
} from "./commands/UpdateWorkloadIdentityProviderOutboundSignerCommand";
import {
  type UploadServerCertificateCommandInput,
  type UploadServerCertificateCommandOutput,
  UploadServerCertificateCommand,
} from "./commands/UploadServerCertificateCommand";
import {
  type UploadSigningCertificateCommandInput,
  type UploadSigningCertificateCommandOutput,
  UploadSigningCertificateCommand,
} from "./commands/UploadSigningCertificateCommand";
import {
  type UploadSSHPublicKeyCommandInput,
  type UploadSSHPublicKeyCommandOutput,
  UploadSSHPublicKeyCommand,
} from "./commands/UploadSSHPublicKeyCommand";
import { IAMClient } from "./IAMClient";
import type { IAMServiceException } from "./models/IAMServiceException";
import { paginateGetAccountAuthorizationDetails } from "./pagination/GetAccountAuthorizationDetailsPaginator";
import { paginateGetGroup } from "./pagination/GetGroupPaginator";
import { paginateListAccessKeys } from "./pagination/ListAccessKeysPaginator";
import { paginateListAccountAliases } from "./pagination/ListAccountAliasesPaginator";
import { paginateListAttachedGroupPolicies } from "./pagination/ListAttachedGroupPoliciesPaginator";
import { paginateListAttachedRolePolicies } from "./pagination/ListAttachedRolePoliciesPaginator";
import { paginateListAttachedUserPolicies } from "./pagination/ListAttachedUserPoliciesPaginator";
import { paginateListEntitiesForPolicy } from "./pagination/ListEntitiesForPolicyPaginator";
import { paginateListGroupPolicies } from "./pagination/ListGroupPoliciesPaginator";
import { paginateListGroupsForUser } from "./pagination/ListGroupsForUserPaginator";
import { paginateListGroups } from "./pagination/ListGroupsPaginator";
import { paginateListInstanceProfilesForRole } from "./pagination/ListInstanceProfilesForRolePaginator";
import { paginateListInstanceProfiles } from "./pagination/ListInstanceProfilesPaginator";
import { paginateListInstanceProfileTags } from "./pagination/ListInstanceProfileTagsPaginator";
import { paginateListMFADevices } from "./pagination/ListMFADevicesPaginator";
import { paginateListMFADeviceTags } from "./pagination/ListMFADeviceTagsPaginator";
import { paginateListOpenIDConnectProviderTags } from "./pagination/ListOpenIDConnectProviderTagsPaginator";
import { paginateListPolicies } from "./pagination/ListPoliciesPaginator";
import { paginateListPolicyTags } from "./pagination/ListPolicyTagsPaginator";
import { paginateListPolicyVersions } from "./pagination/ListPolicyVersionsPaginator";
import { paginateListRolePolicies } from "./pagination/ListRolePoliciesPaginator";
import { paginateListRoles } from "./pagination/ListRolesPaginator";
import { paginateListRoleTags } from "./pagination/ListRoleTagsPaginator";
import { paginateListSAMLProviderTags } from "./pagination/ListSAMLProviderTagsPaginator";
import { paginateListServerCertificates } from "./pagination/ListServerCertificatesPaginator";
import { paginateListServerCertificateTags } from "./pagination/ListServerCertificateTagsPaginator";
import { paginateListSigningCertificates } from "./pagination/ListSigningCertificatesPaginator";
import { paginateListSSHPublicKeys } from "./pagination/ListSSHPublicKeysPaginator";
import { paginateListUserPolicies } from "./pagination/ListUserPoliciesPaginator";
import { paginateListUsers } from "./pagination/ListUsersPaginator";
import { paginateListUserTags } from "./pagination/ListUserTagsPaginator";
import { paginateListVirtualMFADevices } from "./pagination/ListVirtualMFADevicesPaginator";
import {
  paginateListWorkloadIdentityProviderOutboundSigners,
} from "./pagination/ListWorkloadIdentityProviderOutboundSignersPaginator";
import { paginateListWorkloadIdentityProviders } from "./pagination/ListWorkloadIdentityProvidersPaginator";
import { paginateListWorkloadIdentityProviderTags } from "./pagination/ListWorkloadIdentityProviderTagsPaginator";
import { paginateListWorkloadIdentityTemplates } from "./pagination/ListWorkloadIdentityTemplatesPaginator";
import { paginateListWorkloadIdentityTemplateTags } from "./pagination/ListWorkloadIdentityTemplateTagsPaginator";
import { paginateSimulateCustomPolicy } from "./pagination/SimulateCustomPolicyPaginator";
import { paginateSimulatePrincipalPolicy } from "./pagination/SimulatePrincipalPolicyPaginator";
import { waitUntilInstanceProfileExists } from "./waiters/waitForInstanceProfileExists";
import { waitUntilPolicyExists } from "./waiters/waitForPolicyExists";
import { waitUntilRoleExists } from "./waiters/waitForRoleExists";
import { waitUntilUserExists } from "./waiters/waitForUserExists";

const commands = {
  AcceptDelegationRequestCommand,
  AcquireRoleCommand,
  AddClientIDToOpenIDConnectProviderCommand,
  AddRoleToInstanceProfileCommand,
  AddUserToGroupCommand,
  AssociateDelegationRequestCommand,
  AttachGroupPolicyCommand,
  AttachRolePolicyCommand,
  AttachUserPolicyCommand,
  ChangePasswordCommand,
  CreateAccessKeyCommand,
  CreateAccountAliasCommand,
  CreateDelegationRequestCommand,
  CreateGroupCommand,
  CreateInstanceProfileCommand,
  CreateLoginProfileCommand,
  CreateOpenIDConnectProviderCommand,
  CreatePolicyCommand,
  CreatePolicyVersionCommand,
  CreateRoleCommand,
  CreateSAMLProviderCommand,
  CreateServiceLinkedRoleCommand,
  CreateServiceSpecificCredentialCommand,
  CreateUserCommand,
  CreateVirtualMFADeviceCommand,
  CreateWorkloadIdentityProviderCommand,
  CreateWorkloadIdentityProviderOutboundSignerCommand,
  CreateWorkloadIdentityTemplateCommand,
  DeactivateMFADeviceCommand,
  DeleteAccessKeyCommand,
  DeleteAccountAliasCommand,
  DeleteAccountPasswordPolicyCommand,
  DeleteGroupCommand,
  DeleteGroupPolicyCommand,
  DeleteInstanceProfileCommand,
  DeleteLoginProfileCommand,
  DeleteOpenIDConnectProviderCommand,
  DeletePolicyCommand,
  DeletePolicyVersionCommand,
  DeleteRoleCommand,
  DeleteRolePermissionsBoundaryCommand,
  DeleteRolePolicyCommand,
  DeleteSAMLProviderCommand,
  DeleteServerCertificateCommand,
  DeleteServiceLinkedRoleCommand,
  DeleteServiceSpecificCredentialCommand,
  DeleteSigningCertificateCommand,
  DeleteSSHPublicKeyCommand,
  DeleteUserCommand,
  DeleteUserPermissionsBoundaryCommand,
  DeleteUserPolicyCommand,
  DeleteVirtualMFADeviceCommand,
  DeleteWorkloadIdentityProviderCommand,
  DeleteWorkloadIdentityProviderOutboundSignerCommand,
  DeleteWorkloadIdentityProviderResourcePolicyCommand,
  DeleteWorkloadIdentityTemplateCommand,
  DeleteWorkloadIdentityTemplateAttestationPolicyCommand,
  DetachGroupPolicyCommand,
  DetachRolePolicyCommand,
  DetachUserPolicyCommand,
  DisableOrganizationLevelResourcesCommand,
  DisableOrganizationsRootCredentialsManagementCommand,
  DisableOrganizationsRootSessionsCommand,
  DisableOutboundWebIdentityFederationCommand,
  DisableWorkloadIdentityProviderOutboundSignerCommand,
  EnableMFADeviceCommand,
  EnableOrganizationLevelResourcesCommand,
  EnableOrganizationsRootCredentialsManagementCommand,
  EnableOrganizationsRootSessionsCommand,
  EnableOutboundWebIdentityFederationCommand,
  EnableWorkloadIdentityProviderOutboundSignerCommand,
  GenerateCredentialReportCommand,
  GenerateOrganizationsAccessReportCommand,
  GenerateServiceLastAccessedDetailsCommand,
  GetAccessKeyLastUsedCommand,
  GetAccountAuthorizationDetailsCommand,
  GetAccountPasswordPolicyCommand,
  GetAccountPropertiesCommand,
  GetAccountSummaryCommand,
  GetContextKeysForCustomPolicyCommand,
  GetContextKeysForPrincipalPolicyCommand,
  GetCredentialReportCommand,
  GetDelegationRequestCommand,
  GetGroupCommand,
  GetGroupPolicyCommand,
  GetHumanReadableSummaryCommand,
  GetInstanceProfileCommand,
  GetLoginProfileCommand,
  GetMFADeviceCommand,
  GetOpenIDConnectProviderCommand,
  GetOrganizationsAccessReportCommand,
  GetOutboundWebIdentityFederationInfoCommand,
  GetPolicyCommand,
  GetPolicyVersionCommand,
  GetRoleCommand,
  GetRolePolicyCommand,
  GetRoleTemplateVersionCommand,
  GetSAMLProviderCommand,
  GetServerCertificateCommand,
  GetServiceLastAccessedDetailsCommand,
  GetServiceLastAccessedDetailsWithEntitiesCommand,
  GetServiceLinkedRoleDeletionStatusCommand,
  GetSSHPublicKeyCommand,
  GetUserCommand,
  GetUserPolicyCommand,
  GetWorkloadIdentityProviderCommand,
  GetWorkloadIdentityProviderDeletionStatusCommand,
  GetWorkloadIdentityProviderResourcePolicyCommand,
  GetWorkloadIdentityTemplateCommand,
  GetWorkloadIdentityTemplateAttestationPolicyCommand,
  ListAccessKeysCommand,
  ListAccountAliasesCommand,
  ListAttachedGroupPoliciesCommand,
  ListAttachedRolePoliciesCommand,
  ListAttachedUserPoliciesCommand,
  ListDelegationRequestsCommand,
  ListEntitiesForPolicyCommand,
  ListGroupPoliciesCommand,
  ListGroupsCommand,
  ListGroupsForUserCommand,
  ListInstanceProfilesCommand,
  ListInstanceProfilesForRoleCommand,
  ListInstanceProfileTagsCommand,
  ListMFADevicesCommand,
  ListMFADeviceTagsCommand,
  ListOpenIDConnectProvidersCommand,
  ListOpenIDConnectProviderTagsCommand,
  ListOrganizationsFeaturesCommand,
  ListPoliciesCommand,
  ListPoliciesGrantingServiceAccessCommand,
  ListPolicyTagsCommand,
  ListPolicyVersionsCommand,
  ListRolePoliciesCommand,
  ListRolesCommand,
  ListRoleTagsCommand,
  ListSAMLProvidersCommand,
  ListSAMLProviderTagsCommand,
  ListServerCertificatesCommand,
  ListServerCertificateTagsCommand,
  ListServiceSpecificCredentialsCommand,
  ListSigningCertificatesCommand,
  ListSSHPublicKeysCommand,
  ListUserPoliciesCommand,
  ListUsersCommand,
  ListUserTagsCommand,
  ListVirtualMFADevicesCommand,
  ListWorkloadIdentityProviderOutboundSignersCommand,
  ListWorkloadIdentityProvidersCommand,
  ListWorkloadIdentityProviderTagsCommand,
  ListWorkloadIdentityTemplatesCommand,
  ListWorkloadIdentityTemplateTagsCommand,
  PutAccountPropertiesCommand,
  PutGroupPolicyCommand,
  PutRolePermissionsBoundaryCommand,
  PutRolePolicyCommand,
  PutUserPermissionsBoundaryCommand,
  PutUserPolicyCommand,
  PutWorkloadIdentityProviderResourcePolicyCommand,
  PutWorkloadIdentityTemplateAttestationPolicyCommand,
  RejectDelegationRequestCommand,
  RemoveClientIDFromOpenIDConnectProviderCommand,
  RemoveRoleFromInstanceProfileCommand,
  RemoveUserFromGroupCommand,
  ResetServiceSpecificCredentialCommand,
  ResyncMFADeviceCommand,
  SendDelegationTokenCommand,
  SetDefaultPolicyVersionCommand,
  SetSecurityTokenServicePreferencesCommand,
  SimulateCustomPolicyCommand,
  SimulatePrincipalPolicyCommand,
  TagInstanceProfileCommand,
  TagMFADeviceCommand,
  TagOpenIDConnectProviderCommand,
  TagPolicyCommand,
  TagRoleCommand,
  TagSAMLProviderCommand,
  TagServerCertificateCommand,
  TagUserCommand,
  TagWorkloadIdentityProviderCommand,
  TagWorkloadIdentityTemplateCommand,
  UntagInstanceProfileCommand,
  UntagMFADeviceCommand,
  UntagOpenIDConnectProviderCommand,
  UntagPolicyCommand,
  UntagRoleCommand,
  UntagSAMLProviderCommand,
  UntagServerCertificateCommand,
  UntagUserCommand,
  UntagWorkloadIdentityProviderCommand,
  UntagWorkloadIdentityTemplateCommand,
  UpdateAccessKeyCommand,
  UpdateAccountPasswordPolicyCommand,
  UpdateAssumeRolePolicyCommand,
  UpdateDelegationRequestCommand,
  UpdateGroupCommand,
  UpdateLoginProfileCommand,
  UpdateOpenIDConnectProviderCommand,
  UpdateOpenIDConnectProviderThumbprintCommand,
  UpdateRoleCommand,
  UpdateRoleDescriptionCommand,
  UpdateSAMLProviderCommand,
  UpdateServerCertificateCommand,
  UpdateServiceSpecificCredentialCommand,
  UpdateSigningCertificateCommand,
  UpdateSSHPublicKeyCommand,
  UpdateUserCommand,
  UpdateWorkloadIdentityProviderOutboundSignerCommand,
  UploadServerCertificateCommand,
  UploadSigningCertificateCommand,
  UploadSSHPublicKeyCommand,
};
const paginators = {
  paginateGetAccountAuthorizationDetails,
  paginateGetGroup,
  paginateListAccessKeys,
  paginateListAccountAliases,
  paginateListAttachedGroupPolicies,
  paginateListAttachedRolePolicies,
  paginateListAttachedUserPolicies,
  paginateListEntitiesForPolicy,
  paginateListGroupPolicies,
  paginateListGroups,
  paginateListGroupsForUser,
  paginateListInstanceProfiles,
  paginateListInstanceProfilesForRole,
  paginateListInstanceProfileTags,
  paginateListMFADevices,
  paginateListMFADeviceTags,
  paginateListOpenIDConnectProviderTags,
  paginateListPolicies,
  paginateListPolicyTags,
  paginateListPolicyVersions,
  paginateListRolePolicies,
  paginateListRoles,
  paginateListRoleTags,
  paginateListSAMLProviderTags,
  paginateListServerCertificates,
  paginateListServerCertificateTags,
  paginateListSigningCertificates,
  paginateListSSHPublicKeys,
  paginateListUserPolicies,
  paginateListUsers,
  paginateListUserTags,
  paginateListVirtualMFADevices,
  paginateListWorkloadIdentityProviderOutboundSigners,
  paginateListWorkloadIdentityProviders,
  paginateListWorkloadIdentityProviderTags,
  paginateListWorkloadIdentityTemplates,
  paginateListWorkloadIdentityTemplateTags,
  paginateSimulateCustomPolicy,
  paginateSimulatePrincipalPolicy,
};
const waiters = {
  waitUntilInstanceProfileExists,
  waitUntilPolicyExists,
  waitUntilRoleExists,
  waitUntilUserExists,
};

/**
 * @public
 */
export interface IAMRequestOptions extends __HttpHandlerOptions {
  metricsRecorder?: __MetricsRecorder<unknown>;
}

export interface IAM {
  /**
   * @see {@link AcceptDelegationRequestCommand}
   */
  acceptDelegationRequest(
    args: AcceptDelegationRequestCommandInput,
    options?: IAMRequestOptions
  ): Promise<AcceptDelegationRequestCommandOutput>;
  acceptDelegationRequest(
    args: AcceptDelegationRequestCommandInput,
    cb: (err: any, data?: AcceptDelegationRequestCommandOutput) => void
  ): void;
  acceptDelegationRequest(
    args: AcceptDelegationRequestCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: AcceptDelegationRequestCommandOutput) => void
  ): void;

  /**
   * @see {@link AcquireRoleCommand}
   */
  acquireRole(
    args: AcquireRoleCommandInput,
    options?: IAMRequestOptions
  ): Promise<AcquireRoleCommandOutput>;
  acquireRole(
    args: AcquireRoleCommandInput,
    cb: (err: any, data?: AcquireRoleCommandOutput) => void
  ): void;
  acquireRole(
    args: AcquireRoleCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: AcquireRoleCommandOutput) => void
  ): void;

  /**
   * @see {@link AddClientIDToOpenIDConnectProviderCommand}
   */
  addClientIDToOpenIDConnectProvider(
    args: AddClientIDToOpenIDConnectProviderCommandInput,
    options?: IAMRequestOptions
  ): Promise<AddClientIDToOpenIDConnectProviderCommandOutput>;
  addClientIDToOpenIDConnectProvider(
    args: AddClientIDToOpenIDConnectProviderCommandInput,
    cb: (err: any, data?: AddClientIDToOpenIDConnectProviderCommandOutput) => void
  ): void;
  addClientIDToOpenIDConnectProvider(
    args: AddClientIDToOpenIDConnectProviderCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: AddClientIDToOpenIDConnectProviderCommandOutput) => void
  ): void;

  /**
   * @see {@link AddRoleToInstanceProfileCommand}
   */
  addRoleToInstanceProfile(
    args: AddRoleToInstanceProfileCommandInput,
    options?: IAMRequestOptions
  ): Promise<AddRoleToInstanceProfileCommandOutput>;
  addRoleToInstanceProfile(
    args: AddRoleToInstanceProfileCommandInput,
    cb: (err: any, data?: AddRoleToInstanceProfileCommandOutput) => void
  ): void;
  addRoleToInstanceProfile(
    args: AddRoleToInstanceProfileCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: AddRoleToInstanceProfileCommandOutput) => void
  ): void;

  /**
   * @see {@link AddUserToGroupCommand}
   */
  addUserToGroup(
    args: AddUserToGroupCommandInput,
    options?: IAMRequestOptions
  ): Promise<AddUserToGroupCommandOutput>;
  addUserToGroup(
    args: AddUserToGroupCommandInput,
    cb: (err: any, data?: AddUserToGroupCommandOutput) => void
  ): void;
  addUserToGroup(
    args: AddUserToGroupCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: AddUserToGroupCommandOutput) => void
  ): void;

  /**
   * @see {@link AssociateDelegationRequestCommand}
   */
  associateDelegationRequest(
    args: AssociateDelegationRequestCommandInput,
    options?: IAMRequestOptions
  ): Promise<AssociateDelegationRequestCommandOutput>;
  associateDelegationRequest(
    args: AssociateDelegationRequestCommandInput,
    cb: (err: any, data?: AssociateDelegationRequestCommandOutput) => void
  ): void;
  associateDelegationRequest(
    args: AssociateDelegationRequestCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: AssociateDelegationRequestCommandOutput) => void
  ): void;

  /**
   * @see {@link AttachGroupPolicyCommand}
   */
  attachGroupPolicy(
    args: AttachGroupPolicyCommandInput,
    options?: IAMRequestOptions
  ): Promise<AttachGroupPolicyCommandOutput>;
  attachGroupPolicy(
    args: AttachGroupPolicyCommandInput,
    cb: (err: any, data?: AttachGroupPolicyCommandOutput) => void
  ): void;
  attachGroupPolicy(
    args: AttachGroupPolicyCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: AttachGroupPolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link AttachRolePolicyCommand}
   */
  attachRolePolicy(
    args: AttachRolePolicyCommandInput,
    options?: IAMRequestOptions
  ): Promise<AttachRolePolicyCommandOutput>;
  attachRolePolicy(
    args: AttachRolePolicyCommandInput,
    cb: (err: any, data?: AttachRolePolicyCommandOutput) => void
  ): void;
  attachRolePolicy(
    args: AttachRolePolicyCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: AttachRolePolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link AttachUserPolicyCommand}
   */
  attachUserPolicy(
    args: AttachUserPolicyCommandInput,
    options?: IAMRequestOptions
  ): Promise<AttachUserPolicyCommandOutput>;
  attachUserPolicy(
    args: AttachUserPolicyCommandInput,
    cb: (err: any, data?: AttachUserPolicyCommandOutput) => void
  ): void;
  attachUserPolicy(
    args: AttachUserPolicyCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: AttachUserPolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link ChangePasswordCommand}
   */
  changePassword(
    args: ChangePasswordCommandInput,
    options?: IAMRequestOptions
  ): Promise<ChangePasswordCommandOutput>;
  changePassword(
    args: ChangePasswordCommandInput,
    cb: (err: any, data?: ChangePasswordCommandOutput) => void
  ): void;
  changePassword(
    args: ChangePasswordCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: ChangePasswordCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateAccessKeyCommand}
   */
  createAccessKey(): Promise<CreateAccessKeyCommandOutput>;
  createAccessKey(
    args: CreateAccessKeyCommandInput,
    options?: IAMRequestOptions
  ): Promise<CreateAccessKeyCommandOutput>;
  createAccessKey(
    args: CreateAccessKeyCommandInput,
    cb: (err: any, data?: CreateAccessKeyCommandOutput) => void
  ): void;
  createAccessKey(
    args: CreateAccessKeyCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: CreateAccessKeyCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateAccountAliasCommand}
   */
  createAccountAlias(
    args: CreateAccountAliasCommandInput,
    options?: IAMRequestOptions
  ): Promise<CreateAccountAliasCommandOutput>;
  createAccountAlias(
    args: CreateAccountAliasCommandInput,
    cb: (err: any, data?: CreateAccountAliasCommandOutput) => void
  ): void;
  createAccountAlias(
    args: CreateAccountAliasCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: CreateAccountAliasCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateDelegationRequestCommand}
   */
  createDelegationRequest(
    args: CreateDelegationRequestCommandInput,
    options?: IAMRequestOptions
  ): Promise<CreateDelegationRequestCommandOutput>;
  createDelegationRequest(
    args: CreateDelegationRequestCommandInput,
    cb: (err: any, data?: CreateDelegationRequestCommandOutput) => void
  ): void;
  createDelegationRequest(
    args: CreateDelegationRequestCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: CreateDelegationRequestCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateGroupCommand}
   */
  createGroup(
    args: CreateGroupCommandInput,
    options?: IAMRequestOptions
  ): Promise<CreateGroupCommandOutput>;
  createGroup(
    args: CreateGroupCommandInput,
    cb: (err: any, data?: CreateGroupCommandOutput) => void
  ): void;
  createGroup(
    args: CreateGroupCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: CreateGroupCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateInstanceProfileCommand}
   */
  createInstanceProfile(
    args: CreateInstanceProfileCommandInput,
    options?: IAMRequestOptions
  ): Promise<CreateInstanceProfileCommandOutput>;
  createInstanceProfile(
    args: CreateInstanceProfileCommandInput,
    cb: (err: any, data?: CreateInstanceProfileCommandOutput) => void
  ): void;
  createInstanceProfile(
    args: CreateInstanceProfileCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: CreateInstanceProfileCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateLoginProfileCommand}
   */
  createLoginProfile(): Promise<CreateLoginProfileCommandOutput>;
  createLoginProfile(
    args: CreateLoginProfileCommandInput,
    options?: IAMRequestOptions
  ): Promise<CreateLoginProfileCommandOutput>;
  createLoginProfile(
    args: CreateLoginProfileCommandInput,
    cb: (err: any, data?: CreateLoginProfileCommandOutput) => void
  ): void;
  createLoginProfile(
    args: CreateLoginProfileCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: CreateLoginProfileCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateOpenIDConnectProviderCommand}
   */
  createOpenIDConnectProvider(
    args: CreateOpenIDConnectProviderCommandInput,
    options?: IAMRequestOptions
  ): Promise<CreateOpenIDConnectProviderCommandOutput>;
  createOpenIDConnectProvider(
    args: CreateOpenIDConnectProviderCommandInput,
    cb: (err: any, data?: CreateOpenIDConnectProviderCommandOutput) => void
  ): void;
  createOpenIDConnectProvider(
    args: CreateOpenIDConnectProviderCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: CreateOpenIDConnectProviderCommandOutput) => void
  ): void;

  /**
   * @see {@link CreatePolicyCommand}
   */
  createPolicy(
    args: CreatePolicyCommandInput,
    options?: IAMRequestOptions
  ): Promise<CreatePolicyCommandOutput>;
  createPolicy(
    args: CreatePolicyCommandInput,
    cb: (err: any, data?: CreatePolicyCommandOutput) => void
  ): void;
  createPolicy(
    args: CreatePolicyCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: CreatePolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link CreatePolicyVersionCommand}
   */
  createPolicyVersion(
    args: CreatePolicyVersionCommandInput,
    options?: IAMRequestOptions
  ): Promise<CreatePolicyVersionCommandOutput>;
  createPolicyVersion(
    args: CreatePolicyVersionCommandInput,
    cb: (err: any, data?: CreatePolicyVersionCommandOutput) => void
  ): void;
  createPolicyVersion(
    args: CreatePolicyVersionCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: CreatePolicyVersionCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateRoleCommand}
   */
  createRole(
    args: CreateRoleCommandInput,
    options?: IAMRequestOptions
  ): Promise<CreateRoleCommandOutput>;
  createRole(
    args: CreateRoleCommandInput,
    cb: (err: any, data?: CreateRoleCommandOutput) => void
  ): void;
  createRole(
    args: CreateRoleCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: CreateRoleCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateSAMLProviderCommand}
   */
  createSAMLProvider(
    args: CreateSAMLProviderCommandInput,
    options?: IAMRequestOptions
  ): Promise<CreateSAMLProviderCommandOutput>;
  createSAMLProvider(
    args: CreateSAMLProviderCommandInput,
    cb: (err: any, data?: CreateSAMLProviderCommandOutput) => void
  ): void;
  createSAMLProvider(
    args: CreateSAMLProviderCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: CreateSAMLProviderCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateServiceLinkedRoleCommand}
   */
  createServiceLinkedRole(
    args: CreateServiceLinkedRoleCommandInput,
    options?: IAMRequestOptions
  ): Promise<CreateServiceLinkedRoleCommandOutput>;
  createServiceLinkedRole(
    args: CreateServiceLinkedRoleCommandInput,
    cb: (err: any, data?: CreateServiceLinkedRoleCommandOutput) => void
  ): void;
  createServiceLinkedRole(
    args: CreateServiceLinkedRoleCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: CreateServiceLinkedRoleCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateServiceSpecificCredentialCommand}
   */
  createServiceSpecificCredential(
    args: CreateServiceSpecificCredentialCommandInput,
    options?: IAMRequestOptions
  ): Promise<CreateServiceSpecificCredentialCommandOutput>;
  createServiceSpecificCredential(
    args: CreateServiceSpecificCredentialCommandInput,
    cb: (err: any, data?: CreateServiceSpecificCredentialCommandOutput) => void
  ): void;
  createServiceSpecificCredential(
    args: CreateServiceSpecificCredentialCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: CreateServiceSpecificCredentialCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateUserCommand}
   */
  createUser(
    args: CreateUserCommandInput,
    options?: IAMRequestOptions
  ): Promise<CreateUserCommandOutput>;
  createUser(
    args: CreateUserCommandInput,
    cb: (err: any, data?: CreateUserCommandOutput) => void
  ): void;
  createUser(
    args: CreateUserCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: CreateUserCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateVirtualMFADeviceCommand}
   */
  createVirtualMFADevice(
    args: CreateVirtualMFADeviceCommandInput,
    options?: IAMRequestOptions
  ): Promise<CreateVirtualMFADeviceCommandOutput>;
  createVirtualMFADevice(
    args: CreateVirtualMFADeviceCommandInput,
    cb: (err: any, data?: CreateVirtualMFADeviceCommandOutput) => void
  ): void;
  createVirtualMFADevice(
    args: CreateVirtualMFADeviceCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: CreateVirtualMFADeviceCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateWorkloadIdentityProviderCommand}
   */
  createWorkloadIdentityProvider(
    args: CreateWorkloadIdentityProviderCommandInput,
    options?: IAMRequestOptions
  ): Promise<CreateWorkloadIdentityProviderCommandOutput>;
  createWorkloadIdentityProvider(
    args: CreateWorkloadIdentityProviderCommandInput,
    cb: (err: any, data?: CreateWorkloadIdentityProviderCommandOutput) => void
  ): void;
  createWorkloadIdentityProvider(
    args: CreateWorkloadIdentityProviderCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: CreateWorkloadIdentityProviderCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateWorkloadIdentityProviderOutboundSignerCommand}
   */
  createWorkloadIdentityProviderOutboundSigner(
    args: CreateWorkloadIdentityProviderOutboundSignerCommandInput,
    options?: IAMRequestOptions
  ): Promise<CreateWorkloadIdentityProviderOutboundSignerCommandOutput>;
  createWorkloadIdentityProviderOutboundSigner(
    args: CreateWorkloadIdentityProviderOutboundSignerCommandInput,
    cb: (err: any, data?: CreateWorkloadIdentityProviderOutboundSignerCommandOutput) => void
  ): void;
  createWorkloadIdentityProviderOutboundSigner(
    args: CreateWorkloadIdentityProviderOutboundSignerCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: CreateWorkloadIdentityProviderOutboundSignerCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateWorkloadIdentityTemplateCommand}
   */
  createWorkloadIdentityTemplate(): Promise<CreateWorkloadIdentityTemplateCommandOutput>;
  createWorkloadIdentityTemplate(
    args: CreateWorkloadIdentityTemplateCommandInput,
    options?: IAMRequestOptions
  ): Promise<CreateWorkloadIdentityTemplateCommandOutput>;
  createWorkloadIdentityTemplate(
    args: CreateWorkloadIdentityTemplateCommandInput,
    cb: (err: any, data?: CreateWorkloadIdentityTemplateCommandOutput) => void
  ): void;
  createWorkloadIdentityTemplate(
    args: CreateWorkloadIdentityTemplateCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: CreateWorkloadIdentityTemplateCommandOutput) => void
  ): void;

  /**
   * @see {@link DeactivateMFADeviceCommand}
   */
  deactivateMFADevice(
    args: DeactivateMFADeviceCommandInput,
    options?: IAMRequestOptions
  ): Promise<DeactivateMFADeviceCommandOutput>;
  deactivateMFADevice(
    args: DeactivateMFADeviceCommandInput,
    cb: (err: any, data?: DeactivateMFADeviceCommandOutput) => void
  ): void;
  deactivateMFADevice(
    args: DeactivateMFADeviceCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: DeactivateMFADeviceCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteAccessKeyCommand}
   */
  deleteAccessKey(
    args: DeleteAccessKeyCommandInput,
    options?: IAMRequestOptions
  ): Promise<DeleteAccessKeyCommandOutput>;
  deleteAccessKey(
    args: DeleteAccessKeyCommandInput,
    cb: (err: any, data?: DeleteAccessKeyCommandOutput) => void
  ): void;
  deleteAccessKey(
    args: DeleteAccessKeyCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: DeleteAccessKeyCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteAccountAliasCommand}
   */
  deleteAccountAlias(
    args: DeleteAccountAliasCommandInput,
    options?: IAMRequestOptions
  ): Promise<DeleteAccountAliasCommandOutput>;
  deleteAccountAlias(
    args: DeleteAccountAliasCommandInput,
    cb: (err: any, data?: DeleteAccountAliasCommandOutput) => void
  ): void;
  deleteAccountAlias(
    args: DeleteAccountAliasCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: DeleteAccountAliasCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteAccountPasswordPolicyCommand}
   */
  deleteAccountPasswordPolicy(): Promise<DeleteAccountPasswordPolicyCommandOutput>;
  deleteAccountPasswordPolicy(
    args: DeleteAccountPasswordPolicyCommandInput,
    options?: IAMRequestOptions
  ): Promise<DeleteAccountPasswordPolicyCommandOutput>;
  deleteAccountPasswordPolicy(
    args: DeleteAccountPasswordPolicyCommandInput,
    cb: (err: any, data?: DeleteAccountPasswordPolicyCommandOutput) => void
  ): void;
  deleteAccountPasswordPolicy(
    args: DeleteAccountPasswordPolicyCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: DeleteAccountPasswordPolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteGroupCommand}
   */
  deleteGroup(
    args: DeleteGroupCommandInput,
    options?: IAMRequestOptions
  ): Promise<DeleteGroupCommandOutput>;
  deleteGroup(
    args: DeleteGroupCommandInput,
    cb: (err: any, data?: DeleteGroupCommandOutput) => void
  ): void;
  deleteGroup(
    args: DeleteGroupCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: DeleteGroupCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteGroupPolicyCommand}
   */
  deleteGroupPolicy(
    args: DeleteGroupPolicyCommandInput,
    options?: IAMRequestOptions
  ): Promise<DeleteGroupPolicyCommandOutput>;
  deleteGroupPolicy(
    args: DeleteGroupPolicyCommandInput,
    cb: (err: any, data?: DeleteGroupPolicyCommandOutput) => void
  ): void;
  deleteGroupPolicy(
    args: DeleteGroupPolicyCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: DeleteGroupPolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteInstanceProfileCommand}
   */
  deleteInstanceProfile(
    args: DeleteInstanceProfileCommandInput,
    options?: IAMRequestOptions
  ): Promise<DeleteInstanceProfileCommandOutput>;
  deleteInstanceProfile(
    args: DeleteInstanceProfileCommandInput,
    cb: (err: any, data?: DeleteInstanceProfileCommandOutput) => void
  ): void;
  deleteInstanceProfile(
    args: DeleteInstanceProfileCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: DeleteInstanceProfileCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteLoginProfileCommand}
   */
  deleteLoginProfile(): Promise<DeleteLoginProfileCommandOutput>;
  deleteLoginProfile(
    args: DeleteLoginProfileCommandInput,
    options?: IAMRequestOptions
  ): Promise<DeleteLoginProfileCommandOutput>;
  deleteLoginProfile(
    args: DeleteLoginProfileCommandInput,
    cb: (err: any, data?: DeleteLoginProfileCommandOutput) => void
  ): void;
  deleteLoginProfile(
    args: DeleteLoginProfileCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: DeleteLoginProfileCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteOpenIDConnectProviderCommand}
   */
  deleteOpenIDConnectProvider(
    args: DeleteOpenIDConnectProviderCommandInput,
    options?: IAMRequestOptions
  ): Promise<DeleteOpenIDConnectProviderCommandOutput>;
  deleteOpenIDConnectProvider(
    args: DeleteOpenIDConnectProviderCommandInput,
    cb: (err: any, data?: DeleteOpenIDConnectProviderCommandOutput) => void
  ): void;
  deleteOpenIDConnectProvider(
    args: DeleteOpenIDConnectProviderCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: DeleteOpenIDConnectProviderCommandOutput) => void
  ): void;

  /**
   * @see {@link DeletePolicyCommand}
   */
  deletePolicy(
    args: DeletePolicyCommandInput,
    options?: IAMRequestOptions
  ): Promise<DeletePolicyCommandOutput>;
  deletePolicy(
    args: DeletePolicyCommandInput,
    cb: (err: any, data?: DeletePolicyCommandOutput) => void
  ): void;
  deletePolicy(
    args: DeletePolicyCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: DeletePolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link DeletePolicyVersionCommand}
   */
  deletePolicyVersion(
    args: DeletePolicyVersionCommandInput,
    options?: IAMRequestOptions
  ): Promise<DeletePolicyVersionCommandOutput>;
  deletePolicyVersion(
    args: DeletePolicyVersionCommandInput,
    cb: (err: any, data?: DeletePolicyVersionCommandOutput) => void
  ): void;
  deletePolicyVersion(
    args: DeletePolicyVersionCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: DeletePolicyVersionCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteRoleCommand}
   */
  deleteRole(
    args: DeleteRoleCommandInput,
    options?: IAMRequestOptions
  ): Promise<DeleteRoleCommandOutput>;
  deleteRole(
    args: DeleteRoleCommandInput,
    cb: (err: any, data?: DeleteRoleCommandOutput) => void
  ): void;
  deleteRole(
    args: DeleteRoleCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: DeleteRoleCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteRolePermissionsBoundaryCommand}
   */
  deleteRolePermissionsBoundary(
    args: DeleteRolePermissionsBoundaryCommandInput,
    options?: IAMRequestOptions
  ): Promise<DeleteRolePermissionsBoundaryCommandOutput>;
  deleteRolePermissionsBoundary(
    args: DeleteRolePermissionsBoundaryCommandInput,
    cb: (err: any, data?: DeleteRolePermissionsBoundaryCommandOutput) => void
  ): void;
  deleteRolePermissionsBoundary(
    args: DeleteRolePermissionsBoundaryCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: DeleteRolePermissionsBoundaryCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteRolePolicyCommand}
   */
  deleteRolePolicy(
    args: DeleteRolePolicyCommandInput,
    options?: IAMRequestOptions
  ): Promise<DeleteRolePolicyCommandOutput>;
  deleteRolePolicy(
    args: DeleteRolePolicyCommandInput,
    cb: (err: any, data?: DeleteRolePolicyCommandOutput) => void
  ): void;
  deleteRolePolicy(
    args: DeleteRolePolicyCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: DeleteRolePolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteSAMLProviderCommand}
   */
  deleteSAMLProvider(
    args: DeleteSAMLProviderCommandInput,
    options?: IAMRequestOptions
  ): Promise<DeleteSAMLProviderCommandOutput>;
  deleteSAMLProvider(
    args: DeleteSAMLProviderCommandInput,
    cb: (err: any, data?: DeleteSAMLProviderCommandOutput) => void
  ): void;
  deleteSAMLProvider(
    args: DeleteSAMLProviderCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: DeleteSAMLProviderCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteServerCertificateCommand}
   */
  deleteServerCertificate(
    args: DeleteServerCertificateCommandInput,
    options?: IAMRequestOptions
  ): Promise<DeleteServerCertificateCommandOutput>;
  deleteServerCertificate(
    args: DeleteServerCertificateCommandInput,
    cb: (err: any, data?: DeleteServerCertificateCommandOutput) => void
  ): void;
  deleteServerCertificate(
    args: DeleteServerCertificateCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: DeleteServerCertificateCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteServiceLinkedRoleCommand}
   */
  deleteServiceLinkedRole(
    args: DeleteServiceLinkedRoleCommandInput,
    options?: IAMRequestOptions
  ): Promise<DeleteServiceLinkedRoleCommandOutput>;
  deleteServiceLinkedRole(
    args: DeleteServiceLinkedRoleCommandInput,
    cb: (err: any, data?: DeleteServiceLinkedRoleCommandOutput) => void
  ): void;
  deleteServiceLinkedRole(
    args: DeleteServiceLinkedRoleCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: DeleteServiceLinkedRoleCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteServiceSpecificCredentialCommand}
   */
  deleteServiceSpecificCredential(
    args: DeleteServiceSpecificCredentialCommandInput,
    options?: IAMRequestOptions
  ): Promise<DeleteServiceSpecificCredentialCommandOutput>;
  deleteServiceSpecificCredential(
    args: DeleteServiceSpecificCredentialCommandInput,
    cb: (err: any, data?: DeleteServiceSpecificCredentialCommandOutput) => void
  ): void;
  deleteServiceSpecificCredential(
    args: DeleteServiceSpecificCredentialCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: DeleteServiceSpecificCredentialCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteSigningCertificateCommand}
   */
  deleteSigningCertificate(
    args: DeleteSigningCertificateCommandInput,
    options?: IAMRequestOptions
  ): Promise<DeleteSigningCertificateCommandOutput>;
  deleteSigningCertificate(
    args: DeleteSigningCertificateCommandInput,
    cb: (err: any, data?: DeleteSigningCertificateCommandOutput) => void
  ): void;
  deleteSigningCertificate(
    args: DeleteSigningCertificateCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: DeleteSigningCertificateCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteSSHPublicKeyCommand}
   */
  deleteSSHPublicKey(
    args: DeleteSSHPublicKeyCommandInput,
    options?: IAMRequestOptions
  ): Promise<DeleteSSHPublicKeyCommandOutput>;
  deleteSSHPublicKey(
    args: DeleteSSHPublicKeyCommandInput,
    cb: (err: any, data?: DeleteSSHPublicKeyCommandOutput) => void
  ): void;
  deleteSSHPublicKey(
    args: DeleteSSHPublicKeyCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: DeleteSSHPublicKeyCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteUserCommand}
   */
  deleteUser(
    args: DeleteUserCommandInput,
    options?: IAMRequestOptions
  ): Promise<DeleteUserCommandOutput>;
  deleteUser(
    args: DeleteUserCommandInput,
    cb: (err: any, data?: DeleteUserCommandOutput) => void
  ): void;
  deleteUser(
    args: DeleteUserCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: DeleteUserCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteUserPermissionsBoundaryCommand}
   */
  deleteUserPermissionsBoundary(
    args: DeleteUserPermissionsBoundaryCommandInput,
    options?: IAMRequestOptions
  ): Promise<DeleteUserPermissionsBoundaryCommandOutput>;
  deleteUserPermissionsBoundary(
    args: DeleteUserPermissionsBoundaryCommandInput,
    cb: (err: any, data?: DeleteUserPermissionsBoundaryCommandOutput) => void
  ): void;
  deleteUserPermissionsBoundary(
    args: DeleteUserPermissionsBoundaryCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: DeleteUserPermissionsBoundaryCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteUserPolicyCommand}
   */
  deleteUserPolicy(
    args: DeleteUserPolicyCommandInput,
    options?: IAMRequestOptions
  ): Promise<DeleteUserPolicyCommandOutput>;
  deleteUserPolicy(
    args: DeleteUserPolicyCommandInput,
    cb: (err: any, data?: DeleteUserPolicyCommandOutput) => void
  ): void;
  deleteUserPolicy(
    args: DeleteUserPolicyCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: DeleteUserPolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteVirtualMFADeviceCommand}
   */
  deleteVirtualMFADevice(
    args: DeleteVirtualMFADeviceCommandInput,
    options?: IAMRequestOptions
  ): Promise<DeleteVirtualMFADeviceCommandOutput>;
  deleteVirtualMFADevice(
    args: DeleteVirtualMFADeviceCommandInput,
    cb: (err: any, data?: DeleteVirtualMFADeviceCommandOutput) => void
  ): void;
  deleteVirtualMFADevice(
    args: DeleteVirtualMFADeviceCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: DeleteVirtualMFADeviceCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteWorkloadIdentityProviderCommand}
   */
  deleteWorkloadIdentityProvider(
    args: DeleteWorkloadIdentityProviderCommandInput,
    options?: IAMRequestOptions
  ): Promise<DeleteWorkloadIdentityProviderCommandOutput>;
  deleteWorkloadIdentityProvider(
    args: DeleteWorkloadIdentityProviderCommandInput,
    cb: (err: any, data?: DeleteWorkloadIdentityProviderCommandOutput) => void
  ): void;
  deleteWorkloadIdentityProvider(
    args: DeleteWorkloadIdentityProviderCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: DeleteWorkloadIdentityProviderCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteWorkloadIdentityProviderOutboundSignerCommand}
   */
  deleteWorkloadIdentityProviderOutboundSigner(
    args: DeleteWorkloadIdentityProviderOutboundSignerCommandInput,
    options?: IAMRequestOptions
  ): Promise<DeleteWorkloadIdentityProviderOutboundSignerCommandOutput>;
  deleteWorkloadIdentityProviderOutboundSigner(
    args: DeleteWorkloadIdentityProviderOutboundSignerCommandInput,
    cb: (err: any, data?: DeleteWorkloadIdentityProviderOutboundSignerCommandOutput) => void
  ): void;
  deleteWorkloadIdentityProviderOutboundSigner(
    args: DeleteWorkloadIdentityProviderOutboundSignerCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: DeleteWorkloadIdentityProviderOutboundSignerCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteWorkloadIdentityProviderResourcePolicyCommand}
   */
  deleteWorkloadIdentityProviderResourcePolicy(
    args: DeleteWorkloadIdentityProviderResourcePolicyCommandInput,
    options?: IAMRequestOptions
  ): Promise<DeleteWorkloadIdentityProviderResourcePolicyCommandOutput>;
  deleteWorkloadIdentityProviderResourcePolicy(
    args: DeleteWorkloadIdentityProviderResourcePolicyCommandInput,
    cb: (err: any, data?: DeleteWorkloadIdentityProviderResourcePolicyCommandOutput) => void
  ): void;
  deleteWorkloadIdentityProviderResourcePolicy(
    args: DeleteWorkloadIdentityProviderResourcePolicyCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: DeleteWorkloadIdentityProviderResourcePolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteWorkloadIdentityTemplateCommand}
   */
  deleteWorkloadIdentityTemplate(
    args: DeleteWorkloadIdentityTemplateCommandInput,
    options?: IAMRequestOptions
  ): Promise<DeleteWorkloadIdentityTemplateCommandOutput>;
  deleteWorkloadIdentityTemplate(
    args: DeleteWorkloadIdentityTemplateCommandInput,
    cb: (err: any, data?: DeleteWorkloadIdentityTemplateCommandOutput) => void
  ): void;
  deleteWorkloadIdentityTemplate(
    args: DeleteWorkloadIdentityTemplateCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: DeleteWorkloadIdentityTemplateCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteWorkloadIdentityTemplateAttestationPolicyCommand}
   */
  deleteWorkloadIdentityTemplateAttestationPolicy(
    args: DeleteWorkloadIdentityTemplateAttestationPolicyCommandInput,
    options?: IAMRequestOptions
  ): Promise<DeleteWorkloadIdentityTemplateAttestationPolicyCommandOutput>;
  deleteWorkloadIdentityTemplateAttestationPolicy(
    args: DeleteWorkloadIdentityTemplateAttestationPolicyCommandInput,
    cb: (err: any, data?: DeleteWorkloadIdentityTemplateAttestationPolicyCommandOutput) => void
  ): void;
  deleteWorkloadIdentityTemplateAttestationPolicy(
    args: DeleteWorkloadIdentityTemplateAttestationPolicyCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: DeleteWorkloadIdentityTemplateAttestationPolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link DetachGroupPolicyCommand}
   */
  detachGroupPolicy(
    args: DetachGroupPolicyCommandInput,
    options?: IAMRequestOptions
  ): Promise<DetachGroupPolicyCommandOutput>;
  detachGroupPolicy(
    args: DetachGroupPolicyCommandInput,
    cb: (err: any, data?: DetachGroupPolicyCommandOutput) => void
  ): void;
  detachGroupPolicy(
    args: DetachGroupPolicyCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: DetachGroupPolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link DetachRolePolicyCommand}
   */
  detachRolePolicy(
    args: DetachRolePolicyCommandInput,
    options?: IAMRequestOptions
  ): Promise<DetachRolePolicyCommandOutput>;
  detachRolePolicy(
    args: DetachRolePolicyCommandInput,
    cb: (err: any, data?: DetachRolePolicyCommandOutput) => void
  ): void;
  detachRolePolicy(
    args: DetachRolePolicyCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: DetachRolePolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link DetachUserPolicyCommand}
   */
  detachUserPolicy(
    args: DetachUserPolicyCommandInput,
    options?: IAMRequestOptions
  ): Promise<DetachUserPolicyCommandOutput>;
  detachUserPolicy(
    args: DetachUserPolicyCommandInput,
    cb: (err: any, data?: DetachUserPolicyCommandOutput) => void
  ): void;
  detachUserPolicy(
    args: DetachUserPolicyCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: DetachUserPolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link DisableOrganizationLevelResourcesCommand}
   */
  disableOrganizationLevelResources(): Promise<DisableOrganizationLevelResourcesCommandOutput>;
  disableOrganizationLevelResources(
    args: DisableOrganizationLevelResourcesCommandInput,
    options?: IAMRequestOptions
  ): Promise<DisableOrganizationLevelResourcesCommandOutput>;
  disableOrganizationLevelResources(
    args: DisableOrganizationLevelResourcesCommandInput,
    cb: (err: any, data?: DisableOrganizationLevelResourcesCommandOutput) => void
  ): void;
  disableOrganizationLevelResources(
    args: DisableOrganizationLevelResourcesCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: DisableOrganizationLevelResourcesCommandOutput) => void
  ): void;

  /**
   * @see {@link DisableOrganizationsRootCredentialsManagementCommand}
   */
  disableOrganizationsRootCredentialsManagement(): Promise<DisableOrganizationsRootCredentialsManagementCommandOutput>;
  disableOrganizationsRootCredentialsManagement(
    args: DisableOrganizationsRootCredentialsManagementCommandInput,
    options?: IAMRequestOptions
  ): Promise<DisableOrganizationsRootCredentialsManagementCommandOutput>;
  disableOrganizationsRootCredentialsManagement(
    args: DisableOrganizationsRootCredentialsManagementCommandInput,
    cb: (err: any, data?: DisableOrganizationsRootCredentialsManagementCommandOutput) => void
  ): void;
  disableOrganizationsRootCredentialsManagement(
    args: DisableOrganizationsRootCredentialsManagementCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: DisableOrganizationsRootCredentialsManagementCommandOutput) => void
  ): void;

  /**
   * @see {@link DisableOrganizationsRootSessionsCommand}
   */
  disableOrganizationsRootSessions(): Promise<DisableOrganizationsRootSessionsCommandOutput>;
  disableOrganizationsRootSessions(
    args: DisableOrganizationsRootSessionsCommandInput,
    options?: IAMRequestOptions
  ): Promise<DisableOrganizationsRootSessionsCommandOutput>;
  disableOrganizationsRootSessions(
    args: DisableOrganizationsRootSessionsCommandInput,
    cb: (err: any, data?: DisableOrganizationsRootSessionsCommandOutput) => void
  ): void;
  disableOrganizationsRootSessions(
    args: DisableOrganizationsRootSessionsCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: DisableOrganizationsRootSessionsCommandOutput) => void
  ): void;

  /**
   * @see {@link DisableOutboundWebIdentityFederationCommand}
   */
  disableOutboundWebIdentityFederation(): Promise<DisableOutboundWebIdentityFederationCommandOutput>;
  disableOutboundWebIdentityFederation(
    args: DisableOutboundWebIdentityFederationCommandInput,
    options?: IAMRequestOptions
  ): Promise<DisableOutboundWebIdentityFederationCommandOutput>;
  disableOutboundWebIdentityFederation(
    args: DisableOutboundWebIdentityFederationCommandInput,
    cb: (err: any, data?: DisableOutboundWebIdentityFederationCommandOutput) => void
  ): void;
  disableOutboundWebIdentityFederation(
    args: DisableOutboundWebIdentityFederationCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: DisableOutboundWebIdentityFederationCommandOutput) => void
  ): void;

  /**
   * @see {@link DisableWorkloadIdentityProviderOutboundSignerCommand}
   */
  disableWorkloadIdentityProviderOutboundSigner(
    args: DisableWorkloadIdentityProviderOutboundSignerCommandInput,
    options?: IAMRequestOptions
  ): Promise<DisableWorkloadIdentityProviderOutboundSignerCommandOutput>;
  disableWorkloadIdentityProviderOutboundSigner(
    args: DisableWorkloadIdentityProviderOutboundSignerCommandInput,
    cb: (err: any, data?: DisableWorkloadIdentityProviderOutboundSignerCommandOutput) => void
  ): void;
  disableWorkloadIdentityProviderOutboundSigner(
    args: DisableWorkloadIdentityProviderOutboundSignerCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: DisableWorkloadIdentityProviderOutboundSignerCommandOutput) => void
  ): void;

  /**
   * @see {@link EnableMFADeviceCommand}
   */
  enableMFADevice(
    args: EnableMFADeviceCommandInput,
    options?: IAMRequestOptions
  ): Promise<EnableMFADeviceCommandOutput>;
  enableMFADevice(
    args: EnableMFADeviceCommandInput,
    cb: (err: any, data?: EnableMFADeviceCommandOutput) => void
  ): void;
  enableMFADevice(
    args: EnableMFADeviceCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: EnableMFADeviceCommandOutput) => void
  ): void;

  /**
   * @see {@link EnableOrganizationLevelResourcesCommand}
   */
  enableOrganizationLevelResources(): Promise<EnableOrganizationLevelResourcesCommandOutput>;
  enableOrganizationLevelResources(
    args: EnableOrganizationLevelResourcesCommandInput,
    options?: IAMRequestOptions
  ): Promise<EnableOrganizationLevelResourcesCommandOutput>;
  enableOrganizationLevelResources(
    args: EnableOrganizationLevelResourcesCommandInput,
    cb: (err: any, data?: EnableOrganizationLevelResourcesCommandOutput) => void
  ): void;
  enableOrganizationLevelResources(
    args: EnableOrganizationLevelResourcesCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: EnableOrganizationLevelResourcesCommandOutput) => void
  ): void;

  /**
   * @see {@link EnableOrganizationsRootCredentialsManagementCommand}
   */
  enableOrganizationsRootCredentialsManagement(): Promise<EnableOrganizationsRootCredentialsManagementCommandOutput>;
  enableOrganizationsRootCredentialsManagement(
    args: EnableOrganizationsRootCredentialsManagementCommandInput,
    options?: IAMRequestOptions
  ): Promise<EnableOrganizationsRootCredentialsManagementCommandOutput>;
  enableOrganizationsRootCredentialsManagement(
    args: EnableOrganizationsRootCredentialsManagementCommandInput,
    cb: (err: any, data?: EnableOrganizationsRootCredentialsManagementCommandOutput) => void
  ): void;
  enableOrganizationsRootCredentialsManagement(
    args: EnableOrganizationsRootCredentialsManagementCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: EnableOrganizationsRootCredentialsManagementCommandOutput) => void
  ): void;

  /**
   * @see {@link EnableOrganizationsRootSessionsCommand}
   */
  enableOrganizationsRootSessions(): Promise<EnableOrganizationsRootSessionsCommandOutput>;
  enableOrganizationsRootSessions(
    args: EnableOrganizationsRootSessionsCommandInput,
    options?: IAMRequestOptions
  ): Promise<EnableOrganizationsRootSessionsCommandOutput>;
  enableOrganizationsRootSessions(
    args: EnableOrganizationsRootSessionsCommandInput,
    cb: (err: any, data?: EnableOrganizationsRootSessionsCommandOutput) => void
  ): void;
  enableOrganizationsRootSessions(
    args: EnableOrganizationsRootSessionsCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: EnableOrganizationsRootSessionsCommandOutput) => void
  ): void;

  /**
   * @see {@link EnableOutboundWebIdentityFederationCommand}
   */
  enableOutboundWebIdentityFederation(): Promise<EnableOutboundWebIdentityFederationCommandOutput>;
  enableOutboundWebIdentityFederation(
    args: EnableOutboundWebIdentityFederationCommandInput,
    options?: IAMRequestOptions
  ): Promise<EnableOutboundWebIdentityFederationCommandOutput>;
  enableOutboundWebIdentityFederation(
    args: EnableOutboundWebIdentityFederationCommandInput,
    cb: (err: any, data?: EnableOutboundWebIdentityFederationCommandOutput) => void
  ): void;
  enableOutboundWebIdentityFederation(
    args: EnableOutboundWebIdentityFederationCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: EnableOutboundWebIdentityFederationCommandOutput) => void
  ): void;

  /**
   * @see {@link EnableWorkloadIdentityProviderOutboundSignerCommand}
   */
  enableWorkloadIdentityProviderOutboundSigner(
    args: EnableWorkloadIdentityProviderOutboundSignerCommandInput,
    options?: IAMRequestOptions
  ): Promise<EnableWorkloadIdentityProviderOutboundSignerCommandOutput>;
  enableWorkloadIdentityProviderOutboundSigner(
    args: EnableWorkloadIdentityProviderOutboundSignerCommandInput,
    cb: (err: any, data?: EnableWorkloadIdentityProviderOutboundSignerCommandOutput) => void
  ): void;
  enableWorkloadIdentityProviderOutboundSigner(
    args: EnableWorkloadIdentityProviderOutboundSignerCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: EnableWorkloadIdentityProviderOutboundSignerCommandOutput) => void
  ): void;

  /**
   * @see {@link GenerateCredentialReportCommand}
   */
  generateCredentialReport(): Promise<GenerateCredentialReportCommandOutput>;
  generateCredentialReport(
    args: GenerateCredentialReportCommandInput,
    options?: IAMRequestOptions
  ): Promise<GenerateCredentialReportCommandOutput>;
  generateCredentialReport(
    args: GenerateCredentialReportCommandInput,
    cb: (err: any, data?: GenerateCredentialReportCommandOutput) => void
  ): void;
  generateCredentialReport(
    args: GenerateCredentialReportCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: GenerateCredentialReportCommandOutput) => void
  ): void;

  /**
   * @see {@link GenerateOrganizationsAccessReportCommand}
   */
  generateOrganizationsAccessReport(
    args: GenerateOrganizationsAccessReportCommandInput,
    options?: IAMRequestOptions
  ): Promise<GenerateOrganizationsAccessReportCommandOutput>;
  generateOrganizationsAccessReport(
    args: GenerateOrganizationsAccessReportCommandInput,
    cb: (err: any, data?: GenerateOrganizationsAccessReportCommandOutput) => void
  ): void;
  generateOrganizationsAccessReport(
    args: GenerateOrganizationsAccessReportCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: GenerateOrganizationsAccessReportCommandOutput) => void
  ): void;

  /**
   * @see {@link GenerateServiceLastAccessedDetailsCommand}
   */
  generateServiceLastAccessedDetails(
    args: GenerateServiceLastAccessedDetailsCommandInput,
    options?: IAMRequestOptions
  ): Promise<GenerateServiceLastAccessedDetailsCommandOutput>;
  generateServiceLastAccessedDetails(
    args: GenerateServiceLastAccessedDetailsCommandInput,
    cb: (err: any, data?: GenerateServiceLastAccessedDetailsCommandOutput) => void
  ): void;
  generateServiceLastAccessedDetails(
    args: GenerateServiceLastAccessedDetailsCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: GenerateServiceLastAccessedDetailsCommandOutput) => void
  ): void;

  /**
   * @see {@link GetAccessKeyLastUsedCommand}
   */
  getAccessKeyLastUsed(
    args: GetAccessKeyLastUsedCommandInput,
    options?: IAMRequestOptions
  ): Promise<GetAccessKeyLastUsedCommandOutput>;
  getAccessKeyLastUsed(
    args: GetAccessKeyLastUsedCommandInput,
    cb: (err: any, data?: GetAccessKeyLastUsedCommandOutput) => void
  ): void;
  getAccessKeyLastUsed(
    args: GetAccessKeyLastUsedCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: GetAccessKeyLastUsedCommandOutput) => void
  ): void;

  /**
   * @see {@link GetAccountAuthorizationDetailsCommand}
   */
  getAccountAuthorizationDetails(): Promise<GetAccountAuthorizationDetailsCommandOutput>;
  getAccountAuthorizationDetails(
    args: GetAccountAuthorizationDetailsCommandInput,
    options?: IAMRequestOptions
  ): Promise<GetAccountAuthorizationDetailsCommandOutput>;
  getAccountAuthorizationDetails(
    args: GetAccountAuthorizationDetailsCommandInput,
    cb: (err: any, data?: GetAccountAuthorizationDetailsCommandOutput) => void
  ): void;
  getAccountAuthorizationDetails(
    args: GetAccountAuthorizationDetailsCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: GetAccountAuthorizationDetailsCommandOutput) => void
  ): void;

  /**
   * @see {@link GetAccountPasswordPolicyCommand}
   */
  getAccountPasswordPolicy(): Promise<GetAccountPasswordPolicyCommandOutput>;
  getAccountPasswordPolicy(
    args: GetAccountPasswordPolicyCommandInput,
    options?: IAMRequestOptions
  ): Promise<GetAccountPasswordPolicyCommandOutput>;
  getAccountPasswordPolicy(
    args: GetAccountPasswordPolicyCommandInput,
    cb: (err: any, data?: GetAccountPasswordPolicyCommandOutput) => void
  ): void;
  getAccountPasswordPolicy(
    args: GetAccountPasswordPolicyCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: GetAccountPasswordPolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link GetAccountPropertiesCommand}
   */
  getAccountProperties(): Promise<GetAccountPropertiesCommandOutput>;
  getAccountProperties(
    args: GetAccountPropertiesCommandInput,
    options?: IAMRequestOptions
  ): Promise<GetAccountPropertiesCommandOutput>;
  getAccountProperties(
    args: GetAccountPropertiesCommandInput,
    cb: (err: any, data?: GetAccountPropertiesCommandOutput) => void
  ): void;
  getAccountProperties(
    args: GetAccountPropertiesCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: GetAccountPropertiesCommandOutput) => void
  ): void;

  /**
   * @see {@link GetAccountSummaryCommand}
   */
  getAccountSummary(): Promise<GetAccountSummaryCommandOutput>;
  getAccountSummary(
    args: GetAccountSummaryCommandInput,
    options?: IAMRequestOptions
  ): Promise<GetAccountSummaryCommandOutput>;
  getAccountSummary(
    args: GetAccountSummaryCommandInput,
    cb: (err: any, data?: GetAccountSummaryCommandOutput) => void
  ): void;
  getAccountSummary(
    args: GetAccountSummaryCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: GetAccountSummaryCommandOutput) => void
  ): void;

  /**
   * @see {@link GetContextKeysForCustomPolicyCommand}
   */
  getContextKeysForCustomPolicy(
    args: GetContextKeysForCustomPolicyCommandInput,
    options?: IAMRequestOptions
  ): Promise<GetContextKeysForCustomPolicyCommandOutput>;
  getContextKeysForCustomPolicy(
    args: GetContextKeysForCustomPolicyCommandInput,
    cb: (err: any, data?: GetContextKeysForCustomPolicyCommandOutput) => void
  ): void;
  getContextKeysForCustomPolicy(
    args: GetContextKeysForCustomPolicyCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: GetContextKeysForCustomPolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link GetContextKeysForPrincipalPolicyCommand}
   */
  getContextKeysForPrincipalPolicy(
    args: GetContextKeysForPrincipalPolicyCommandInput,
    options?: IAMRequestOptions
  ): Promise<GetContextKeysForPrincipalPolicyCommandOutput>;
  getContextKeysForPrincipalPolicy(
    args: GetContextKeysForPrincipalPolicyCommandInput,
    cb: (err: any, data?: GetContextKeysForPrincipalPolicyCommandOutput) => void
  ): void;
  getContextKeysForPrincipalPolicy(
    args: GetContextKeysForPrincipalPolicyCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: GetContextKeysForPrincipalPolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link GetCredentialReportCommand}
   */
  getCredentialReport(): Promise<GetCredentialReportCommandOutput>;
  getCredentialReport(
    args: GetCredentialReportCommandInput,
    options?: IAMRequestOptions
  ): Promise<GetCredentialReportCommandOutput>;
  getCredentialReport(
    args: GetCredentialReportCommandInput,
    cb: (err: any, data?: GetCredentialReportCommandOutput) => void
  ): void;
  getCredentialReport(
    args: GetCredentialReportCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: GetCredentialReportCommandOutput) => void
  ): void;

  /**
   * @see {@link GetDelegationRequestCommand}
   */
  getDelegationRequest(
    args: GetDelegationRequestCommandInput,
    options?: IAMRequestOptions
  ): Promise<GetDelegationRequestCommandOutput>;
  getDelegationRequest(
    args: GetDelegationRequestCommandInput,
    cb: (err: any, data?: GetDelegationRequestCommandOutput) => void
  ): void;
  getDelegationRequest(
    args: GetDelegationRequestCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: GetDelegationRequestCommandOutput) => void
  ): void;

  /**
   * @see {@link GetGroupCommand}
   */
  getGroup(
    args: GetGroupCommandInput,
    options?: IAMRequestOptions
  ): Promise<GetGroupCommandOutput>;
  getGroup(
    args: GetGroupCommandInput,
    cb: (err: any, data?: GetGroupCommandOutput) => void
  ): void;
  getGroup(
    args: GetGroupCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: GetGroupCommandOutput) => void
  ): void;

  /**
   * @see {@link GetGroupPolicyCommand}
   */
  getGroupPolicy(
    args: GetGroupPolicyCommandInput,
    options?: IAMRequestOptions
  ): Promise<GetGroupPolicyCommandOutput>;
  getGroupPolicy(
    args: GetGroupPolicyCommandInput,
    cb: (err: any, data?: GetGroupPolicyCommandOutput) => void
  ): void;
  getGroupPolicy(
    args: GetGroupPolicyCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: GetGroupPolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link GetHumanReadableSummaryCommand}
   */
  getHumanReadableSummary(
    args: GetHumanReadableSummaryCommandInput,
    options?: IAMRequestOptions
  ): Promise<GetHumanReadableSummaryCommandOutput>;
  getHumanReadableSummary(
    args: GetHumanReadableSummaryCommandInput,
    cb: (err: any, data?: GetHumanReadableSummaryCommandOutput) => void
  ): void;
  getHumanReadableSummary(
    args: GetHumanReadableSummaryCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: GetHumanReadableSummaryCommandOutput) => void
  ): void;

  /**
   * @see {@link GetInstanceProfileCommand}
   */
  getInstanceProfile(
    args: GetInstanceProfileCommandInput,
    options?: IAMRequestOptions
  ): Promise<GetInstanceProfileCommandOutput>;
  getInstanceProfile(
    args: GetInstanceProfileCommandInput,
    cb: (err: any, data?: GetInstanceProfileCommandOutput) => void
  ): void;
  getInstanceProfile(
    args: GetInstanceProfileCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: GetInstanceProfileCommandOutput) => void
  ): void;

  /**
   * @see {@link GetLoginProfileCommand}
   */
  getLoginProfile(): Promise<GetLoginProfileCommandOutput>;
  getLoginProfile(
    args: GetLoginProfileCommandInput,
    options?: IAMRequestOptions
  ): Promise<GetLoginProfileCommandOutput>;
  getLoginProfile(
    args: GetLoginProfileCommandInput,
    cb: (err: any, data?: GetLoginProfileCommandOutput) => void
  ): void;
  getLoginProfile(
    args: GetLoginProfileCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: GetLoginProfileCommandOutput) => void
  ): void;

  /**
   * @see {@link GetMFADeviceCommand}
   */
  getMFADevice(
    args: GetMFADeviceCommandInput,
    options?: IAMRequestOptions
  ): Promise<GetMFADeviceCommandOutput>;
  getMFADevice(
    args: GetMFADeviceCommandInput,
    cb: (err: any, data?: GetMFADeviceCommandOutput) => void
  ): void;
  getMFADevice(
    args: GetMFADeviceCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: GetMFADeviceCommandOutput) => void
  ): void;

  /**
   * @see {@link GetOpenIDConnectProviderCommand}
   */
  getOpenIDConnectProvider(
    args: GetOpenIDConnectProviderCommandInput,
    options?: IAMRequestOptions
  ): Promise<GetOpenIDConnectProviderCommandOutput>;
  getOpenIDConnectProvider(
    args: GetOpenIDConnectProviderCommandInput,
    cb: (err: any, data?: GetOpenIDConnectProviderCommandOutput) => void
  ): void;
  getOpenIDConnectProvider(
    args: GetOpenIDConnectProviderCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: GetOpenIDConnectProviderCommandOutput) => void
  ): void;

  /**
   * @see {@link GetOrganizationsAccessReportCommand}
   */
  getOrganizationsAccessReport(
    args: GetOrganizationsAccessReportCommandInput,
    options?: IAMRequestOptions
  ): Promise<GetOrganizationsAccessReportCommandOutput>;
  getOrganizationsAccessReport(
    args: GetOrganizationsAccessReportCommandInput,
    cb: (err: any, data?: GetOrganizationsAccessReportCommandOutput) => void
  ): void;
  getOrganizationsAccessReport(
    args: GetOrganizationsAccessReportCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: GetOrganizationsAccessReportCommandOutput) => void
  ): void;

  /**
   * @see {@link GetOutboundWebIdentityFederationInfoCommand}
   */
  getOutboundWebIdentityFederationInfo(): Promise<GetOutboundWebIdentityFederationInfoCommandOutput>;
  getOutboundWebIdentityFederationInfo(
    args: GetOutboundWebIdentityFederationInfoCommandInput,
    options?: IAMRequestOptions
  ): Promise<GetOutboundWebIdentityFederationInfoCommandOutput>;
  getOutboundWebIdentityFederationInfo(
    args: GetOutboundWebIdentityFederationInfoCommandInput,
    cb: (err: any, data?: GetOutboundWebIdentityFederationInfoCommandOutput) => void
  ): void;
  getOutboundWebIdentityFederationInfo(
    args: GetOutboundWebIdentityFederationInfoCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: GetOutboundWebIdentityFederationInfoCommandOutput) => void
  ): void;

  /**
   * @see {@link GetPolicyCommand}
   */
  getPolicy(
    args: GetPolicyCommandInput,
    options?: IAMRequestOptions
  ): Promise<GetPolicyCommandOutput>;
  getPolicy(
    args: GetPolicyCommandInput,
    cb: (err: any, data?: GetPolicyCommandOutput) => void
  ): void;
  getPolicy(
    args: GetPolicyCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: GetPolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link GetPolicyVersionCommand}
   */
  getPolicyVersion(
    args: GetPolicyVersionCommandInput,
    options?: IAMRequestOptions
  ): Promise<GetPolicyVersionCommandOutput>;
  getPolicyVersion(
    args: GetPolicyVersionCommandInput,
    cb: (err: any, data?: GetPolicyVersionCommandOutput) => void
  ): void;
  getPolicyVersion(
    args: GetPolicyVersionCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: GetPolicyVersionCommandOutput) => void
  ): void;

  /**
   * @see {@link GetRoleCommand}
   */
  getRole(
    args: GetRoleCommandInput,
    options?: IAMRequestOptions
  ): Promise<GetRoleCommandOutput>;
  getRole(
    args: GetRoleCommandInput,
    cb: (err: any, data?: GetRoleCommandOutput) => void
  ): void;
  getRole(
    args: GetRoleCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: GetRoleCommandOutput) => void
  ): void;

  /**
   * @see {@link GetRolePolicyCommand}
   */
  getRolePolicy(
    args: GetRolePolicyCommandInput,
    options?: IAMRequestOptions
  ): Promise<GetRolePolicyCommandOutput>;
  getRolePolicy(
    args: GetRolePolicyCommandInput,
    cb: (err: any, data?: GetRolePolicyCommandOutput) => void
  ): void;
  getRolePolicy(
    args: GetRolePolicyCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: GetRolePolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link GetRoleTemplateVersionCommand}
   */
  getRoleTemplateVersion(
    args: GetRoleTemplateVersionCommandInput,
    options?: IAMRequestOptions
  ): Promise<GetRoleTemplateVersionCommandOutput>;
  getRoleTemplateVersion(
    args: GetRoleTemplateVersionCommandInput,
    cb: (err: any, data?: GetRoleTemplateVersionCommandOutput) => void
  ): void;
  getRoleTemplateVersion(
    args: GetRoleTemplateVersionCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: GetRoleTemplateVersionCommandOutput) => void
  ): void;

  /**
   * @see {@link GetSAMLProviderCommand}
   */
  getSAMLProvider(
    args: GetSAMLProviderCommandInput,
    options?: IAMRequestOptions
  ): Promise<GetSAMLProviderCommandOutput>;
  getSAMLProvider(
    args: GetSAMLProviderCommandInput,
    cb: (err: any, data?: GetSAMLProviderCommandOutput) => void
  ): void;
  getSAMLProvider(
    args: GetSAMLProviderCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: GetSAMLProviderCommandOutput) => void
  ): void;

  /**
   * @see {@link GetServerCertificateCommand}
   */
  getServerCertificate(
    args: GetServerCertificateCommandInput,
    options?: IAMRequestOptions
  ): Promise<GetServerCertificateCommandOutput>;
  getServerCertificate(
    args: GetServerCertificateCommandInput,
    cb: (err: any, data?: GetServerCertificateCommandOutput) => void
  ): void;
  getServerCertificate(
    args: GetServerCertificateCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: GetServerCertificateCommandOutput) => void
  ): void;

  /**
   * @see {@link GetServiceLastAccessedDetailsCommand}
   */
  getServiceLastAccessedDetails(
    args: GetServiceLastAccessedDetailsCommandInput,
    options?: IAMRequestOptions
  ): Promise<GetServiceLastAccessedDetailsCommandOutput>;
  getServiceLastAccessedDetails(
    args: GetServiceLastAccessedDetailsCommandInput,
    cb: (err: any, data?: GetServiceLastAccessedDetailsCommandOutput) => void
  ): void;
  getServiceLastAccessedDetails(
    args: GetServiceLastAccessedDetailsCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: GetServiceLastAccessedDetailsCommandOutput) => void
  ): void;

  /**
   * @see {@link GetServiceLastAccessedDetailsWithEntitiesCommand}
   */
  getServiceLastAccessedDetailsWithEntities(
    args: GetServiceLastAccessedDetailsWithEntitiesCommandInput,
    options?: IAMRequestOptions
  ): Promise<GetServiceLastAccessedDetailsWithEntitiesCommandOutput>;
  getServiceLastAccessedDetailsWithEntities(
    args: GetServiceLastAccessedDetailsWithEntitiesCommandInput,
    cb: (err: any, data?: GetServiceLastAccessedDetailsWithEntitiesCommandOutput) => void
  ): void;
  getServiceLastAccessedDetailsWithEntities(
    args: GetServiceLastAccessedDetailsWithEntitiesCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: GetServiceLastAccessedDetailsWithEntitiesCommandOutput) => void
  ): void;

  /**
   * @see {@link GetServiceLinkedRoleDeletionStatusCommand}
   */
  getServiceLinkedRoleDeletionStatus(
    args: GetServiceLinkedRoleDeletionStatusCommandInput,
    options?: IAMRequestOptions
  ): Promise<GetServiceLinkedRoleDeletionStatusCommandOutput>;
  getServiceLinkedRoleDeletionStatus(
    args: GetServiceLinkedRoleDeletionStatusCommandInput,
    cb: (err: any, data?: GetServiceLinkedRoleDeletionStatusCommandOutput) => void
  ): void;
  getServiceLinkedRoleDeletionStatus(
    args: GetServiceLinkedRoleDeletionStatusCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: GetServiceLinkedRoleDeletionStatusCommandOutput) => void
  ): void;

  /**
   * @see {@link GetSSHPublicKeyCommand}
   */
  getSSHPublicKey(
    args: GetSSHPublicKeyCommandInput,
    options?: IAMRequestOptions
  ): Promise<GetSSHPublicKeyCommandOutput>;
  getSSHPublicKey(
    args: GetSSHPublicKeyCommandInput,
    cb: (err: any, data?: GetSSHPublicKeyCommandOutput) => void
  ): void;
  getSSHPublicKey(
    args: GetSSHPublicKeyCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: GetSSHPublicKeyCommandOutput) => void
  ): void;

  /**
   * @see {@link GetUserCommand}
   */
  getUser(): Promise<GetUserCommandOutput>;
  getUser(
    args: GetUserCommandInput,
    options?: IAMRequestOptions
  ): Promise<GetUserCommandOutput>;
  getUser(
    args: GetUserCommandInput,
    cb: (err: any, data?: GetUserCommandOutput) => void
  ): void;
  getUser(
    args: GetUserCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: GetUserCommandOutput) => void
  ): void;

  /**
   * @see {@link GetUserPolicyCommand}
   */
  getUserPolicy(
    args: GetUserPolicyCommandInput,
    options?: IAMRequestOptions
  ): Promise<GetUserPolicyCommandOutput>;
  getUserPolicy(
    args: GetUserPolicyCommandInput,
    cb: (err: any, data?: GetUserPolicyCommandOutput) => void
  ): void;
  getUserPolicy(
    args: GetUserPolicyCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: GetUserPolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link GetWorkloadIdentityProviderCommand}
   */
  getWorkloadIdentityProvider(
    args: GetWorkloadIdentityProviderCommandInput,
    options?: IAMRequestOptions
  ): Promise<GetWorkloadIdentityProviderCommandOutput>;
  getWorkloadIdentityProvider(
    args: GetWorkloadIdentityProviderCommandInput,
    cb: (err: any, data?: GetWorkloadIdentityProviderCommandOutput) => void
  ): void;
  getWorkloadIdentityProvider(
    args: GetWorkloadIdentityProviderCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: GetWorkloadIdentityProviderCommandOutput) => void
  ): void;

  /**
   * @see {@link GetWorkloadIdentityProviderDeletionStatusCommand}
   */
  getWorkloadIdentityProviderDeletionStatus(
    args: GetWorkloadIdentityProviderDeletionStatusCommandInput,
    options?: IAMRequestOptions
  ): Promise<GetWorkloadIdentityProviderDeletionStatusCommandOutput>;
  getWorkloadIdentityProviderDeletionStatus(
    args: GetWorkloadIdentityProviderDeletionStatusCommandInput,
    cb: (err: any, data?: GetWorkloadIdentityProviderDeletionStatusCommandOutput) => void
  ): void;
  getWorkloadIdentityProviderDeletionStatus(
    args: GetWorkloadIdentityProviderDeletionStatusCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: GetWorkloadIdentityProviderDeletionStatusCommandOutput) => void
  ): void;

  /**
   * @see {@link GetWorkloadIdentityProviderResourcePolicyCommand}
   */
  getWorkloadIdentityProviderResourcePolicy(
    args: GetWorkloadIdentityProviderResourcePolicyCommandInput,
    options?: IAMRequestOptions
  ): Promise<GetWorkloadIdentityProviderResourcePolicyCommandOutput>;
  getWorkloadIdentityProviderResourcePolicy(
    args: GetWorkloadIdentityProviderResourcePolicyCommandInput,
    cb: (err: any, data?: GetWorkloadIdentityProviderResourcePolicyCommandOutput) => void
  ): void;
  getWorkloadIdentityProviderResourcePolicy(
    args: GetWorkloadIdentityProviderResourcePolicyCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: GetWorkloadIdentityProviderResourcePolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link GetWorkloadIdentityTemplateCommand}
   */
  getWorkloadIdentityTemplate(
    args: GetWorkloadIdentityTemplateCommandInput,
    options?: IAMRequestOptions
  ): Promise<GetWorkloadIdentityTemplateCommandOutput>;
  getWorkloadIdentityTemplate(
    args: GetWorkloadIdentityTemplateCommandInput,
    cb: (err: any, data?: GetWorkloadIdentityTemplateCommandOutput) => void
  ): void;
  getWorkloadIdentityTemplate(
    args: GetWorkloadIdentityTemplateCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: GetWorkloadIdentityTemplateCommandOutput) => void
  ): void;

  /**
   * @see {@link GetWorkloadIdentityTemplateAttestationPolicyCommand}
   */
  getWorkloadIdentityTemplateAttestationPolicy(
    args: GetWorkloadIdentityTemplateAttestationPolicyCommandInput,
    options?: IAMRequestOptions
  ): Promise<GetWorkloadIdentityTemplateAttestationPolicyCommandOutput>;
  getWorkloadIdentityTemplateAttestationPolicy(
    args: GetWorkloadIdentityTemplateAttestationPolicyCommandInput,
    cb: (err: any, data?: GetWorkloadIdentityTemplateAttestationPolicyCommandOutput) => void
  ): void;
  getWorkloadIdentityTemplateAttestationPolicy(
    args: GetWorkloadIdentityTemplateAttestationPolicyCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: GetWorkloadIdentityTemplateAttestationPolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link ListAccessKeysCommand}
   */
  listAccessKeys(): Promise<ListAccessKeysCommandOutput>;
  listAccessKeys(
    args: ListAccessKeysCommandInput,
    options?: IAMRequestOptions
  ): Promise<ListAccessKeysCommandOutput>;
  listAccessKeys(
    args: ListAccessKeysCommandInput,
    cb: (err: any, data?: ListAccessKeysCommandOutput) => void
  ): void;
  listAccessKeys(
    args: ListAccessKeysCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: ListAccessKeysCommandOutput) => void
  ): void;

  /**
   * @see {@link ListAccountAliasesCommand}
   */
  listAccountAliases(): Promise<ListAccountAliasesCommandOutput>;
  listAccountAliases(
    args: ListAccountAliasesCommandInput,
    options?: IAMRequestOptions
  ): Promise<ListAccountAliasesCommandOutput>;
  listAccountAliases(
    args: ListAccountAliasesCommandInput,
    cb: (err: any, data?: ListAccountAliasesCommandOutput) => void
  ): void;
  listAccountAliases(
    args: ListAccountAliasesCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: ListAccountAliasesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListAttachedGroupPoliciesCommand}
   */
  listAttachedGroupPolicies(
    args: ListAttachedGroupPoliciesCommandInput,
    options?: IAMRequestOptions
  ): Promise<ListAttachedGroupPoliciesCommandOutput>;
  listAttachedGroupPolicies(
    args: ListAttachedGroupPoliciesCommandInput,
    cb: (err: any, data?: ListAttachedGroupPoliciesCommandOutput) => void
  ): void;
  listAttachedGroupPolicies(
    args: ListAttachedGroupPoliciesCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: ListAttachedGroupPoliciesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListAttachedRolePoliciesCommand}
   */
  listAttachedRolePolicies(
    args: ListAttachedRolePoliciesCommandInput,
    options?: IAMRequestOptions
  ): Promise<ListAttachedRolePoliciesCommandOutput>;
  listAttachedRolePolicies(
    args: ListAttachedRolePoliciesCommandInput,
    cb: (err: any, data?: ListAttachedRolePoliciesCommandOutput) => void
  ): void;
  listAttachedRolePolicies(
    args: ListAttachedRolePoliciesCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: ListAttachedRolePoliciesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListAttachedUserPoliciesCommand}
   */
  listAttachedUserPolicies(
    args: ListAttachedUserPoliciesCommandInput,
    options?: IAMRequestOptions
  ): Promise<ListAttachedUserPoliciesCommandOutput>;
  listAttachedUserPolicies(
    args: ListAttachedUserPoliciesCommandInput,
    cb: (err: any, data?: ListAttachedUserPoliciesCommandOutput) => void
  ): void;
  listAttachedUserPolicies(
    args: ListAttachedUserPoliciesCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: ListAttachedUserPoliciesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListDelegationRequestsCommand}
   */
  listDelegationRequests(): Promise<ListDelegationRequestsCommandOutput>;
  listDelegationRequests(
    args: ListDelegationRequestsCommandInput,
    options?: IAMRequestOptions
  ): Promise<ListDelegationRequestsCommandOutput>;
  listDelegationRequests(
    args: ListDelegationRequestsCommandInput,
    cb: (err: any, data?: ListDelegationRequestsCommandOutput) => void
  ): void;
  listDelegationRequests(
    args: ListDelegationRequestsCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: ListDelegationRequestsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListEntitiesForPolicyCommand}
   */
  listEntitiesForPolicy(
    args: ListEntitiesForPolicyCommandInput,
    options?: IAMRequestOptions
  ): Promise<ListEntitiesForPolicyCommandOutput>;
  listEntitiesForPolicy(
    args: ListEntitiesForPolicyCommandInput,
    cb: (err: any, data?: ListEntitiesForPolicyCommandOutput) => void
  ): void;
  listEntitiesForPolicy(
    args: ListEntitiesForPolicyCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: ListEntitiesForPolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link ListGroupPoliciesCommand}
   */
  listGroupPolicies(
    args: ListGroupPoliciesCommandInput,
    options?: IAMRequestOptions
  ): Promise<ListGroupPoliciesCommandOutput>;
  listGroupPolicies(
    args: ListGroupPoliciesCommandInput,
    cb: (err: any, data?: ListGroupPoliciesCommandOutput) => void
  ): void;
  listGroupPolicies(
    args: ListGroupPoliciesCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: ListGroupPoliciesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListGroupsCommand}
   */
  listGroups(): Promise<ListGroupsCommandOutput>;
  listGroups(
    args: ListGroupsCommandInput,
    options?: IAMRequestOptions
  ): Promise<ListGroupsCommandOutput>;
  listGroups(
    args: ListGroupsCommandInput,
    cb: (err: any, data?: ListGroupsCommandOutput) => void
  ): void;
  listGroups(
    args: ListGroupsCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: ListGroupsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListGroupsForUserCommand}
   */
  listGroupsForUser(
    args: ListGroupsForUserCommandInput,
    options?: IAMRequestOptions
  ): Promise<ListGroupsForUserCommandOutput>;
  listGroupsForUser(
    args: ListGroupsForUserCommandInput,
    cb: (err: any, data?: ListGroupsForUserCommandOutput) => void
  ): void;
  listGroupsForUser(
    args: ListGroupsForUserCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: ListGroupsForUserCommandOutput) => void
  ): void;

  /**
   * @see {@link ListInstanceProfilesCommand}
   */
  listInstanceProfiles(): Promise<ListInstanceProfilesCommandOutput>;
  listInstanceProfiles(
    args: ListInstanceProfilesCommandInput,
    options?: IAMRequestOptions
  ): Promise<ListInstanceProfilesCommandOutput>;
  listInstanceProfiles(
    args: ListInstanceProfilesCommandInput,
    cb: (err: any, data?: ListInstanceProfilesCommandOutput) => void
  ): void;
  listInstanceProfiles(
    args: ListInstanceProfilesCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: ListInstanceProfilesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListInstanceProfilesForRoleCommand}
   */
  listInstanceProfilesForRole(
    args: ListInstanceProfilesForRoleCommandInput,
    options?: IAMRequestOptions
  ): Promise<ListInstanceProfilesForRoleCommandOutput>;
  listInstanceProfilesForRole(
    args: ListInstanceProfilesForRoleCommandInput,
    cb: (err: any, data?: ListInstanceProfilesForRoleCommandOutput) => void
  ): void;
  listInstanceProfilesForRole(
    args: ListInstanceProfilesForRoleCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: ListInstanceProfilesForRoleCommandOutput) => void
  ): void;

  /**
   * @see {@link ListInstanceProfileTagsCommand}
   */
  listInstanceProfileTags(
    args: ListInstanceProfileTagsCommandInput,
    options?: IAMRequestOptions
  ): Promise<ListInstanceProfileTagsCommandOutput>;
  listInstanceProfileTags(
    args: ListInstanceProfileTagsCommandInput,
    cb: (err: any, data?: ListInstanceProfileTagsCommandOutput) => void
  ): void;
  listInstanceProfileTags(
    args: ListInstanceProfileTagsCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: ListInstanceProfileTagsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListMFADevicesCommand}
   */
  listMFADevices(): Promise<ListMFADevicesCommandOutput>;
  listMFADevices(
    args: ListMFADevicesCommandInput,
    options?: IAMRequestOptions
  ): Promise<ListMFADevicesCommandOutput>;
  listMFADevices(
    args: ListMFADevicesCommandInput,
    cb: (err: any, data?: ListMFADevicesCommandOutput) => void
  ): void;
  listMFADevices(
    args: ListMFADevicesCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: ListMFADevicesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListMFADeviceTagsCommand}
   */
  listMFADeviceTags(
    args: ListMFADeviceTagsCommandInput,
    options?: IAMRequestOptions
  ): Promise<ListMFADeviceTagsCommandOutput>;
  listMFADeviceTags(
    args: ListMFADeviceTagsCommandInput,
    cb: (err: any, data?: ListMFADeviceTagsCommandOutput) => void
  ): void;
  listMFADeviceTags(
    args: ListMFADeviceTagsCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: ListMFADeviceTagsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListOpenIDConnectProvidersCommand}
   */
  listOpenIDConnectProviders(): Promise<ListOpenIDConnectProvidersCommandOutput>;
  listOpenIDConnectProviders(
    args: ListOpenIDConnectProvidersCommandInput,
    options?: IAMRequestOptions
  ): Promise<ListOpenIDConnectProvidersCommandOutput>;
  listOpenIDConnectProviders(
    args: ListOpenIDConnectProvidersCommandInput,
    cb: (err: any, data?: ListOpenIDConnectProvidersCommandOutput) => void
  ): void;
  listOpenIDConnectProviders(
    args: ListOpenIDConnectProvidersCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: ListOpenIDConnectProvidersCommandOutput) => void
  ): void;

  /**
   * @see {@link ListOpenIDConnectProviderTagsCommand}
   */
  listOpenIDConnectProviderTags(
    args: ListOpenIDConnectProviderTagsCommandInput,
    options?: IAMRequestOptions
  ): Promise<ListOpenIDConnectProviderTagsCommandOutput>;
  listOpenIDConnectProviderTags(
    args: ListOpenIDConnectProviderTagsCommandInput,
    cb: (err: any, data?: ListOpenIDConnectProviderTagsCommandOutput) => void
  ): void;
  listOpenIDConnectProviderTags(
    args: ListOpenIDConnectProviderTagsCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: ListOpenIDConnectProviderTagsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListOrganizationsFeaturesCommand}
   */
  listOrganizationsFeatures(): Promise<ListOrganizationsFeaturesCommandOutput>;
  listOrganizationsFeatures(
    args: ListOrganizationsFeaturesCommandInput,
    options?: IAMRequestOptions
  ): Promise<ListOrganizationsFeaturesCommandOutput>;
  listOrganizationsFeatures(
    args: ListOrganizationsFeaturesCommandInput,
    cb: (err: any, data?: ListOrganizationsFeaturesCommandOutput) => void
  ): void;
  listOrganizationsFeatures(
    args: ListOrganizationsFeaturesCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: ListOrganizationsFeaturesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListPoliciesCommand}
   */
  listPolicies(): Promise<ListPoliciesCommandOutput>;
  listPolicies(
    args: ListPoliciesCommandInput,
    options?: IAMRequestOptions
  ): Promise<ListPoliciesCommandOutput>;
  listPolicies(
    args: ListPoliciesCommandInput,
    cb: (err: any, data?: ListPoliciesCommandOutput) => void
  ): void;
  listPolicies(
    args: ListPoliciesCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: ListPoliciesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListPoliciesGrantingServiceAccessCommand}
   */
  listPoliciesGrantingServiceAccess(
    args: ListPoliciesGrantingServiceAccessCommandInput,
    options?: IAMRequestOptions
  ): Promise<ListPoliciesGrantingServiceAccessCommandOutput>;
  listPoliciesGrantingServiceAccess(
    args: ListPoliciesGrantingServiceAccessCommandInput,
    cb: (err: any, data?: ListPoliciesGrantingServiceAccessCommandOutput) => void
  ): void;
  listPoliciesGrantingServiceAccess(
    args: ListPoliciesGrantingServiceAccessCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: ListPoliciesGrantingServiceAccessCommandOutput) => void
  ): void;

  /**
   * @see {@link ListPolicyTagsCommand}
   */
  listPolicyTags(
    args: ListPolicyTagsCommandInput,
    options?: IAMRequestOptions
  ): Promise<ListPolicyTagsCommandOutput>;
  listPolicyTags(
    args: ListPolicyTagsCommandInput,
    cb: (err: any, data?: ListPolicyTagsCommandOutput) => void
  ): void;
  listPolicyTags(
    args: ListPolicyTagsCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: ListPolicyTagsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListPolicyVersionsCommand}
   */
  listPolicyVersions(
    args: ListPolicyVersionsCommandInput,
    options?: IAMRequestOptions
  ): Promise<ListPolicyVersionsCommandOutput>;
  listPolicyVersions(
    args: ListPolicyVersionsCommandInput,
    cb: (err: any, data?: ListPolicyVersionsCommandOutput) => void
  ): void;
  listPolicyVersions(
    args: ListPolicyVersionsCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: ListPolicyVersionsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListRolePoliciesCommand}
   */
  listRolePolicies(
    args: ListRolePoliciesCommandInput,
    options?: IAMRequestOptions
  ): Promise<ListRolePoliciesCommandOutput>;
  listRolePolicies(
    args: ListRolePoliciesCommandInput,
    cb: (err: any, data?: ListRolePoliciesCommandOutput) => void
  ): void;
  listRolePolicies(
    args: ListRolePoliciesCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: ListRolePoliciesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListRolesCommand}
   */
  listRoles(): Promise<ListRolesCommandOutput>;
  listRoles(
    args: ListRolesCommandInput,
    options?: IAMRequestOptions
  ): Promise<ListRolesCommandOutput>;
  listRoles(
    args: ListRolesCommandInput,
    cb: (err: any, data?: ListRolesCommandOutput) => void
  ): void;
  listRoles(
    args: ListRolesCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: ListRolesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListRoleTagsCommand}
   */
  listRoleTags(
    args: ListRoleTagsCommandInput,
    options?: IAMRequestOptions
  ): Promise<ListRoleTagsCommandOutput>;
  listRoleTags(
    args: ListRoleTagsCommandInput,
    cb: (err: any, data?: ListRoleTagsCommandOutput) => void
  ): void;
  listRoleTags(
    args: ListRoleTagsCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: ListRoleTagsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListSAMLProvidersCommand}
   */
  listSAMLProviders(): Promise<ListSAMLProvidersCommandOutput>;
  listSAMLProviders(
    args: ListSAMLProvidersCommandInput,
    options?: IAMRequestOptions
  ): Promise<ListSAMLProvidersCommandOutput>;
  listSAMLProviders(
    args: ListSAMLProvidersCommandInput,
    cb: (err: any, data?: ListSAMLProvidersCommandOutput) => void
  ): void;
  listSAMLProviders(
    args: ListSAMLProvidersCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: ListSAMLProvidersCommandOutput) => void
  ): void;

  /**
   * @see {@link ListSAMLProviderTagsCommand}
   */
  listSAMLProviderTags(
    args: ListSAMLProviderTagsCommandInput,
    options?: IAMRequestOptions
  ): Promise<ListSAMLProviderTagsCommandOutput>;
  listSAMLProviderTags(
    args: ListSAMLProviderTagsCommandInput,
    cb: (err: any, data?: ListSAMLProviderTagsCommandOutput) => void
  ): void;
  listSAMLProviderTags(
    args: ListSAMLProviderTagsCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: ListSAMLProviderTagsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListServerCertificatesCommand}
   */
  listServerCertificates(): Promise<ListServerCertificatesCommandOutput>;
  listServerCertificates(
    args: ListServerCertificatesCommandInput,
    options?: IAMRequestOptions
  ): Promise<ListServerCertificatesCommandOutput>;
  listServerCertificates(
    args: ListServerCertificatesCommandInput,
    cb: (err: any, data?: ListServerCertificatesCommandOutput) => void
  ): void;
  listServerCertificates(
    args: ListServerCertificatesCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: ListServerCertificatesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListServerCertificateTagsCommand}
   */
  listServerCertificateTags(
    args: ListServerCertificateTagsCommandInput,
    options?: IAMRequestOptions
  ): Promise<ListServerCertificateTagsCommandOutput>;
  listServerCertificateTags(
    args: ListServerCertificateTagsCommandInput,
    cb: (err: any, data?: ListServerCertificateTagsCommandOutput) => void
  ): void;
  listServerCertificateTags(
    args: ListServerCertificateTagsCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: ListServerCertificateTagsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListServiceSpecificCredentialsCommand}
   */
  listServiceSpecificCredentials(): Promise<ListServiceSpecificCredentialsCommandOutput>;
  listServiceSpecificCredentials(
    args: ListServiceSpecificCredentialsCommandInput,
    options?: IAMRequestOptions
  ): Promise<ListServiceSpecificCredentialsCommandOutput>;
  listServiceSpecificCredentials(
    args: ListServiceSpecificCredentialsCommandInput,
    cb: (err: any, data?: ListServiceSpecificCredentialsCommandOutput) => void
  ): void;
  listServiceSpecificCredentials(
    args: ListServiceSpecificCredentialsCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: ListServiceSpecificCredentialsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListSigningCertificatesCommand}
   */
  listSigningCertificates(): Promise<ListSigningCertificatesCommandOutput>;
  listSigningCertificates(
    args: ListSigningCertificatesCommandInput,
    options?: IAMRequestOptions
  ): Promise<ListSigningCertificatesCommandOutput>;
  listSigningCertificates(
    args: ListSigningCertificatesCommandInput,
    cb: (err: any, data?: ListSigningCertificatesCommandOutput) => void
  ): void;
  listSigningCertificates(
    args: ListSigningCertificatesCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: ListSigningCertificatesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListSSHPublicKeysCommand}
   */
  listSSHPublicKeys(): Promise<ListSSHPublicKeysCommandOutput>;
  listSSHPublicKeys(
    args: ListSSHPublicKeysCommandInput,
    options?: IAMRequestOptions
  ): Promise<ListSSHPublicKeysCommandOutput>;
  listSSHPublicKeys(
    args: ListSSHPublicKeysCommandInput,
    cb: (err: any, data?: ListSSHPublicKeysCommandOutput) => void
  ): void;
  listSSHPublicKeys(
    args: ListSSHPublicKeysCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: ListSSHPublicKeysCommandOutput) => void
  ): void;

  /**
   * @see {@link ListUserPoliciesCommand}
   */
  listUserPolicies(
    args: ListUserPoliciesCommandInput,
    options?: IAMRequestOptions
  ): Promise<ListUserPoliciesCommandOutput>;
  listUserPolicies(
    args: ListUserPoliciesCommandInput,
    cb: (err: any, data?: ListUserPoliciesCommandOutput) => void
  ): void;
  listUserPolicies(
    args: ListUserPoliciesCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: ListUserPoliciesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListUsersCommand}
   */
  listUsers(): Promise<ListUsersCommandOutput>;
  listUsers(
    args: ListUsersCommandInput,
    options?: IAMRequestOptions
  ): Promise<ListUsersCommandOutput>;
  listUsers(
    args: ListUsersCommandInput,
    cb: (err: any, data?: ListUsersCommandOutput) => void
  ): void;
  listUsers(
    args: ListUsersCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: ListUsersCommandOutput) => void
  ): void;

  /**
   * @see {@link ListUserTagsCommand}
   */
  listUserTags(
    args: ListUserTagsCommandInput,
    options?: IAMRequestOptions
  ): Promise<ListUserTagsCommandOutput>;
  listUserTags(
    args: ListUserTagsCommandInput,
    cb: (err: any, data?: ListUserTagsCommandOutput) => void
  ): void;
  listUserTags(
    args: ListUserTagsCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: ListUserTagsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListVirtualMFADevicesCommand}
   */
  listVirtualMFADevices(): Promise<ListVirtualMFADevicesCommandOutput>;
  listVirtualMFADevices(
    args: ListVirtualMFADevicesCommandInput,
    options?: IAMRequestOptions
  ): Promise<ListVirtualMFADevicesCommandOutput>;
  listVirtualMFADevices(
    args: ListVirtualMFADevicesCommandInput,
    cb: (err: any, data?: ListVirtualMFADevicesCommandOutput) => void
  ): void;
  listVirtualMFADevices(
    args: ListVirtualMFADevicesCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: ListVirtualMFADevicesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListWorkloadIdentityProviderOutboundSignersCommand}
   */
  listWorkloadIdentityProviderOutboundSigners(
    args: ListWorkloadIdentityProviderOutboundSignersCommandInput,
    options?: IAMRequestOptions
  ): Promise<ListWorkloadIdentityProviderOutboundSignersCommandOutput>;
  listWorkloadIdentityProviderOutboundSigners(
    args: ListWorkloadIdentityProviderOutboundSignersCommandInput,
    cb: (err: any, data?: ListWorkloadIdentityProviderOutboundSignersCommandOutput) => void
  ): void;
  listWorkloadIdentityProviderOutboundSigners(
    args: ListWorkloadIdentityProviderOutboundSignersCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: ListWorkloadIdentityProviderOutboundSignersCommandOutput) => void
  ): void;

  /**
   * @see {@link ListWorkloadIdentityProvidersCommand}
   */
  listWorkloadIdentityProviders(): Promise<ListWorkloadIdentityProvidersCommandOutput>;
  listWorkloadIdentityProviders(
    args: ListWorkloadIdentityProvidersCommandInput,
    options?: IAMRequestOptions
  ): Promise<ListWorkloadIdentityProvidersCommandOutput>;
  listWorkloadIdentityProviders(
    args: ListWorkloadIdentityProvidersCommandInput,
    cb: (err: any, data?: ListWorkloadIdentityProvidersCommandOutput) => void
  ): void;
  listWorkloadIdentityProviders(
    args: ListWorkloadIdentityProvidersCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: ListWorkloadIdentityProvidersCommandOutput) => void
  ): void;

  /**
   * @see {@link ListWorkloadIdentityProviderTagsCommand}
   */
  listWorkloadIdentityProviderTags(
    args: ListWorkloadIdentityProviderTagsCommandInput,
    options?: IAMRequestOptions
  ): Promise<ListWorkloadIdentityProviderTagsCommandOutput>;
  listWorkloadIdentityProviderTags(
    args: ListWorkloadIdentityProviderTagsCommandInput,
    cb: (err: any, data?: ListWorkloadIdentityProviderTagsCommandOutput) => void
  ): void;
  listWorkloadIdentityProviderTags(
    args: ListWorkloadIdentityProviderTagsCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: ListWorkloadIdentityProviderTagsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListWorkloadIdentityTemplatesCommand}
   */
  listWorkloadIdentityTemplates(
    args: ListWorkloadIdentityTemplatesCommandInput,
    options?: IAMRequestOptions
  ): Promise<ListWorkloadIdentityTemplatesCommandOutput>;
  listWorkloadIdentityTemplates(
    args: ListWorkloadIdentityTemplatesCommandInput,
    cb: (err: any, data?: ListWorkloadIdentityTemplatesCommandOutput) => void
  ): void;
  listWorkloadIdentityTemplates(
    args: ListWorkloadIdentityTemplatesCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: ListWorkloadIdentityTemplatesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListWorkloadIdentityTemplateTagsCommand}
   */
  listWorkloadIdentityTemplateTags(
    args: ListWorkloadIdentityTemplateTagsCommandInput,
    options?: IAMRequestOptions
  ): Promise<ListWorkloadIdentityTemplateTagsCommandOutput>;
  listWorkloadIdentityTemplateTags(
    args: ListWorkloadIdentityTemplateTagsCommandInput,
    cb: (err: any, data?: ListWorkloadIdentityTemplateTagsCommandOutput) => void
  ): void;
  listWorkloadIdentityTemplateTags(
    args: ListWorkloadIdentityTemplateTagsCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: ListWorkloadIdentityTemplateTagsCommandOutput) => void
  ): void;

  /**
   * @see {@link PutAccountPropertiesCommand}
   */
  putAccountProperties(
    args: PutAccountPropertiesCommandInput,
    options?: IAMRequestOptions
  ): Promise<PutAccountPropertiesCommandOutput>;
  putAccountProperties(
    args: PutAccountPropertiesCommandInput,
    cb: (err: any, data?: PutAccountPropertiesCommandOutput) => void
  ): void;
  putAccountProperties(
    args: PutAccountPropertiesCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: PutAccountPropertiesCommandOutput) => void
  ): void;

  /**
   * @see {@link PutGroupPolicyCommand}
   */
  putGroupPolicy(
    args: PutGroupPolicyCommandInput,
    options?: IAMRequestOptions
  ): Promise<PutGroupPolicyCommandOutput>;
  putGroupPolicy(
    args: PutGroupPolicyCommandInput,
    cb: (err: any, data?: PutGroupPolicyCommandOutput) => void
  ): void;
  putGroupPolicy(
    args: PutGroupPolicyCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: PutGroupPolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link PutRolePermissionsBoundaryCommand}
   */
  putRolePermissionsBoundary(
    args: PutRolePermissionsBoundaryCommandInput,
    options?: IAMRequestOptions
  ): Promise<PutRolePermissionsBoundaryCommandOutput>;
  putRolePermissionsBoundary(
    args: PutRolePermissionsBoundaryCommandInput,
    cb: (err: any, data?: PutRolePermissionsBoundaryCommandOutput) => void
  ): void;
  putRolePermissionsBoundary(
    args: PutRolePermissionsBoundaryCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: PutRolePermissionsBoundaryCommandOutput) => void
  ): void;

  /**
   * @see {@link PutRolePolicyCommand}
   */
  putRolePolicy(
    args: PutRolePolicyCommandInput,
    options?: IAMRequestOptions
  ): Promise<PutRolePolicyCommandOutput>;
  putRolePolicy(
    args: PutRolePolicyCommandInput,
    cb: (err: any, data?: PutRolePolicyCommandOutput) => void
  ): void;
  putRolePolicy(
    args: PutRolePolicyCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: PutRolePolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link PutUserPermissionsBoundaryCommand}
   */
  putUserPermissionsBoundary(
    args: PutUserPermissionsBoundaryCommandInput,
    options?: IAMRequestOptions
  ): Promise<PutUserPermissionsBoundaryCommandOutput>;
  putUserPermissionsBoundary(
    args: PutUserPermissionsBoundaryCommandInput,
    cb: (err: any, data?: PutUserPermissionsBoundaryCommandOutput) => void
  ): void;
  putUserPermissionsBoundary(
    args: PutUserPermissionsBoundaryCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: PutUserPermissionsBoundaryCommandOutput) => void
  ): void;

  /**
   * @see {@link PutUserPolicyCommand}
   */
  putUserPolicy(
    args: PutUserPolicyCommandInput,
    options?: IAMRequestOptions
  ): Promise<PutUserPolicyCommandOutput>;
  putUserPolicy(
    args: PutUserPolicyCommandInput,
    cb: (err: any, data?: PutUserPolicyCommandOutput) => void
  ): void;
  putUserPolicy(
    args: PutUserPolicyCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: PutUserPolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link PutWorkloadIdentityProviderResourcePolicyCommand}
   */
  putWorkloadIdentityProviderResourcePolicy(
    args: PutWorkloadIdentityProviderResourcePolicyCommandInput,
    options?: IAMRequestOptions
  ): Promise<PutWorkloadIdentityProviderResourcePolicyCommandOutput>;
  putWorkloadIdentityProviderResourcePolicy(
    args: PutWorkloadIdentityProviderResourcePolicyCommandInput,
    cb: (err: any, data?: PutWorkloadIdentityProviderResourcePolicyCommandOutput) => void
  ): void;
  putWorkloadIdentityProviderResourcePolicy(
    args: PutWorkloadIdentityProviderResourcePolicyCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: PutWorkloadIdentityProviderResourcePolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link PutWorkloadIdentityTemplateAttestationPolicyCommand}
   */
  putWorkloadIdentityTemplateAttestationPolicy(
    args: PutWorkloadIdentityTemplateAttestationPolicyCommandInput,
    options?: IAMRequestOptions
  ): Promise<PutWorkloadIdentityTemplateAttestationPolicyCommandOutput>;
  putWorkloadIdentityTemplateAttestationPolicy(
    args: PutWorkloadIdentityTemplateAttestationPolicyCommandInput,
    cb: (err: any, data?: PutWorkloadIdentityTemplateAttestationPolicyCommandOutput) => void
  ): void;
  putWorkloadIdentityTemplateAttestationPolicy(
    args: PutWorkloadIdentityTemplateAttestationPolicyCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: PutWorkloadIdentityTemplateAttestationPolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link RejectDelegationRequestCommand}
   */
  rejectDelegationRequest(
    args: RejectDelegationRequestCommandInput,
    options?: IAMRequestOptions
  ): Promise<RejectDelegationRequestCommandOutput>;
  rejectDelegationRequest(
    args: RejectDelegationRequestCommandInput,
    cb: (err: any, data?: RejectDelegationRequestCommandOutput) => void
  ): void;
  rejectDelegationRequest(
    args: RejectDelegationRequestCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: RejectDelegationRequestCommandOutput) => void
  ): void;

  /**
   * @see {@link RemoveClientIDFromOpenIDConnectProviderCommand}
   */
  removeClientIDFromOpenIDConnectProvider(
    args: RemoveClientIDFromOpenIDConnectProviderCommandInput,
    options?: IAMRequestOptions
  ): Promise<RemoveClientIDFromOpenIDConnectProviderCommandOutput>;
  removeClientIDFromOpenIDConnectProvider(
    args: RemoveClientIDFromOpenIDConnectProviderCommandInput,
    cb: (err: any, data?: RemoveClientIDFromOpenIDConnectProviderCommandOutput) => void
  ): void;
  removeClientIDFromOpenIDConnectProvider(
    args: RemoveClientIDFromOpenIDConnectProviderCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: RemoveClientIDFromOpenIDConnectProviderCommandOutput) => void
  ): void;

  /**
   * @see {@link RemoveRoleFromInstanceProfileCommand}
   */
  removeRoleFromInstanceProfile(
    args: RemoveRoleFromInstanceProfileCommandInput,
    options?: IAMRequestOptions
  ): Promise<RemoveRoleFromInstanceProfileCommandOutput>;
  removeRoleFromInstanceProfile(
    args: RemoveRoleFromInstanceProfileCommandInput,
    cb: (err: any, data?: RemoveRoleFromInstanceProfileCommandOutput) => void
  ): void;
  removeRoleFromInstanceProfile(
    args: RemoveRoleFromInstanceProfileCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: RemoveRoleFromInstanceProfileCommandOutput) => void
  ): void;

  /**
   * @see {@link RemoveUserFromGroupCommand}
   */
  removeUserFromGroup(
    args: RemoveUserFromGroupCommandInput,
    options?: IAMRequestOptions
  ): Promise<RemoveUserFromGroupCommandOutput>;
  removeUserFromGroup(
    args: RemoveUserFromGroupCommandInput,
    cb: (err: any, data?: RemoveUserFromGroupCommandOutput) => void
  ): void;
  removeUserFromGroup(
    args: RemoveUserFromGroupCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: RemoveUserFromGroupCommandOutput) => void
  ): void;

  /**
   * @see {@link ResetServiceSpecificCredentialCommand}
   */
  resetServiceSpecificCredential(
    args: ResetServiceSpecificCredentialCommandInput,
    options?: IAMRequestOptions
  ): Promise<ResetServiceSpecificCredentialCommandOutput>;
  resetServiceSpecificCredential(
    args: ResetServiceSpecificCredentialCommandInput,
    cb: (err: any, data?: ResetServiceSpecificCredentialCommandOutput) => void
  ): void;
  resetServiceSpecificCredential(
    args: ResetServiceSpecificCredentialCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: ResetServiceSpecificCredentialCommandOutput) => void
  ): void;

  /**
   * @see {@link ResyncMFADeviceCommand}
   */
  resyncMFADevice(
    args: ResyncMFADeviceCommandInput,
    options?: IAMRequestOptions
  ): Promise<ResyncMFADeviceCommandOutput>;
  resyncMFADevice(
    args: ResyncMFADeviceCommandInput,
    cb: (err: any, data?: ResyncMFADeviceCommandOutput) => void
  ): void;
  resyncMFADevice(
    args: ResyncMFADeviceCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: ResyncMFADeviceCommandOutput) => void
  ): void;

  /**
   * @see {@link SendDelegationTokenCommand}
   */
  sendDelegationToken(
    args: SendDelegationTokenCommandInput,
    options?: IAMRequestOptions
  ): Promise<SendDelegationTokenCommandOutput>;
  sendDelegationToken(
    args: SendDelegationTokenCommandInput,
    cb: (err: any, data?: SendDelegationTokenCommandOutput) => void
  ): void;
  sendDelegationToken(
    args: SendDelegationTokenCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: SendDelegationTokenCommandOutput) => void
  ): void;

  /**
   * @see {@link SetDefaultPolicyVersionCommand}
   */
  setDefaultPolicyVersion(
    args: SetDefaultPolicyVersionCommandInput,
    options?: IAMRequestOptions
  ): Promise<SetDefaultPolicyVersionCommandOutput>;
  setDefaultPolicyVersion(
    args: SetDefaultPolicyVersionCommandInput,
    cb: (err: any, data?: SetDefaultPolicyVersionCommandOutput) => void
  ): void;
  setDefaultPolicyVersion(
    args: SetDefaultPolicyVersionCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: SetDefaultPolicyVersionCommandOutput) => void
  ): void;

  /**
   * @see {@link SetSecurityTokenServicePreferencesCommand}
   */
  setSecurityTokenServicePreferences(
    args: SetSecurityTokenServicePreferencesCommandInput,
    options?: IAMRequestOptions
  ): Promise<SetSecurityTokenServicePreferencesCommandOutput>;
  setSecurityTokenServicePreferences(
    args: SetSecurityTokenServicePreferencesCommandInput,
    cb: (err: any, data?: SetSecurityTokenServicePreferencesCommandOutput) => void
  ): void;
  setSecurityTokenServicePreferences(
    args: SetSecurityTokenServicePreferencesCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: SetSecurityTokenServicePreferencesCommandOutput) => void
  ): void;

  /**
   * @see {@link SimulateCustomPolicyCommand}
   */
  simulateCustomPolicy(
    args: SimulateCustomPolicyCommandInput,
    options?: IAMRequestOptions
  ): Promise<SimulateCustomPolicyCommandOutput>;
  simulateCustomPolicy(
    args: SimulateCustomPolicyCommandInput,
    cb: (err: any, data?: SimulateCustomPolicyCommandOutput) => void
  ): void;
  simulateCustomPolicy(
    args: SimulateCustomPolicyCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: SimulateCustomPolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link SimulatePrincipalPolicyCommand}
   */
  simulatePrincipalPolicy(
    args: SimulatePrincipalPolicyCommandInput,
    options?: IAMRequestOptions
  ): Promise<SimulatePrincipalPolicyCommandOutput>;
  simulatePrincipalPolicy(
    args: SimulatePrincipalPolicyCommandInput,
    cb: (err: any, data?: SimulatePrincipalPolicyCommandOutput) => void
  ): void;
  simulatePrincipalPolicy(
    args: SimulatePrincipalPolicyCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: SimulatePrincipalPolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link TagInstanceProfileCommand}
   */
  tagInstanceProfile(
    args: TagInstanceProfileCommandInput,
    options?: IAMRequestOptions
  ): Promise<TagInstanceProfileCommandOutput>;
  tagInstanceProfile(
    args: TagInstanceProfileCommandInput,
    cb: (err: any, data?: TagInstanceProfileCommandOutput) => void
  ): void;
  tagInstanceProfile(
    args: TagInstanceProfileCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: TagInstanceProfileCommandOutput) => void
  ): void;

  /**
   * @see {@link TagMFADeviceCommand}
   */
  tagMFADevice(
    args: TagMFADeviceCommandInput,
    options?: IAMRequestOptions
  ): Promise<TagMFADeviceCommandOutput>;
  tagMFADevice(
    args: TagMFADeviceCommandInput,
    cb: (err: any, data?: TagMFADeviceCommandOutput) => void
  ): void;
  tagMFADevice(
    args: TagMFADeviceCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: TagMFADeviceCommandOutput) => void
  ): void;

  /**
   * @see {@link TagOpenIDConnectProviderCommand}
   */
  tagOpenIDConnectProvider(
    args: TagOpenIDConnectProviderCommandInput,
    options?: IAMRequestOptions
  ): Promise<TagOpenIDConnectProviderCommandOutput>;
  tagOpenIDConnectProvider(
    args: TagOpenIDConnectProviderCommandInput,
    cb: (err: any, data?: TagOpenIDConnectProviderCommandOutput) => void
  ): void;
  tagOpenIDConnectProvider(
    args: TagOpenIDConnectProviderCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: TagOpenIDConnectProviderCommandOutput) => void
  ): void;

  /**
   * @see {@link TagPolicyCommand}
   */
  tagPolicy(
    args: TagPolicyCommandInput,
    options?: IAMRequestOptions
  ): Promise<TagPolicyCommandOutput>;
  tagPolicy(
    args: TagPolicyCommandInput,
    cb: (err: any, data?: TagPolicyCommandOutput) => void
  ): void;
  tagPolicy(
    args: TagPolicyCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: TagPolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link TagRoleCommand}
   */
  tagRole(
    args: TagRoleCommandInput,
    options?: IAMRequestOptions
  ): Promise<TagRoleCommandOutput>;
  tagRole(
    args: TagRoleCommandInput,
    cb: (err: any, data?: TagRoleCommandOutput) => void
  ): void;
  tagRole(
    args: TagRoleCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: TagRoleCommandOutput) => void
  ): void;

  /**
   * @see {@link TagSAMLProviderCommand}
   */
  tagSAMLProvider(
    args: TagSAMLProviderCommandInput,
    options?: IAMRequestOptions
  ): Promise<TagSAMLProviderCommandOutput>;
  tagSAMLProvider(
    args: TagSAMLProviderCommandInput,
    cb: (err: any, data?: TagSAMLProviderCommandOutput) => void
  ): void;
  tagSAMLProvider(
    args: TagSAMLProviderCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: TagSAMLProviderCommandOutput) => void
  ): void;

  /**
   * @see {@link TagServerCertificateCommand}
   */
  tagServerCertificate(
    args: TagServerCertificateCommandInput,
    options?: IAMRequestOptions
  ): Promise<TagServerCertificateCommandOutput>;
  tagServerCertificate(
    args: TagServerCertificateCommandInput,
    cb: (err: any, data?: TagServerCertificateCommandOutput) => void
  ): void;
  tagServerCertificate(
    args: TagServerCertificateCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: TagServerCertificateCommandOutput) => void
  ): void;

  /**
   * @see {@link TagUserCommand}
   */
  tagUser(
    args: TagUserCommandInput,
    options?: IAMRequestOptions
  ): Promise<TagUserCommandOutput>;
  tagUser(
    args: TagUserCommandInput,
    cb: (err: any, data?: TagUserCommandOutput) => void
  ): void;
  tagUser(
    args: TagUserCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: TagUserCommandOutput) => void
  ): void;

  /**
   * @see {@link TagWorkloadIdentityProviderCommand}
   */
  tagWorkloadIdentityProvider(
    args: TagWorkloadIdentityProviderCommandInput,
    options?: IAMRequestOptions
  ): Promise<TagWorkloadIdentityProviderCommandOutput>;
  tagWorkloadIdentityProvider(
    args: TagWorkloadIdentityProviderCommandInput,
    cb: (err: any, data?: TagWorkloadIdentityProviderCommandOutput) => void
  ): void;
  tagWorkloadIdentityProvider(
    args: TagWorkloadIdentityProviderCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: TagWorkloadIdentityProviderCommandOutput) => void
  ): void;

  /**
   * @see {@link TagWorkloadIdentityTemplateCommand}
   */
  tagWorkloadIdentityTemplate(
    args: TagWorkloadIdentityTemplateCommandInput,
    options?: IAMRequestOptions
  ): Promise<TagWorkloadIdentityTemplateCommandOutput>;
  tagWorkloadIdentityTemplate(
    args: TagWorkloadIdentityTemplateCommandInput,
    cb: (err: any, data?: TagWorkloadIdentityTemplateCommandOutput) => void
  ): void;
  tagWorkloadIdentityTemplate(
    args: TagWorkloadIdentityTemplateCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: TagWorkloadIdentityTemplateCommandOutput) => void
  ): void;

  /**
   * @see {@link UntagInstanceProfileCommand}
   */
  untagInstanceProfile(
    args: UntagInstanceProfileCommandInput,
    options?: IAMRequestOptions
  ): Promise<UntagInstanceProfileCommandOutput>;
  untagInstanceProfile(
    args: UntagInstanceProfileCommandInput,
    cb: (err: any, data?: UntagInstanceProfileCommandOutput) => void
  ): void;
  untagInstanceProfile(
    args: UntagInstanceProfileCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: UntagInstanceProfileCommandOutput) => void
  ): void;

  /**
   * @see {@link UntagMFADeviceCommand}
   */
  untagMFADevice(
    args: UntagMFADeviceCommandInput,
    options?: IAMRequestOptions
  ): Promise<UntagMFADeviceCommandOutput>;
  untagMFADevice(
    args: UntagMFADeviceCommandInput,
    cb: (err: any, data?: UntagMFADeviceCommandOutput) => void
  ): void;
  untagMFADevice(
    args: UntagMFADeviceCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: UntagMFADeviceCommandOutput) => void
  ): void;

  /**
   * @see {@link UntagOpenIDConnectProviderCommand}
   */
  untagOpenIDConnectProvider(
    args: UntagOpenIDConnectProviderCommandInput,
    options?: IAMRequestOptions
  ): Promise<UntagOpenIDConnectProviderCommandOutput>;
  untagOpenIDConnectProvider(
    args: UntagOpenIDConnectProviderCommandInput,
    cb: (err: any, data?: UntagOpenIDConnectProviderCommandOutput) => void
  ): void;
  untagOpenIDConnectProvider(
    args: UntagOpenIDConnectProviderCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: UntagOpenIDConnectProviderCommandOutput) => void
  ): void;

  /**
   * @see {@link UntagPolicyCommand}
   */
  untagPolicy(
    args: UntagPolicyCommandInput,
    options?: IAMRequestOptions
  ): Promise<UntagPolicyCommandOutput>;
  untagPolicy(
    args: UntagPolicyCommandInput,
    cb: (err: any, data?: UntagPolicyCommandOutput) => void
  ): void;
  untagPolicy(
    args: UntagPolicyCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: UntagPolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link UntagRoleCommand}
   */
  untagRole(
    args: UntagRoleCommandInput,
    options?: IAMRequestOptions
  ): Promise<UntagRoleCommandOutput>;
  untagRole(
    args: UntagRoleCommandInput,
    cb: (err: any, data?: UntagRoleCommandOutput) => void
  ): void;
  untagRole(
    args: UntagRoleCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: UntagRoleCommandOutput) => void
  ): void;

  /**
   * @see {@link UntagSAMLProviderCommand}
   */
  untagSAMLProvider(
    args: UntagSAMLProviderCommandInput,
    options?: IAMRequestOptions
  ): Promise<UntagSAMLProviderCommandOutput>;
  untagSAMLProvider(
    args: UntagSAMLProviderCommandInput,
    cb: (err: any, data?: UntagSAMLProviderCommandOutput) => void
  ): void;
  untagSAMLProvider(
    args: UntagSAMLProviderCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: UntagSAMLProviderCommandOutput) => void
  ): void;

  /**
   * @see {@link UntagServerCertificateCommand}
   */
  untagServerCertificate(
    args: UntagServerCertificateCommandInput,
    options?: IAMRequestOptions
  ): Promise<UntagServerCertificateCommandOutput>;
  untagServerCertificate(
    args: UntagServerCertificateCommandInput,
    cb: (err: any, data?: UntagServerCertificateCommandOutput) => void
  ): void;
  untagServerCertificate(
    args: UntagServerCertificateCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: UntagServerCertificateCommandOutput) => void
  ): void;

  /**
   * @see {@link UntagUserCommand}
   */
  untagUser(
    args: UntagUserCommandInput,
    options?: IAMRequestOptions
  ): Promise<UntagUserCommandOutput>;
  untagUser(
    args: UntagUserCommandInput,
    cb: (err: any, data?: UntagUserCommandOutput) => void
  ): void;
  untagUser(
    args: UntagUserCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: UntagUserCommandOutput) => void
  ): void;

  /**
   * @see {@link UntagWorkloadIdentityProviderCommand}
   */
  untagWorkloadIdentityProvider(
    args: UntagWorkloadIdentityProviderCommandInput,
    options?: IAMRequestOptions
  ): Promise<UntagWorkloadIdentityProviderCommandOutput>;
  untagWorkloadIdentityProvider(
    args: UntagWorkloadIdentityProviderCommandInput,
    cb: (err: any, data?: UntagWorkloadIdentityProviderCommandOutput) => void
  ): void;
  untagWorkloadIdentityProvider(
    args: UntagWorkloadIdentityProviderCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: UntagWorkloadIdentityProviderCommandOutput) => void
  ): void;

  /**
   * @see {@link UntagWorkloadIdentityTemplateCommand}
   */
  untagWorkloadIdentityTemplate(
    args: UntagWorkloadIdentityTemplateCommandInput,
    options?: IAMRequestOptions
  ): Promise<UntagWorkloadIdentityTemplateCommandOutput>;
  untagWorkloadIdentityTemplate(
    args: UntagWorkloadIdentityTemplateCommandInput,
    cb: (err: any, data?: UntagWorkloadIdentityTemplateCommandOutput) => void
  ): void;
  untagWorkloadIdentityTemplate(
    args: UntagWorkloadIdentityTemplateCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: UntagWorkloadIdentityTemplateCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateAccessKeyCommand}
   */
  updateAccessKey(
    args: UpdateAccessKeyCommandInput,
    options?: IAMRequestOptions
  ): Promise<UpdateAccessKeyCommandOutput>;
  updateAccessKey(
    args: UpdateAccessKeyCommandInput,
    cb: (err: any, data?: UpdateAccessKeyCommandOutput) => void
  ): void;
  updateAccessKey(
    args: UpdateAccessKeyCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: UpdateAccessKeyCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateAccountPasswordPolicyCommand}
   */
  updateAccountPasswordPolicy(): Promise<UpdateAccountPasswordPolicyCommandOutput>;
  updateAccountPasswordPolicy(
    args: UpdateAccountPasswordPolicyCommandInput,
    options?: IAMRequestOptions
  ): Promise<UpdateAccountPasswordPolicyCommandOutput>;
  updateAccountPasswordPolicy(
    args: UpdateAccountPasswordPolicyCommandInput,
    cb: (err: any, data?: UpdateAccountPasswordPolicyCommandOutput) => void
  ): void;
  updateAccountPasswordPolicy(
    args: UpdateAccountPasswordPolicyCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: UpdateAccountPasswordPolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateAssumeRolePolicyCommand}
   */
  updateAssumeRolePolicy(
    args: UpdateAssumeRolePolicyCommandInput,
    options?: IAMRequestOptions
  ): Promise<UpdateAssumeRolePolicyCommandOutput>;
  updateAssumeRolePolicy(
    args: UpdateAssumeRolePolicyCommandInput,
    cb: (err: any, data?: UpdateAssumeRolePolicyCommandOutput) => void
  ): void;
  updateAssumeRolePolicy(
    args: UpdateAssumeRolePolicyCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: UpdateAssumeRolePolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateDelegationRequestCommand}
   */
  updateDelegationRequest(
    args: UpdateDelegationRequestCommandInput,
    options?: IAMRequestOptions
  ): Promise<UpdateDelegationRequestCommandOutput>;
  updateDelegationRequest(
    args: UpdateDelegationRequestCommandInput,
    cb: (err: any, data?: UpdateDelegationRequestCommandOutput) => void
  ): void;
  updateDelegationRequest(
    args: UpdateDelegationRequestCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: UpdateDelegationRequestCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateGroupCommand}
   */
  updateGroup(
    args: UpdateGroupCommandInput,
    options?: IAMRequestOptions
  ): Promise<UpdateGroupCommandOutput>;
  updateGroup(
    args: UpdateGroupCommandInput,
    cb: (err: any, data?: UpdateGroupCommandOutput) => void
  ): void;
  updateGroup(
    args: UpdateGroupCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: UpdateGroupCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateLoginProfileCommand}
   */
  updateLoginProfile(
    args: UpdateLoginProfileCommandInput,
    options?: IAMRequestOptions
  ): Promise<UpdateLoginProfileCommandOutput>;
  updateLoginProfile(
    args: UpdateLoginProfileCommandInput,
    cb: (err: any, data?: UpdateLoginProfileCommandOutput) => void
  ): void;
  updateLoginProfile(
    args: UpdateLoginProfileCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: UpdateLoginProfileCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateOpenIDConnectProviderCommand}
   */
  updateOpenIDConnectProvider(
    args: UpdateOpenIDConnectProviderCommandInput,
    options?: IAMRequestOptions
  ): Promise<UpdateOpenIDConnectProviderCommandOutput>;
  updateOpenIDConnectProvider(
    args: UpdateOpenIDConnectProviderCommandInput,
    cb: (err: any, data?: UpdateOpenIDConnectProviderCommandOutput) => void
  ): void;
  updateOpenIDConnectProvider(
    args: UpdateOpenIDConnectProviderCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: UpdateOpenIDConnectProviderCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateOpenIDConnectProviderThumbprintCommand}
   */
  updateOpenIDConnectProviderThumbprint(
    args: UpdateOpenIDConnectProviderThumbprintCommandInput,
    options?: IAMRequestOptions
  ): Promise<UpdateOpenIDConnectProviderThumbprintCommandOutput>;
  updateOpenIDConnectProviderThumbprint(
    args: UpdateOpenIDConnectProviderThumbprintCommandInput,
    cb: (err: any, data?: UpdateOpenIDConnectProviderThumbprintCommandOutput) => void
  ): void;
  updateOpenIDConnectProviderThumbprint(
    args: UpdateOpenIDConnectProviderThumbprintCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: UpdateOpenIDConnectProviderThumbprintCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateRoleCommand}
   */
  updateRole(
    args: UpdateRoleCommandInput,
    options?: IAMRequestOptions
  ): Promise<UpdateRoleCommandOutput>;
  updateRole(
    args: UpdateRoleCommandInput,
    cb: (err: any, data?: UpdateRoleCommandOutput) => void
  ): void;
  updateRole(
    args: UpdateRoleCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: UpdateRoleCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateRoleDescriptionCommand}
   */
  updateRoleDescription(
    args: UpdateRoleDescriptionCommandInput,
    options?: IAMRequestOptions
  ): Promise<UpdateRoleDescriptionCommandOutput>;
  updateRoleDescription(
    args: UpdateRoleDescriptionCommandInput,
    cb: (err: any, data?: UpdateRoleDescriptionCommandOutput) => void
  ): void;
  updateRoleDescription(
    args: UpdateRoleDescriptionCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: UpdateRoleDescriptionCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateSAMLProviderCommand}
   */
  updateSAMLProvider(
    args: UpdateSAMLProviderCommandInput,
    options?: IAMRequestOptions
  ): Promise<UpdateSAMLProviderCommandOutput>;
  updateSAMLProvider(
    args: UpdateSAMLProviderCommandInput,
    cb: (err: any, data?: UpdateSAMLProviderCommandOutput) => void
  ): void;
  updateSAMLProvider(
    args: UpdateSAMLProviderCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: UpdateSAMLProviderCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateServerCertificateCommand}
   */
  updateServerCertificate(
    args: UpdateServerCertificateCommandInput,
    options?: IAMRequestOptions
  ): Promise<UpdateServerCertificateCommandOutput>;
  updateServerCertificate(
    args: UpdateServerCertificateCommandInput,
    cb: (err: any, data?: UpdateServerCertificateCommandOutput) => void
  ): void;
  updateServerCertificate(
    args: UpdateServerCertificateCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: UpdateServerCertificateCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateServiceSpecificCredentialCommand}
   */
  updateServiceSpecificCredential(
    args: UpdateServiceSpecificCredentialCommandInput,
    options?: IAMRequestOptions
  ): Promise<UpdateServiceSpecificCredentialCommandOutput>;
  updateServiceSpecificCredential(
    args: UpdateServiceSpecificCredentialCommandInput,
    cb: (err: any, data?: UpdateServiceSpecificCredentialCommandOutput) => void
  ): void;
  updateServiceSpecificCredential(
    args: UpdateServiceSpecificCredentialCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: UpdateServiceSpecificCredentialCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateSigningCertificateCommand}
   */
  updateSigningCertificate(
    args: UpdateSigningCertificateCommandInput,
    options?: IAMRequestOptions
  ): Promise<UpdateSigningCertificateCommandOutput>;
  updateSigningCertificate(
    args: UpdateSigningCertificateCommandInput,
    cb: (err: any, data?: UpdateSigningCertificateCommandOutput) => void
  ): void;
  updateSigningCertificate(
    args: UpdateSigningCertificateCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: UpdateSigningCertificateCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateSSHPublicKeyCommand}
   */
  updateSSHPublicKey(
    args: UpdateSSHPublicKeyCommandInput,
    options?: IAMRequestOptions
  ): Promise<UpdateSSHPublicKeyCommandOutput>;
  updateSSHPublicKey(
    args: UpdateSSHPublicKeyCommandInput,
    cb: (err: any, data?: UpdateSSHPublicKeyCommandOutput) => void
  ): void;
  updateSSHPublicKey(
    args: UpdateSSHPublicKeyCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: UpdateSSHPublicKeyCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateUserCommand}
   */
  updateUser(
    args: UpdateUserCommandInput,
    options?: IAMRequestOptions
  ): Promise<UpdateUserCommandOutput>;
  updateUser(
    args: UpdateUserCommandInput,
    cb: (err: any, data?: UpdateUserCommandOutput) => void
  ): void;
  updateUser(
    args: UpdateUserCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: UpdateUserCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateWorkloadIdentityProviderOutboundSignerCommand}
   */
  updateWorkloadIdentityProviderOutboundSigner(
    args: UpdateWorkloadIdentityProviderOutboundSignerCommandInput,
    options?: IAMRequestOptions
  ): Promise<UpdateWorkloadIdentityProviderOutboundSignerCommandOutput>;
  updateWorkloadIdentityProviderOutboundSigner(
    args: UpdateWorkloadIdentityProviderOutboundSignerCommandInput,
    cb: (err: any, data?: UpdateWorkloadIdentityProviderOutboundSignerCommandOutput) => void
  ): void;
  updateWorkloadIdentityProviderOutboundSigner(
    args: UpdateWorkloadIdentityProviderOutboundSignerCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: UpdateWorkloadIdentityProviderOutboundSignerCommandOutput) => void
  ): void;

  /**
   * @see {@link UploadServerCertificateCommand}
   */
  uploadServerCertificate(
    args: UploadServerCertificateCommandInput,
    options?: IAMRequestOptions
  ): Promise<UploadServerCertificateCommandOutput>;
  uploadServerCertificate(
    args: UploadServerCertificateCommandInput,
    cb: (err: any, data?: UploadServerCertificateCommandOutput) => void
  ): void;
  uploadServerCertificate(
    args: UploadServerCertificateCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: UploadServerCertificateCommandOutput) => void
  ): void;

  /**
   * @see {@link UploadSigningCertificateCommand}
   */
  uploadSigningCertificate(
    args: UploadSigningCertificateCommandInput,
    options?: IAMRequestOptions
  ): Promise<UploadSigningCertificateCommandOutput>;
  uploadSigningCertificate(
    args: UploadSigningCertificateCommandInput,
    cb: (err: any, data?: UploadSigningCertificateCommandOutput) => void
  ): void;
  uploadSigningCertificate(
    args: UploadSigningCertificateCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: UploadSigningCertificateCommandOutput) => void
  ): void;

  /**
   * @see {@link UploadSSHPublicKeyCommand}
   */
  uploadSSHPublicKey(
    args: UploadSSHPublicKeyCommandInput,
    options?: IAMRequestOptions
  ): Promise<UploadSSHPublicKeyCommandOutput>;
  uploadSSHPublicKey(
    args: UploadSSHPublicKeyCommandInput,
    cb: (err: any, data?: UploadSSHPublicKeyCommandOutput) => void
  ): void;
  uploadSSHPublicKey(
    args: UploadSSHPublicKeyCommandInput,
    options: IAMRequestOptions,
    cb: (err: any, data?: UploadSSHPublicKeyCommandOutput) => void
  ): void;

  /**
   * @see {@link GetAccountAuthorizationDetailsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link GetAccountAuthorizationDetailsCommandOutput}.
   */
  paginateGetAccountAuthorizationDetails(
    args?: GetAccountAuthorizationDetailsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<GetAccountAuthorizationDetailsCommandOutput>;

  /**
   * @see {@link GetGroupCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link GetGroupCommandOutput}.
   */
  paginateGetGroup(
    args: GetGroupCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<GetGroupCommandOutput, NonNullable<GetGroupCommandOutput["Users"]>[number]>;

  /**
   * @see {@link ListAccessKeysCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListAccessKeysCommandOutput}.
   */
  paginateListAccessKeys(
    args?: ListAccessKeysCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListAccessKeysCommandOutput, NonNullable<ListAccessKeysCommandOutput["AccessKeyMetadata"]>[number]>;

  /**
   * @see {@link ListAccountAliasesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListAccountAliasesCommandOutput}.
   */
  paginateListAccountAliases(
    args?: ListAccountAliasesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListAccountAliasesCommandOutput, NonNullable<ListAccountAliasesCommandOutput["AccountAliases"]>[number]>;

  /**
   * @see {@link ListAttachedGroupPoliciesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListAttachedGroupPoliciesCommandOutput}.
   */
  paginateListAttachedGroupPolicies(
    args: ListAttachedGroupPoliciesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListAttachedGroupPoliciesCommandOutput, NonNullable<ListAttachedGroupPoliciesCommandOutput["AttachedPolicies"]>[number]>;

  /**
   * @see {@link ListAttachedRolePoliciesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListAttachedRolePoliciesCommandOutput}.
   */
  paginateListAttachedRolePolicies(
    args: ListAttachedRolePoliciesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListAttachedRolePoliciesCommandOutput, NonNullable<ListAttachedRolePoliciesCommandOutput["AttachedPolicies"]>[number]>;

  /**
   * @see {@link ListAttachedUserPoliciesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListAttachedUserPoliciesCommandOutput}.
   */
  paginateListAttachedUserPolicies(
    args: ListAttachedUserPoliciesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListAttachedUserPoliciesCommandOutput, NonNullable<ListAttachedUserPoliciesCommandOutput["AttachedPolicies"]>[number]>;

  /**
   * @see {@link ListEntitiesForPolicyCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListEntitiesForPolicyCommandOutput}.
   */
  paginateListEntitiesForPolicy(
    args: ListEntitiesForPolicyCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<ListEntitiesForPolicyCommandOutput>;

  /**
   * @see {@link ListGroupPoliciesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListGroupPoliciesCommandOutput}.
   */
  paginateListGroupPolicies(
    args: ListGroupPoliciesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListGroupPoliciesCommandOutput, NonNullable<ListGroupPoliciesCommandOutput["PolicyNames"]>[number]>;

  /**
   * @see {@link ListGroupsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListGroupsCommandOutput}.
   */
  paginateListGroups(
    args?: ListGroupsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListGroupsCommandOutput, NonNullable<ListGroupsCommandOutput["Groups"]>[number]>;

  /**
   * @see {@link ListGroupsForUserCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListGroupsForUserCommandOutput}.
   */
  paginateListGroupsForUser(
    args: ListGroupsForUserCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListGroupsForUserCommandOutput, NonNullable<ListGroupsForUserCommandOutput["Groups"]>[number]>;

  /**
   * @see {@link ListInstanceProfilesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListInstanceProfilesCommandOutput}.
   */
  paginateListInstanceProfiles(
    args?: ListInstanceProfilesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListInstanceProfilesCommandOutput, NonNullable<ListInstanceProfilesCommandOutput["InstanceProfiles"]>[number]>;

  /**
   * @see {@link ListInstanceProfilesForRoleCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListInstanceProfilesForRoleCommandOutput}.
   */
  paginateListInstanceProfilesForRole(
    args: ListInstanceProfilesForRoleCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListInstanceProfilesForRoleCommandOutput, NonNullable<ListInstanceProfilesForRoleCommandOutput["InstanceProfiles"]>[number]>;

  /**
   * @see {@link ListInstanceProfileTagsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListInstanceProfileTagsCommandOutput}.
   */
  paginateListInstanceProfileTags(
    args: ListInstanceProfileTagsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListInstanceProfileTagsCommandOutput, NonNullable<ListInstanceProfileTagsCommandOutput["Tags"]>[number]>;

  /**
   * @see {@link ListMFADevicesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListMFADevicesCommandOutput}.
   */
  paginateListMFADevices(
    args?: ListMFADevicesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListMFADevicesCommandOutput, NonNullable<ListMFADevicesCommandOutput["MFADevices"]>[number]>;

  /**
   * @see {@link ListMFADeviceTagsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListMFADeviceTagsCommandOutput}.
   */
  paginateListMFADeviceTags(
    args: ListMFADeviceTagsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListMFADeviceTagsCommandOutput, NonNullable<ListMFADeviceTagsCommandOutput["Tags"]>[number]>;

  /**
   * @see {@link ListOpenIDConnectProviderTagsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListOpenIDConnectProviderTagsCommandOutput}.
   */
  paginateListOpenIDConnectProviderTags(
    args: ListOpenIDConnectProviderTagsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListOpenIDConnectProviderTagsCommandOutput, NonNullable<ListOpenIDConnectProviderTagsCommandOutput["Tags"]>[number]>;

  /**
   * @see {@link ListPoliciesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListPoliciesCommandOutput}.
   */
  paginateListPolicies(
    args?: ListPoliciesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListPoliciesCommandOutput, NonNullable<ListPoliciesCommandOutput["Policies"]>[number]>;

  /**
   * @see {@link ListPolicyTagsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListPolicyTagsCommandOutput}.
   */
  paginateListPolicyTags(
    args: ListPolicyTagsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListPolicyTagsCommandOutput, NonNullable<ListPolicyTagsCommandOutput["Tags"]>[number]>;

  /**
   * @see {@link ListPolicyVersionsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListPolicyVersionsCommandOutput}.
   */
  paginateListPolicyVersions(
    args: ListPolicyVersionsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListPolicyVersionsCommandOutput, NonNullable<ListPolicyVersionsCommandOutput["Versions"]>[number]>;

  /**
   * @see {@link ListRolePoliciesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListRolePoliciesCommandOutput}.
   */
  paginateListRolePolicies(
    args: ListRolePoliciesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListRolePoliciesCommandOutput, NonNullable<ListRolePoliciesCommandOutput["PolicyNames"]>[number]>;

  /**
   * @see {@link ListRolesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListRolesCommandOutput}.
   */
  paginateListRoles(
    args?: ListRolesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListRolesCommandOutput, NonNullable<ListRolesCommandOutput["Roles"]>[number]>;

  /**
   * @see {@link ListRoleTagsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListRoleTagsCommandOutput}.
   */
  paginateListRoleTags(
    args: ListRoleTagsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListRoleTagsCommandOutput, NonNullable<ListRoleTagsCommandOutput["Tags"]>[number]>;

  /**
   * @see {@link ListSAMLProviderTagsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListSAMLProviderTagsCommandOutput}.
   */
  paginateListSAMLProviderTags(
    args: ListSAMLProviderTagsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListSAMLProviderTagsCommandOutput, NonNullable<ListSAMLProviderTagsCommandOutput["Tags"]>[number]>;

  /**
   * @see {@link ListServerCertificatesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListServerCertificatesCommandOutput}.
   */
  paginateListServerCertificates(
    args?: ListServerCertificatesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListServerCertificatesCommandOutput, NonNullable<ListServerCertificatesCommandOutput["ServerCertificateMetadataList"]>[number]>;

  /**
   * @see {@link ListServerCertificateTagsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListServerCertificateTagsCommandOutput}.
   */
  paginateListServerCertificateTags(
    args: ListServerCertificateTagsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListServerCertificateTagsCommandOutput, NonNullable<ListServerCertificateTagsCommandOutput["Tags"]>[number]>;

  /**
   * @see {@link ListSigningCertificatesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListSigningCertificatesCommandOutput}.
   */
  paginateListSigningCertificates(
    args?: ListSigningCertificatesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListSigningCertificatesCommandOutput, NonNullable<ListSigningCertificatesCommandOutput["Certificates"]>[number]>;

  /**
   * @see {@link ListSSHPublicKeysCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListSSHPublicKeysCommandOutput}.
   */
  paginateListSSHPublicKeys(
    args?: ListSSHPublicKeysCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListSSHPublicKeysCommandOutput, NonNullable<ListSSHPublicKeysCommandOutput["SSHPublicKeys"]>[number]>;

  /**
   * @see {@link ListUserPoliciesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListUserPoliciesCommandOutput}.
   */
  paginateListUserPolicies(
    args: ListUserPoliciesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListUserPoliciesCommandOutput, NonNullable<ListUserPoliciesCommandOutput["PolicyNames"]>[number]>;

  /**
   * @see {@link ListUsersCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListUsersCommandOutput}.
   */
  paginateListUsers(
    args?: ListUsersCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListUsersCommandOutput, NonNullable<ListUsersCommandOutput["Users"]>[number]>;

  /**
   * @see {@link ListUserTagsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListUserTagsCommandOutput}.
   */
  paginateListUserTags(
    args: ListUserTagsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListUserTagsCommandOutput, NonNullable<ListUserTagsCommandOutput["Tags"]>[number]>;

  /**
   * @see {@link ListVirtualMFADevicesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListVirtualMFADevicesCommandOutput}.
   */
  paginateListVirtualMFADevices(
    args?: ListVirtualMFADevicesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListVirtualMFADevicesCommandOutput, NonNullable<ListVirtualMFADevicesCommandOutput["VirtualMFADevices"]>[number]>;

  /**
   * @see {@link ListWorkloadIdentityProviderOutboundSignersCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListWorkloadIdentityProviderOutboundSignersCommandOutput}.
   */
  paginateListWorkloadIdentityProviderOutboundSigners(
    args: ListWorkloadIdentityProviderOutboundSignersCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListWorkloadIdentityProviderOutboundSignersCommandOutput, NonNullable<ListWorkloadIdentityProviderOutboundSignersCommandOutput["OutboundSigners"]>[number]>;

  /**
   * @see {@link ListWorkloadIdentityProvidersCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListWorkloadIdentityProvidersCommandOutput}.
   */
  paginateListWorkloadIdentityProviders(
    args?: ListWorkloadIdentityProvidersCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListWorkloadIdentityProvidersCommandOutput, NonNullable<ListWorkloadIdentityProvidersCommandOutput["WorkloadIdentityProviders"]>[number]>;

  /**
   * @see {@link ListWorkloadIdentityProviderTagsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListWorkloadIdentityProviderTagsCommandOutput}.
   */
  paginateListWorkloadIdentityProviderTags(
    args: ListWorkloadIdentityProviderTagsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListWorkloadIdentityProviderTagsCommandOutput, NonNullable<ListWorkloadIdentityProviderTagsCommandOutput["Tags"]>[number]>;

  /**
   * @see {@link ListWorkloadIdentityTemplatesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListWorkloadIdentityTemplatesCommandOutput}.
   */
  paginateListWorkloadIdentityTemplates(
    args: ListWorkloadIdentityTemplatesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListWorkloadIdentityTemplatesCommandOutput, NonNullable<ListWorkloadIdentityTemplatesCommandOutput["WorkloadIdentityTemplates"]>[number]>;

  /**
   * @see {@link ListWorkloadIdentityTemplateTagsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListWorkloadIdentityTemplateTagsCommandOutput}.
   */
  paginateListWorkloadIdentityTemplateTags(
    args: ListWorkloadIdentityTemplateTagsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListWorkloadIdentityTemplateTagsCommandOutput, NonNullable<ListWorkloadIdentityTemplateTagsCommandOutput["Tags"]>[number]>;

  /**
   * @see {@link SimulateCustomPolicyCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link SimulateCustomPolicyCommandOutput}.
   */
  paginateSimulateCustomPolicy(
    args: SimulateCustomPolicyCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<SimulateCustomPolicyCommandOutput, NonNullable<SimulateCustomPolicyCommandOutput["EvaluationResults"]>[number]>;

  /**
   * @see {@link SimulatePrincipalPolicyCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link SimulatePrincipalPolicyCommandOutput}.
   */
  paginateSimulatePrincipalPolicy(
    args: SimulatePrincipalPolicyCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<SimulatePrincipalPolicyCommandOutput, NonNullable<SimulatePrincipalPolicyCommandOutput["EvaluationResults"]>[number]>;

  /**
   * @see {@link GetInstanceProfileCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilInstanceProfileExists(
    args: GetInstanceProfileCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<IAM>, "client">
  ): Promise<WaiterResult<GetInstanceProfileCommandOutput>>;

  /**
   * @see {@link GetPolicyCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilPolicyExists(
    args: GetPolicyCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<IAM>, "client">
  ): Promise<WaiterResult<GetPolicyCommandOutput>>;

  /**
   * @see {@link GetRoleCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilRoleExists(
    args: GetRoleCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<IAM>, "client">
  ): Promise<WaiterResult<GetRoleCommandOutput>>;

  /**
   * @see {@link GetUserCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilUserExists(
    args: GetUserCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<IAM>, "client">
  ): Promise<WaiterResult<GetUserCommandOutput>>;
}

/**
 * Identity and Access Management
 *
 * Identity and Access Management (IAM) is a web service for securely controlling access to Amazon Web Services services. With IAM, you
 * can centrally manage users, security credentials such as access keys, and permissions that control which Amazon Web Services resources
 * users and applications can access. For more information about IAM, see [Identity and Access Management
 * (IAM)](http://aws.amazon.com/iam/) and the [Identity and Access Management User
 * Guide](https://docs.aws.amazon.com/IAM/latest/UserGuide/).
 *
 * **Programmatic access to IAM**
 *
 * We recommend that you use the Amazon Web Services SDKs to make programmatic API calls to IAM. The Amazon Web Services SDKs consist of
 * libraries and sample code for various programming languages and platforms (for example, Java, Ruby, .NET, iOS, and Android). The SDKs
 * provide a convenient way to create programmatic access to IAM and Amazon Web Services. For example, the SDKs take care of tasks such as
 * cryptographically signing requests, managing errors, and retrying requests automatically. For more information, see [Tools to build on
 * Amazon Web Services](http://aws.amazon.com/tools/).
 *
 * Alternatively, you can also use the IAM Query API to make direct calls to the IAM service. For more information about calling the IAM
 * Query API, see [Making query requests](https://docs.aws.amazon.com/IAM/latest/UserGuide/IAM_UsingQueryAPI.html) in the *Identity and
 * Access Management User Guide*. IAM supports GET and POST requests for all actions. That is, the API does not require you to use GET for
 * some actions and POST for others. However, GET requests are subject to the limitation size of a URL. Therefore, for operations that
 * require larger sizes, use a POST request.
 *
 * **Signing requests**
 *
 * Requests must be signed using an access key ID and a secret access key. We strongly recommend that you do not use your Amazon Web
 * Services account access key ID and secret access key for everyday work with IAM. You can use the access key ID and secret access key
 * for an IAM user or you can use the Security Token Service to generate temporary security credentials and use those to sign requests.
 *
 * To sign requests, we recommend that you use [Signature Version
 * 4](https://docs.aws.amazon.com/general/latest/gr/signature-version-4.html). If you have an existing application that uses Signature
 * Version 2, you do not have to update it to use Signature Version 4. However, some operations now require Signature Version 4. The
 * documentation for operations that require version 4 indicate this requirement.
 *
 * **Additional resources**
 *
 * - [Amazon Web Services security credentials](https://docs.aws.amazon.com/general/latest/gr/aws-security-credentials.html). This topic
 *   provides general information about the types of credentials used for accessing Amazon Web Services.
 * - [IAM best practices](https://docs.aws.amazon.com/IAM/latest/UserGuide/IAMBestPractices.html). This topic presents a list of
 *   suggestions for using the IAM service to help secure your Amazon Web Services resources.
 * - [Signing Amazon Web Services API requests](https://docs.aws.amazon.com/general/latest/gr/signing_aws_api_requests.html). This set of
 *   topics walk you through the process of signing a request using an access key ID and secret access key.
 *
 * @public
 */
export class IAM extends IAMClient implements IAM {}
createAggregatedClient(commands, IAM, { paginators, waiters });
