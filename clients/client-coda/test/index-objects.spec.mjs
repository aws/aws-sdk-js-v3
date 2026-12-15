import {
  AcceptDelegation$,
  AcceptDelegationCommand,
  AcceptDelegationInput$,
  AcceptDelegationOutput$,
  AcceptDelegationRenewal$,
  AcceptDelegationRenewalCommand,
  AcceptDelegationRenewalInput$,
  AcceptDelegationRenewalOutput$,
  AccessDeniedException,
  AccessDeniedException$,
  AccessGroupDetail$,
  AccessGroupSummary$,
  AssociateCapabilityGrant$,
  AssociateCapabilityGrantCommand,
  AssociateCapabilityGrantInput$,
  AssociateCapabilityGrantOutput$,
  CancelDelegation$,
  CancelDelegationCommand,
  CancelDelegationInput$,
  CancelDelegationOutput$,
  CapabilityDetail$,
  CapabilityGrantDetail$,
  CapabilityGrantSummary$,
  CapabilityParameterDefinition$,
  CapabilitySummary$,
  CapabilityType,
  CapabilityTypeFilter$,
  CODA,
  CODAClient,
  CODAServiceException,
  ConflictException,
  ConflictException$,
  CreateAccessGroup$,
  CreateAccessGroupCommand,
  CreateAccessGroupInput$,
  CreateAccessGroupOutput$,
  CreateCapability$,
  CreateCapabilityCommand,
  CreateCapabilityInput$,
  CreateCapabilityOutput$,
  CreateDelegation$,
  CreateDelegationCommand,
  CreateDelegationInput$,
  CreateDelegationOutput$,
  CreateDelegationRenewal$,
  CreateDelegationRenewalCommand,
  CreateDelegationRenewalInput$,
  CreateDelegationRenewalOutput$,
  CreatePackage$,
  CreatePackageCommand,
  CreatePackageInput$,
  CreatePackageOutput$,
  DelegationAcknowledgment,
  DelegationCapability$,
  DelegationCapabilityParameter$,
  DelegationDetail$,
  DelegationDirection,
  DelegationStatus,
  DelegationStatusFilter$,
  DelegationSummary$,
  DelegationTarget$,
  DelegationTransition$,
  DeleteAccessGroup$,
  DeleteAccessGroupCommand,
  DeleteAccessGroupInput$,
  DeleteAccessGroupOutput$,
  DeleteCapability$,
  DeleteCapabilityCommand,
  DeleteCapabilityInput$,
  DeleteCapabilityOutput$,
  DeletePackage$,
  DeletePackageCommand,
  DeletePackageInput$,
  DeletePackageOutput$,
  DisassociateCapabilityGrant$,
  DisassociateCapabilityGrantCommand,
  DisassociateCapabilityGrantInput$,
  DisassociateCapabilityGrantOutput$,
  FilterComparison,
  GetAccessGroup$,
  GetAccessGroupCommand,
  GetAccessGroupInput$,
  GetAccessGroupOutput$,
  GetAccessGroupPolicy$,
  GetAccessGroupPolicyCommand,
  GetAccessGroupPolicyInput$,
  GetAccessGroupPolicyOutput$,
  GetCapability$,
  GetCapabilityCommand,
  GetCapabilityGrant$,
  GetCapabilityGrantCommand,
  GetCapabilityGrantInput$,
  GetCapabilityGrantOutput$,
  GetCapabilityInput$,
  GetCapabilityOutput$,
  GetDelegation$,
  GetDelegationCommand,
  GetDelegationInput$,
  GetDelegationOutput$,
  GetLinkedAccount$,
  GetLinkedAccountCommand,
  GetLinkedAccountInput$,
  GetLinkedAccountOutput$,
  GetPackage$,
  GetPackageCommand,
  GetPackageInput$,
  GetPackageOutput$,
  GetSettings$,
  GetSettingsCommand,
  GetSettingsInput$,
  GetSettingsOutput$,
  GrantStatus,
  GrantStatusFilter$,
  GrantType,
  GrantTypeFilter$,
  InternalServerException,
  InternalServerException$,
  LinkedAccountDetail$,
  LinkedAccountSummary$,
  ListAccessGroups$,
  ListAccessGroupsCommand,
  ListAccessGroupsInput$,
  ListAccessGroupsOutput$,
  ListCapabilities$,
  ListCapabilitiesCommand,
  ListCapabilitiesInput$,
  ListCapabilitiesOutput$,
  ListCapabilityGrants$,
  ListCapabilityGrantsCommand,
  ListCapabilityGrantsInput$,
  ListCapabilityGrantsOutput$,
  ListDelegations$,
  ListDelegationsCommand,
  ListDelegationsInput$,
  ListDelegationsOutput$,
  ListLinkedAccounts$,
  ListLinkedAccountsCommand,
  ListLinkedAccountsInput$,
  ListLinkedAccountsOutput$,
  ListPackages$,
  ListPackagesCommand,
  ListPackagesInput$,
  ListPackagesOutput$,
  ListTagsForResource$,
  ListTagsForResourceCommand,
  ListTagsForResourceInput$,
  ListTagsForResourceOutput$,
  OrganizationalUnitsTarget$,
  OrganizationTarget$,
  OwnerType,
  PackageDetail$,
  PackageSummary$,
  paginateListAccessGroups,
  paginateListCapabilities,
  paginateListCapabilityGrants,
  paginateListDelegations,
  paginateListLinkedAccounts,
  paginateListPackages,
  ParameterSource,
  ParameterType,
  ParameterValue$,
  PutAccessGroupPolicy$,
  PutAccessGroupPolicyCommand,
  PutAccessGroupPolicyInput$,
  PutAccessGroupPolicyOutput$,
  RejectDelegation$,
  RejectDelegationCommand,
  RejectDelegationInput$,
  RejectDelegationOutput$,
  RejectDelegationRenewal$,
  RejectDelegationRenewalCommand,
  RejectDelegationRenewalInput$,
  RejectDelegationRenewalOutput$,
  RenewalStatus,
  RenewalStatusFilter$,
  ResourceNotFoundException,
  ResourceNotFoundException$,
  ResourceType,
  RevokeDelegation$,
  RevokeDelegationCommand,
  RevokeDelegationInput$,
  RevokeDelegationOutput$,
  ServiceQuotaExceededException,
  ServiceQuotaExceededException$,
  SessionContextMapping$,
  SettingsDetail$,
  StringFilter$,
  TagResource$,
  TagResourceCommand,
  TagResourceInput$,
  TagResourceOutput$,
  ThrottlingException,
  ThrottlingException$,
  UntagResource$,
  UntagResourceCommand,
  UntagResourceInput$,
  UntagResourceOutput$,
  UpdateAccessGroup$,
  UpdateAccessGroupCommand,
  UpdateAccessGroupInput$,
  UpdateAccessGroupOutput$,
  UpdateLinkedAccount$,
  UpdateLinkedAccountCommand,
  UpdateLinkedAccountInput$,
  UpdateLinkedAccountOutput$,
  UpdateSettings$,
  UpdateSettingsCommand,
  UpdateSettingsInput$,
  UpdateSettingsOutput$,
  ValidationException,
  ValidationException$,
} from "../dist-cjs/index.js";
import assert from "node:assert";
// clients
assert(typeof CODAClient === "function");
assert(typeof CODA === "function");
// commands
assert(typeof AcceptDelegationCommand === "function");
assert(typeof AcceptDelegation$ === "object");
assert(typeof AcceptDelegationRenewalCommand === "function");
assert(typeof AcceptDelegationRenewal$ === "object");
assert(typeof AssociateCapabilityGrantCommand === "function");
assert(typeof AssociateCapabilityGrant$ === "object");
assert(typeof CancelDelegationCommand === "function");
assert(typeof CancelDelegation$ === "object");
assert(typeof CreateAccessGroupCommand === "function");
assert(typeof CreateAccessGroup$ === "object");
assert(typeof CreateCapabilityCommand === "function");
assert(typeof CreateCapability$ === "object");
assert(typeof CreateDelegationCommand === "function");
assert(typeof CreateDelegation$ === "object");
assert(typeof CreateDelegationRenewalCommand === "function");
assert(typeof CreateDelegationRenewal$ === "object");
assert(typeof CreatePackageCommand === "function");
assert(typeof CreatePackage$ === "object");
assert(typeof DeleteAccessGroupCommand === "function");
assert(typeof DeleteAccessGroup$ === "object");
assert(typeof DeleteCapabilityCommand === "function");
assert(typeof DeleteCapability$ === "object");
assert(typeof DeletePackageCommand === "function");
assert(typeof DeletePackage$ === "object");
assert(typeof DisassociateCapabilityGrantCommand === "function");
assert(typeof DisassociateCapabilityGrant$ === "object");
assert(typeof GetAccessGroupCommand === "function");
assert(typeof GetAccessGroup$ === "object");
assert(typeof GetAccessGroupPolicyCommand === "function");
assert(typeof GetAccessGroupPolicy$ === "object");
assert(typeof GetCapabilityCommand === "function");
assert(typeof GetCapability$ === "object");
assert(typeof GetCapabilityGrantCommand === "function");
assert(typeof GetCapabilityGrant$ === "object");
assert(typeof GetDelegationCommand === "function");
assert(typeof GetDelegation$ === "object");
assert(typeof GetLinkedAccountCommand === "function");
assert(typeof GetLinkedAccount$ === "object");
assert(typeof GetPackageCommand === "function");
assert(typeof GetPackage$ === "object");
assert(typeof GetSettingsCommand === "function");
assert(typeof GetSettings$ === "object");
assert(typeof ListAccessGroupsCommand === "function");
assert(typeof ListAccessGroups$ === "object");
assert(typeof ListCapabilitiesCommand === "function");
assert(typeof ListCapabilities$ === "object");
assert(typeof ListCapabilityGrantsCommand === "function");
assert(typeof ListCapabilityGrants$ === "object");
assert(typeof ListDelegationsCommand === "function");
assert(typeof ListDelegations$ === "object");
assert(typeof ListLinkedAccountsCommand === "function");
assert(typeof ListLinkedAccounts$ === "object");
assert(typeof ListPackagesCommand === "function");
assert(typeof ListPackages$ === "object");
assert(typeof ListTagsForResourceCommand === "function");
assert(typeof ListTagsForResource$ === "object");
assert(typeof PutAccessGroupPolicyCommand === "function");
assert(typeof PutAccessGroupPolicy$ === "object");
assert(typeof RejectDelegationCommand === "function");
assert(typeof RejectDelegation$ === "object");
assert(typeof RejectDelegationRenewalCommand === "function");
assert(typeof RejectDelegationRenewal$ === "object");
assert(typeof RevokeDelegationCommand === "function");
assert(typeof RevokeDelegation$ === "object");
assert(typeof TagResourceCommand === "function");
assert(typeof TagResource$ === "object");
assert(typeof UntagResourceCommand === "function");
assert(typeof UntagResource$ === "object");
assert(typeof UpdateAccessGroupCommand === "function");
assert(typeof UpdateAccessGroup$ === "object");
assert(typeof UpdateLinkedAccountCommand === "function");
assert(typeof UpdateLinkedAccount$ === "object");
assert(typeof UpdateSettingsCommand === "function");
assert(typeof UpdateSettings$ === "object");
// structural schemas
assert(typeof AcceptDelegationInput$ === "object");
assert(typeof AcceptDelegationOutput$ === "object");
assert(typeof AcceptDelegationRenewalInput$ === "object");
assert(typeof AcceptDelegationRenewalOutput$ === "object");
assert(typeof AccessGroupDetail$ === "object");
assert(typeof AccessGroupSummary$ === "object");
assert(typeof AssociateCapabilityGrantInput$ === "object");
assert(typeof AssociateCapabilityGrantOutput$ === "object");
assert(typeof CancelDelegationInput$ === "object");
assert(typeof CancelDelegationOutput$ === "object");
assert(typeof CapabilityDetail$ === "object");
assert(typeof CapabilityGrantDetail$ === "object");
assert(typeof CapabilityGrantSummary$ === "object");
assert(typeof CapabilityParameterDefinition$ === "object");
assert(typeof CapabilitySummary$ === "object");
assert(typeof CapabilityTypeFilter$ === "object");
assert(typeof CreateAccessGroupInput$ === "object");
assert(typeof CreateAccessGroupOutput$ === "object");
assert(typeof CreateCapabilityInput$ === "object");
assert(typeof CreateCapabilityOutput$ === "object");
assert(typeof CreateDelegationInput$ === "object");
assert(typeof CreateDelegationOutput$ === "object");
assert(typeof CreateDelegationRenewalInput$ === "object");
assert(typeof CreateDelegationRenewalOutput$ === "object");
assert(typeof CreatePackageInput$ === "object");
assert(typeof CreatePackageOutput$ === "object");
assert(typeof DelegationCapability$ === "object");
assert(typeof DelegationCapabilityParameter$ === "object");
assert(typeof DelegationDetail$ === "object");
assert(typeof DelegationStatusFilter$ === "object");
assert(typeof DelegationSummary$ === "object");
assert(typeof DelegationTarget$ === "object");
assert(typeof DelegationTransition$ === "object");
assert(typeof DeleteAccessGroupInput$ === "object");
assert(typeof DeleteAccessGroupOutput$ === "object");
assert(typeof DeleteCapabilityInput$ === "object");
assert(typeof DeleteCapabilityOutput$ === "object");
assert(typeof DeletePackageInput$ === "object");
assert(typeof DeletePackageOutput$ === "object");
assert(typeof DisassociateCapabilityGrantInput$ === "object");
assert(typeof DisassociateCapabilityGrantOutput$ === "object");
assert(typeof GetAccessGroupInput$ === "object");
assert(typeof GetAccessGroupOutput$ === "object");
assert(typeof GetAccessGroupPolicyInput$ === "object");
assert(typeof GetAccessGroupPolicyOutput$ === "object");
assert(typeof GetCapabilityGrantInput$ === "object");
assert(typeof GetCapabilityGrantOutput$ === "object");
assert(typeof GetCapabilityInput$ === "object");
assert(typeof GetCapabilityOutput$ === "object");
assert(typeof GetDelegationInput$ === "object");
assert(typeof GetDelegationOutput$ === "object");
assert(typeof GetLinkedAccountInput$ === "object");
assert(typeof GetLinkedAccountOutput$ === "object");
assert(typeof GetPackageInput$ === "object");
assert(typeof GetPackageOutput$ === "object");
assert(typeof GetSettingsInput$ === "object");
assert(typeof GetSettingsOutput$ === "object");
assert(typeof GrantStatusFilter$ === "object");
assert(typeof GrantTypeFilter$ === "object");
assert(typeof LinkedAccountDetail$ === "object");
assert(typeof LinkedAccountSummary$ === "object");
assert(typeof ListAccessGroupsInput$ === "object");
assert(typeof ListAccessGroupsOutput$ === "object");
assert(typeof ListCapabilitiesInput$ === "object");
assert(typeof ListCapabilitiesOutput$ === "object");
assert(typeof ListCapabilityGrantsInput$ === "object");
assert(typeof ListCapabilityGrantsOutput$ === "object");
assert(typeof ListDelegationsInput$ === "object");
assert(typeof ListDelegationsOutput$ === "object");
assert(typeof ListLinkedAccountsInput$ === "object");
assert(typeof ListLinkedAccountsOutput$ === "object");
assert(typeof ListPackagesInput$ === "object");
assert(typeof ListPackagesOutput$ === "object");
assert(typeof ListTagsForResourceInput$ === "object");
assert(typeof ListTagsForResourceOutput$ === "object");
assert(typeof OrganizationalUnitsTarget$ === "object");
assert(typeof OrganizationTarget$ === "object");
assert(typeof PackageDetail$ === "object");
assert(typeof PackageSummary$ === "object");
assert(typeof ParameterValue$ === "object");
assert(typeof PutAccessGroupPolicyInput$ === "object");
assert(typeof PutAccessGroupPolicyOutput$ === "object");
assert(typeof RejectDelegationInput$ === "object");
assert(typeof RejectDelegationOutput$ === "object");
assert(typeof RejectDelegationRenewalInput$ === "object");
assert(typeof RejectDelegationRenewalOutput$ === "object");
assert(typeof RenewalStatusFilter$ === "object");
assert(typeof RevokeDelegationInput$ === "object");
assert(typeof RevokeDelegationOutput$ === "object");
assert(typeof SessionContextMapping$ === "object");
assert(typeof SettingsDetail$ === "object");
assert(typeof StringFilter$ === "object");
assert(typeof TagResourceInput$ === "object");
assert(typeof TagResourceOutput$ === "object");
assert(typeof UntagResourceInput$ === "object");
assert(typeof UntagResourceOutput$ === "object");
assert(typeof UpdateAccessGroupInput$ === "object");
assert(typeof UpdateAccessGroupOutput$ === "object");
assert(typeof UpdateLinkedAccountInput$ === "object");
assert(typeof UpdateLinkedAccountOutput$ === "object");
assert(typeof UpdateSettingsInput$ === "object");
assert(typeof UpdateSettingsOutput$ === "object");
// enums
assert(typeof CapabilityType === "object");
assert(typeof DelegationAcknowledgment === "object");
assert(typeof DelegationDirection === "object");
assert(typeof DelegationStatus === "object");
assert(typeof FilterComparison === "object");
assert(typeof GrantStatus === "object");
assert(typeof GrantType === "object");
assert(typeof OwnerType === "object");
assert(typeof ParameterSource === "object");
assert(typeof ParameterType === "object");
assert(typeof RenewalStatus === "object");
assert(typeof ResourceType === "object");
// errors
assert(AccessDeniedException.prototype instanceof CODAServiceException);
assert(typeof AccessDeniedException$ === "object");
assert(ConflictException.prototype instanceof CODAServiceException);
assert(typeof ConflictException$ === "object");
assert(InternalServerException.prototype instanceof CODAServiceException);
assert(typeof InternalServerException$ === "object");
assert(ResourceNotFoundException.prototype instanceof CODAServiceException);
assert(typeof ResourceNotFoundException$ === "object");
assert(ServiceQuotaExceededException.prototype instanceof CODAServiceException);
assert(typeof ServiceQuotaExceededException$ === "object");
assert(ThrottlingException.prototype instanceof CODAServiceException);
assert(typeof ThrottlingException$ === "object");
assert(ValidationException.prototype instanceof CODAServiceException);
assert(typeof ValidationException$ === "object");
assert(CODAServiceException.prototype instanceof Error);
// paginators
assert(typeof paginateListAccessGroups === "function");
assert(typeof paginateListCapabilities === "function");
assert(typeof paginateListCapabilityGrants === "function");
assert(typeof paginateListDelegations === "function");
assert(typeof paginateListLinkedAccounts === "function");
assert(typeof paginateListPackages === "function");
console.log(`CODA index test passed.`);
