// smithy-typescript generated code
import { createAggregatedClient } from "@smithy/core/client";
import type {
  HttpHandlerOptions as __HttpHandlerOptions,
  ItemsPaginator,
  MetricsRecorder as __MetricsRecorder,
  PaginationConfiguration,
} from "@smithy/types";

import {
  type AcceptCertificateTransferCommandInput,
  type AcceptCertificateTransferCommandOutput,
  AcceptCertificateTransferCommand,
} from "./commands/AcceptCertificateTransferCommand";
import {
  type AddThingToBillingGroupCommandInput,
  type AddThingToBillingGroupCommandOutput,
  AddThingToBillingGroupCommand,
} from "./commands/AddThingToBillingGroupCommand";
import {
  type AddThingToThingGroupCommandInput,
  type AddThingToThingGroupCommandOutput,
  AddThingToThingGroupCommand,
} from "./commands/AddThingToThingGroupCommand";
import {
  type AssociateSbomWithPackageVersionCommandInput,
  type AssociateSbomWithPackageVersionCommandOutput,
  AssociateSbomWithPackageVersionCommand,
} from "./commands/AssociateSbomWithPackageVersionCommand";
import {
  type AssociateTargetsWithJobCommandInput,
  type AssociateTargetsWithJobCommandOutput,
  AssociateTargetsWithJobCommand,
} from "./commands/AssociateTargetsWithJobCommand";
import {
  type AttachPolicyCommandInput,
  type AttachPolicyCommandOutput,
  AttachPolicyCommand,
} from "./commands/AttachPolicyCommand";
import {
  type AttachPrincipalPolicyCommandInput,
  type AttachPrincipalPolicyCommandOutput,
  AttachPrincipalPolicyCommand,
} from "./commands/AttachPrincipalPolicyCommand";
import {
  type AttachSecurityProfileCommandInput,
  type AttachSecurityProfileCommandOutput,
  AttachSecurityProfileCommand,
} from "./commands/AttachSecurityProfileCommand";
import {
  type AttachThingPrincipalCommandInput,
  type AttachThingPrincipalCommandOutput,
  AttachThingPrincipalCommand,
} from "./commands/AttachThingPrincipalCommand";
import {
  type CancelAuditMitigationActionsTaskCommandInput,
  type CancelAuditMitigationActionsTaskCommandOutput,
  CancelAuditMitigationActionsTaskCommand,
} from "./commands/CancelAuditMitigationActionsTaskCommand";
import {
  type CancelAuditTaskCommandInput,
  type CancelAuditTaskCommandOutput,
  CancelAuditTaskCommand,
} from "./commands/CancelAuditTaskCommand";
import {
  type CancelCertificateTransferCommandInput,
  type CancelCertificateTransferCommandOutput,
  CancelCertificateTransferCommand,
} from "./commands/CancelCertificateTransferCommand";
import {
  type CancelDetectMitigationActionsTaskCommandInput,
  type CancelDetectMitigationActionsTaskCommandOutput,
  CancelDetectMitigationActionsTaskCommand,
} from "./commands/CancelDetectMitigationActionsTaskCommand";
import { type CancelJobCommandInput, type CancelJobCommandOutput, CancelJobCommand } from "./commands/CancelJobCommand";
import {
  type CancelJobExecutionCommandInput,
  type CancelJobExecutionCommandOutput,
  CancelJobExecutionCommand,
} from "./commands/CancelJobExecutionCommand";
import {
  type ClearDefaultAuthorizerCommandInput,
  type ClearDefaultAuthorizerCommandOutput,
  ClearDefaultAuthorizerCommand,
} from "./commands/ClearDefaultAuthorizerCommand";
import {
  type ConfirmTopicRuleDestinationCommandInput,
  type ConfirmTopicRuleDestinationCommandOutput,
  ConfirmTopicRuleDestinationCommand,
} from "./commands/ConfirmTopicRuleDestinationCommand";
import {
  type CreateAuditSuppressionCommandInput,
  type CreateAuditSuppressionCommandOutput,
  CreateAuditSuppressionCommand,
} from "./commands/CreateAuditSuppressionCommand";
import {
  type CreateAuthorizerCommandInput,
  type CreateAuthorizerCommandOutput,
  CreateAuthorizerCommand,
} from "./commands/CreateAuthorizerCommand";
import {
  type CreateBillingGroupCommandInput,
  type CreateBillingGroupCommandOutput,
  CreateBillingGroupCommand,
} from "./commands/CreateBillingGroupCommand";
import {
  type CreateCertificateFromCsrCommandInput,
  type CreateCertificateFromCsrCommandOutput,
  CreateCertificateFromCsrCommand,
} from "./commands/CreateCertificateFromCsrCommand";
import {
  type CreateCertificateProviderCommandInput,
  type CreateCertificateProviderCommandOutput,
  CreateCertificateProviderCommand,
} from "./commands/CreateCertificateProviderCommand";
import {
  type CreateCommandCommandInput,
  type CreateCommandCommandOutput,
  CreateCommandCommand,
} from "./commands/CreateCommandCommand";
import {
  type CreateCustomMetricCommandInput,
  type CreateCustomMetricCommandOutput,
  CreateCustomMetricCommand,
} from "./commands/CreateCustomMetricCommand";
import {
  type CreateDimensionCommandInput,
  type CreateDimensionCommandOutput,
  CreateDimensionCommand,
} from "./commands/CreateDimensionCommand";
import {
  type CreateDomainConfigurationCommandInput,
  type CreateDomainConfigurationCommandOutput,
  CreateDomainConfigurationCommand,
} from "./commands/CreateDomainConfigurationCommand";
import {
  type CreateDynamicThingGroupCommandInput,
  type CreateDynamicThingGroupCommandOutput,
  CreateDynamicThingGroupCommand,
} from "./commands/CreateDynamicThingGroupCommand";
import {
  type CreateFleetMetricCommandInput,
  type CreateFleetMetricCommandOutput,
  CreateFleetMetricCommand,
} from "./commands/CreateFleetMetricCommand";
import { type CreateJobCommandInput, type CreateJobCommandOutput, CreateJobCommand } from "./commands/CreateJobCommand";
import {
  type CreateJobTemplateCommandInput,
  type CreateJobTemplateCommandOutput,
  CreateJobTemplateCommand,
} from "./commands/CreateJobTemplateCommand";
import {
  type CreateKeysAndCertificateCommandInput,
  type CreateKeysAndCertificateCommandOutput,
  CreateKeysAndCertificateCommand,
} from "./commands/CreateKeysAndCertificateCommand";
import {
  type CreateMitigationActionCommandInput,
  type CreateMitigationActionCommandOutput,
  CreateMitigationActionCommand,
} from "./commands/CreateMitigationActionCommand";
import {
  type CreateOTAUpdateCommandInput,
  type CreateOTAUpdateCommandOutput,
  CreateOTAUpdateCommand,
} from "./commands/CreateOTAUpdateCommand";
import {
  type CreatePackageCommandInput,
  type CreatePackageCommandOutput,
  CreatePackageCommand,
} from "./commands/CreatePackageCommand";
import {
  type CreatePackageVersionCommandInput,
  type CreatePackageVersionCommandOutput,
  CreatePackageVersionCommand,
} from "./commands/CreatePackageVersionCommand";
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
  type CreateProvisioningClaimCommandInput,
  type CreateProvisioningClaimCommandOutput,
  CreateProvisioningClaimCommand,
} from "./commands/CreateProvisioningClaimCommand";
import {
  type CreateProvisioningTemplateCommandInput,
  type CreateProvisioningTemplateCommandOutput,
  CreateProvisioningTemplateCommand,
} from "./commands/CreateProvisioningTemplateCommand";
import {
  type CreateProvisioningTemplateVersionCommandInput,
  type CreateProvisioningTemplateVersionCommandOutput,
  CreateProvisioningTemplateVersionCommand,
} from "./commands/CreateProvisioningTemplateVersionCommand";
import {
  type CreateRoleAliasCommandInput,
  type CreateRoleAliasCommandOutput,
  CreateRoleAliasCommand,
} from "./commands/CreateRoleAliasCommand";
import {
  type CreateScheduledAuditCommandInput,
  type CreateScheduledAuditCommandOutput,
  CreateScheduledAuditCommand,
} from "./commands/CreateScheduledAuditCommand";
import {
  type CreateSecurityProfileCommandInput,
  type CreateSecurityProfileCommandOutput,
  CreateSecurityProfileCommand,
} from "./commands/CreateSecurityProfileCommand";
import {
  type CreateStreamCommandInput,
  type CreateStreamCommandOutput,
  CreateStreamCommand,
} from "./commands/CreateStreamCommand";
import {
  type CreateThingCommandInput,
  type CreateThingCommandOutput,
  CreateThingCommand,
} from "./commands/CreateThingCommand";
import {
  type CreateThingGroupCommandInput,
  type CreateThingGroupCommandOutput,
  CreateThingGroupCommand,
} from "./commands/CreateThingGroupCommand";
import {
  type CreateThingTypeCommandInput,
  type CreateThingTypeCommandOutput,
  CreateThingTypeCommand,
} from "./commands/CreateThingTypeCommand";
import {
  type CreateTopicRuleCommandInput,
  type CreateTopicRuleCommandOutput,
  CreateTopicRuleCommand,
} from "./commands/CreateTopicRuleCommand";
import {
  type CreateTopicRuleDestinationCommandInput,
  type CreateTopicRuleDestinationCommandOutput,
  CreateTopicRuleDestinationCommand,
} from "./commands/CreateTopicRuleDestinationCommand";
import {
  type DeleteAccountAuditConfigurationCommandInput,
  type DeleteAccountAuditConfigurationCommandOutput,
  DeleteAccountAuditConfigurationCommand,
} from "./commands/DeleteAccountAuditConfigurationCommand";
import {
  type DeleteAuditSuppressionCommandInput,
  type DeleteAuditSuppressionCommandOutput,
  DeleteAuditSuppressionCommand,
} from "./commands/DeleteAuditSuppressionCommand";
import {
  type DeleteAuthorizerCommandInput,
  type DeleteAuthorizerCommandOutput,
  DeleteAuthorizerCommand,
} from "./commands/DeleteAuthorizerCommand";
import {
  type DeleteBillingGroupCommandInput,
  type DeleteBillingGroupCommandOutput,
  DeleteBillingGroupCommand,
} from "./commands/DeleteBillingGroupCommand";
import {
  type DeleteCACertificateCommandInput,
  type DeleteCACertificateCommandOutput,
  DeleteCACertificateCommand,
} from "./commands/DeleteCACertificateCommand";
import {
  type DeleteCertificateCommandInput,
  type DeleteCertificateCommandOutput,
  DeleteCertificateCommand,
} from "./commands/DeleteCertificateCommand";
import {
  type DeleteCertificateProviderCommandInput,
  type DeleteCertificateProviderCommandOutput,
  DeleteCertificateProviderCommand,
} from "./commands/DeleteCertificateProviderCommand";
import {
  type DeleteCommandCommandInput,
  type DeleteCommandCommandOutput,
  DeleteCommandCommand,
} from "./commands/DeleteCommandCommand";
import {
  type DeleteCommandExecutionCommandInput,
  type DeleteCommandExecutionCommandOutput,
  DeleteCommandExecutionCommand,
} from "./commands/DeleteCommandExecutionCommand";
import {
  type DeleteCustomMetricCommandInput,
  type DeleteCustomMetricCommandOutput,
  DeleteCustomMetricCommand,
} from "./commands/DeleteCustomMetricCommand";
import {
  type DeleteDimensionCommandInput,
  type DeleteDimensionCommandOutput,
  DeleteDimensionCommand,
} from "./commands/DeleteDimensionCommand";
import {
  type DeleteDomainConfigurationCommandInput,
  type DeleteDomainConfigurationCommandOutput,
  DeleteDomainConfigurationCommand,
} from "./commands/DeleteDomainConfigurationCommand";
import {
  type DeleteDynamicThingGroupCommandInput,
  type DeleteDynamicThingGroupCommandOutput,
  DeleteDynamicThingGroupCommand,
} from "./commands/DeleteDynamicThingGroupCommand";
import {
  type DeleteFleetMetricCommandInput,
  type DeleteFleetMetricCommandOutput,
  DeleteFleetMetricCommand,
} from "./commands/DeleteFleetMetricCommand";
import { type DeleteJobCommandInput, type DeleteJobCommandOutput, DeleteJobCommand } from "./commands/DeleteJobCommand";
import {
  type DeleteJobExecutionCommandInput,
  type DeleteJobExecutionCommandOutput,
  DeleteJobExecutionCommand,
} from "./commands/DeleteJobExecutionCommand";
import {
  type DeleteJobTemplateCommandInput,
  type DeleteJobTemplateCommandOutput,
  DeleteJobTemplateCommand,
} from "./commands/DeleteJobTemplateCommand";
import {
  type DeleteMitigationActionCommandInput,
  type DeleteMitigationActionCommandOutput,
  DeleteMitigationActionCommand,
} from "./commands/DeleteMitigationActionCommand";
import {
  type DeleteOTAUpdateCommandInput,
  type DeleteOTAUpdateCommandOutput,
  DeleteOTAUpdateCommand,
} from "./commands/DeleteOTAUpdateCommand";
import {
  type DeletePackageCommandInput,
  type DeletePackageCommandOutput,
  DeletePackageCommand,
} from "./commands/DeletePackageCommand";
import {
  type DeletePackageVersionCommandInput,
  type DeletePackageVersionCommandOutput,
  DeletePackageVersionCommand,
} from "./commands/DeletePackageVersionCommand";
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
  type DeleteProvisioningTemplateCommandInput,
  type DeleteProvisioningTemplateCommandOutput,
  DeleteProvisioningTemplateCommand,
} from "./commands/DeleteProvisioningTemplateCommand";
import {
  type DeleteProvisioningTemplateVersionCommandInput,
  type DeleteProvisioningTemplateVersionCommandOutput,
  DeleteProvisioningTemplateVersionCommand,
} from "./commands/DeleteProvisioningTemplateVersionCommand";
import {
  type DeleteRegistrationCodeCommandInput,
  type DeleteRegistrationCodeCommandOutput,
  DeleteRegistrationCodeCommand,
} from "./commands/DeleteRegistrationCodeCommand";
import {
  type DeleteRoleAliasCommandInput,
  type DeleteRoleAliasCommandOutput,
  DeleteRoleAliasCommand,
} from "./commands/DeleteRoleAliasCommand";
import {
  type DeleteScheduledAuditCommandInput,
  type DeleteScheduledAuditCommandOutput,
  DeleteScheduledAuditCommand,
} from "./commands/DeleteScheduledAuditCommand";
import {
  type DeleteSecurityProfileCommandInput,
  type DeleteSecurityProfileCommandOutput,
  DeleteSecurityProfileCommand,
} from "./commands/DeleteSecurityProfileCommand";
import {
  type DeleteStreamCommandInput,
  type DeleteStreamCommandOutput,
  DeleteStreamCommand,
} from "./commands/DeleteStreamCommand";
import {
  type DeleteThingCommandInput,
  type DeleteThingCommandOutput,
  DeleteThingCommand,
} from "./commands/DeleteThingCommand";
import {
  type DeleteThingGroupCommandInput,
  type DeleteThingGroupCommandOutput,
  DeleteThingGroupCommand,
} from "./commands/DeleteThingGroupCommand";
import {
  type DeleteThingTypeCommandInput,
  type DeleteThingTypeCommandOutput,
  DeleteThingTypeCommand,
} from "./commands/DeleteThingTypeCommand";
import {
  type DeleteTopicRuleCommandInput,
  type DeleteTopicRuleCommandOutput,
  DeleteTopicRuleCommand,
} from "./commands/DeleteTopicRuleCommand";
import {
  type DeleteTopicRuleDestinationCommandInput,
  type DeleteTopicRuleDestinationCommandOutput,
  DeleteTopicRuleDestinationCommand,
} from "./commands/DeleteTopicRuleDestinationCommand";
import {
  type DeleteV2LoggingLevelCommandInput,
  type DeleteV2LoggingLevelCommandOutput,
  DeleteV2LoggingLevelCommand,
} from "./commands/DeleteV2LoggingLevelCommand";
import {
  type DeprecateThingTypeCommandInput,
  type DeprecateThingTypeCommandOutput,
  DeprecateThingTypeCommand,
} from "./commands/DeprecateThingTypeCommand";
import {
  type DescribeAccountAuditConfigurationCommandInput,
  type DescribeAccountAuditConfigurationCommandOutput,
  DescribeAccountAuditConfigurationCommand,
} from "./commands/DescribeAccountAuditConfigurationCommand";
import {
  type DescribeAuditFindingCommandInput,
  type DescribeAuditFindingCommandOutput,
  DescribeAuditFindingCommand,
} from "./commands/DescribeAuditFindingCommand";
import {
  type DescribeAuditMitigationActionsTaskCommandInput,
  type DescribeAuditMitigationActionsTaskCommandOutput,
  DescribeAuditMitigationActionsTaskCommand,
} from "./commands/DescribeAuditMitigationActionsTaskCommand";
import {
  type DescribeAuditSuppressionCommandInput,
  type DescribeAuditSuppressionCommandOutput,
  DescribeAuditSuppressionCommand,
} from "./commands/DescribeAuditSuppressionCommand";
import {
  type DescribeAuditTaskCommandInput,
  type DescribeAuditTaskCommandOutput,
  DescribeAuditTaskCommand,
} from "./commands/DescribeAuditTaskCommand";
import {
  type DescribeAuthorizerCommandInput,
  type DescribeAuthorizerCommandOutput,
  DescribeAuthorizerCommand,
} from "./commands/DescribeAuthorizerCommand";
import {
  type DescribeBillingGroupCommandInput,
  type DescribeBillingGroupCommandOutput,
  DescribeBillingGroupCommand,
} from "./commands/DescribeBillingGroupCommand";
import {
  type DescribeCACertificateCommandInput,
  type DescribeCACertificateCommandOutput,
  DescribeCACertificateCommand,
} from "./commands/DescribeCACertificateCommand";
import {
  type DescribeCertificateCommandInput,
  type DescribeCertificateCommandOutput,
  DescribeCertificateCommand,
} from "./commands/DescribeCertificateCommand";
import {
  type DescribeCertificateProviderCommandInput,
  type DescribeCertificateProviderCommandOutput,
  DescribeCertificateProviderCommand,
} from "./commands/DescribeCertificateProviderCommand";
import {
  type DescribeCustomMetricCommandInput,
  type DescribeCustomMetricCommandOutput,
  DescribeCustomMetricCommand,
} from "./commands/DescribeCustomMetricCommand";
import {
  type DescribeDefaultAuthorizerCommandInput,
  type DescribeDefaultAuthorizerCommandOutput,
  DescribeDefaultAuthorizerCommand,
} from "./commands/DescribeDefaultAuthorizerCommand";
import {
  type DescribeDetectMitigationActionsTaskCommandInput,
  type DescribeDetectMitigationActionsTaskCommandOutput,
  DescribeDetectMitigationActionsTaskCommand,
} from "./commands/DescribeDetectMitigationActionsTaskCommand";
import {
  type DescribeDimensionCommandInput,
  type DescribeDimensionCommandOutput,
  DescribeDimensionCommand,
} from "./commands/DescribeDimensionCommand";
import {
  type DescribeDomainConfigurationCommandInput,
  type DescribeDomainConfigurationCommandOutput,
  DescribeDomainConfigurationCommand,
} from "./commands/DescribeDomainConfigurationCommand";
import {
  type DescribeEncryptionConfigurationCommandInput,
  type DescribeEncryptionConfigurationCommandOutput,
  DescribeEncryptionConfigurationCommand,
} from "./commands/DescribeEncryptionConfigurationCommand";
import {
  type DescribeEndpointCommandInput,
  type DescribeEndpointCommandOutput,
  DescribeEndpointCommand,
} from "./commands/DescribeEndpointCommand";
import {
  type DescribeEventConfigurationsCommandInput,
  type DescribeEventConfigurationsCommandOutput,
  DescribeEventConfigurationsCommand,
} from "./commands/DescribeEventConfigurationsCommand";
import {
  type DescribeFleetMetricCommandInput,
  type DescribeFleetMetricCommandOutput,
  DescribeFleetMetricCommand,
} from "./commands/DescribeFleetMetricCommand";
import {
  type DescribeIndexCommandInput,
  type DescribeIndexCommandOutput,
  DescribeIndexCommand,
} from "./commands/DescribeIndexCommand";
import {
  type DescribeJobCommandInput,
  type DescribeJobCommandOutput,
  DescribeJobCommand,
} from "./commands/DescribeJobCommand";
import {
  type DescribeJobExecutionCommandInput,
  type DescribeJobExecutionCommandOutput,
  DescribeJobExecutionCommand,
} from "./commands/DescribeJobExecutionCommand";
import {
  type DescribeJobTemplateCommandInput,
  type DescribeJobTemplateCommandOutput,
  DescribeJobTemplateCommand,
} from "./commands/DescribeJobTemplateCommand";
import {
  type DescribeManagedJobTemplateCommandInput,
  type DescribeManagedJobTemplateCommandOutput,
  DescribeManagedJobTemplateCommand,
} from "./commands/DescribeManagedJobTemplateCommand";
import {
  type DescribeMitigationActionCommandInput,
  type DescribeMitigationActionCommandOutput,
  DescribeMitigationActionCommand,
} from "./commands/DescribeMitigationActionCommand";
import {
  type DescribeProvisioningTemplateCommandInput,
  type DescribeProvisioningTemplateCommandOutput,
  DescribeProvisioningTemplateCommand,
} from "./commands/DescribeProvisioningTemplateCommand";
import {
  type DescribeProvisioningTemplateVersionCommandInput,
  type DescribeProvisioningTemplateVersionCommandOutput,
  DescribeProvisioningTemplateVersionCommand,
} from "./commands/DescribeProvisioningTemplateVersionCommand";
import {
  type DescribeRoleAliasCommandInput,
  type DescribeRoleAliasCommandOutput,
  DescribeRoleAliasCommand,
} from "./commands/DescribeRoleAliasCommand";
import {
  type DescribeScheduledAuditCommandInput,
  type DescribeScheduledAuditCommandOutput,
  DescribeScheduledAuditCommand,
} from "./commands/DescribeScheduledAuditCommand";
import {
  type DescribeSecurityProfileCommandInput,
  type DescribeSecurityProfileCommandOutput,
  DescribeSecurityProfileCommand,
} from "./commands/DescribeSecurityProfileCommand";
import {
  type DescribeStreamCommandInput,
  type DescribeStreamCommandOutput,
  DescribeStreamCommand,
} from "./commands/DescribeStreamCommand";
import {
  type DescribeThingCommandInput,
  type DescribeThingCommandOutput,
  DescribeThingCommand,
} from "./commands/DescribeThingCommand";
import {
  type DescribeThingGroupCommandInput,
  type DescribeThingGroupCommandOutput,
  DescribeThingGroupCommand,
} from "./commands/DescribeThingGroupCommand";
import {
  type DescribeThingRegistrationTaskCommandInput,
  type DescribeThingRegistrationTaskCommandOutput,
  DescribeThingRegistrationTaskCommand,
} from "./commands/DescribeThingRegistrationTaskCommand";
import {
  type DescribeThingTypeCommandInput,
  type DescribeThingTypeCommandOutput,
  DescribeThingTypeCommand,
} from "./commands/DescribeThingTypeCommand";
import {
  type DetachPolicyCommandInput,
  type DetachPolicyCommandOutput,
  DetachPolicyCommand,
} from "./commands/DetachPolicyCommand";
import {
  type DetachPrincipalPolicyCommandInput,
  type DetachPrincipalPolicyCommandOutput,
  DetachPrincipalPolicyCommand,
} from "./commands/DetachPrincipalPolicyCommand";
import {
  type DetachSecurityProfileCommandInput,
  type DetachSecurityProfileCommandOutput,
  DetachSecurityProfileCommand,
} from "./commands/DetachSecurityProfileCommand";
import {
  type DetachThingPrincipalCommandInput,
  type DetachThingPrincipalCommandOutput,
  DetachThingPrincipalCommand,
} from "./commands/DetachThingPrincipalCommand";
import {
  type DisableTopicRuleCommandInput,
  type DisableTopicRuleCommandOutput,
  DisableTopicRuleCommand,
} from "./commands/DisableTopicRuleCommand";
import {
  type DisassociateSbomFromPackageVersionCommandInput,
  type DisassociateSbomFromPackageVersionCommandOutput,
  DisassociateSbomFromPackageVersionCommand,
} from "./commands/DisassociateSbomFromPackageVersionCommand";
import {
  type EnableTopicRuleCommandInput,
  type EnableTopicRuleCommandOutput,
  EnableTopicRuleCommand,
} from "./commands/EnableTopicRuleCommand";
import {
  type GetBehaviorModelTrainingSummariesCommandInput,
  type GetBehaviorModelTrainingSummariesCommandOutput,
  GetBehaviorModelTrainingSummariesCommand,
} from "./commands/GetBehaviorModelTrainingSummariesCommand";
import {
  type GetBucketsAggregationCommandInput,
  type GetBucketsAggregationCommandOutput,
  GetBucketsAggregationCommand,
} from "./commands/GetBucketsAggregationCommand";
import {
  type GetCardinalityCommandInput,
  type GetCardinalityCommandOutput,
  GetCardinalityCommand,
} from "./commands/GetCardinalityCommand";
import {
  type GetCommandCommandInput,
  type GetCommandCommandOutput,
  GetCommandCommand,
} from "./commands/GetCommandCommand";
import {
  type GetCommandExecutionCommandInput,
  type GetCommandExecutionCommandOutput,
  GetCommandExecutionCommand,
} from "./commands/GetCommandExecutionCommand";
import {
  type GetEffectivePoliciesCommandInput,
  type GetEffectivePoliciesCommandOutput,
  GetEffectivePoliciesCommand,
} from "./commands/GetEffectivePoliciesCommand";
import {
  type GetIndexingConfigurationCommandInput,
  type GetIndexingConfigurationCommandOutput,
  GetIndexingConfigurationCommand,
} from "./commands/GetIndexingConfigurationCommand";
import {
  type GetJobDocumentCommandInput,
  type GetJobDocumentCommandOutput,
  GetJobDocumentCommand,
} from "./commands/GetJobDocumentCommand";
import {
  type GetLoggingOptionsCommandInput,
  type GetLoggingOptionsCommandOutput,
  GetLoggingOptionsCommand,
} from "./commands/GetLoggingOptionsCommand";
import {
  type GetOTAUpdateCommandInput,
  type GetOTAUpdateCommandOutput,
  GetOTAUpdateCommand,
} from "./commands/GetOTAUpdateCommand";
import {
  type GetPackageCommandInput,
  type GetPackageCommandOutput,
  GetPackageCommand,
} from "./commands/GetPackageCommand";
import {
  type GetPackageConfigurationCommandInput,
  type GetPackageConfigurationCommandOutput,
  GetPackageConfigurationCommand,
} from "./commands/GetPackageConfigurationCommand";
import {
  type GetPackageVersionCommandInput,
  type GetPackageVersionCommandOutput,
  GetPackageVersionCommand,
} from "./commands/GetPackageVersionCommand";
import {
  type GetPercentilesCommandInput,
  type GetPercentilesCommandOutput,
  GetPercentilesCommand,
} from "./commands/GetPercentilesCommand";
import { type GetPolicyCommandInput, type GetPolicyCommandOutput, GetPolicyCommand } from "./commands/GetPolicyCommand";
import {
  type GetPolicyVersionCommandInput,
  type GetPolicyVersionCommandOutput,
  GetPolicyVersionCommand,
} from "./commands/GetPolicyVersionCommand";
import {
  type GetRegistrationCodeCommandInput,
  type GetRegistrationCodeCommandOutput,
  GetRegistrationCodeCommand,
} from "./commands/GetRegistrationCodeCommand";
import {
  type GetStatisticsCommandInput,
  type GetStatisticsCommandOutput,
  GetStatisticsCommand,
} from "./commands/GetStatisticsCommand";
import {
  type GetThingConnectivityDataCommandInput,
  type GetThingConnectivityDataCommandOutput,
  GetThingConnectivityDataCommand,
} from "./commands/GetThingConnectivityDataCommand";
import {
  type GetTopicRuleCommandInput,
  type GetTopicRuleCommandOutput,
  GetTopicRuleCommand,
} from "./commands/GetTopicRuleCommand";
import {
  type GetTopicRuleDestinationCommandInput,
  type GetTopicRuleDestinationCommandOutput,
  GetTopicRuleDestinationCommand,
} from "./commands/GetTopicRuleDestinationCommand";
import {
  type GetV2LoggingOptionsCommandInput,
  type GetV2LoggingOptionsCommandOutput,
  GetV2LoggingOptionsCommand,
} from "./commands/GetV2LoggingOptionsCommand";
import {
  type ListActiveViolationsCommandInput,
  type ListActiveViolationsCommandOutput,
  ListActiveViolationsCommand,
} from "./commands/ListActiveViolationsCommand";
import {
  type ListAttachedPoliciesCommandInput,
  type ListAttachedPoliciesCommandOutput,
  ListAttachedPoliciesCommand,
} from "./commands/ListAttachedPoliciesCommand";
import {
  type ListAuditFindingsCommandInput,
  type ListAuditFindingsCommandOutput,
  ListAuditFindingsCommand,
} from "./commands/ListAuditFindingsCommand";
import {
  type ListAuditMitigationActionsExecutionsCommandInput,
  type ListAuditMitigationActionsExecutionsCommandOutput,
  ListAuditMitigationActionsExecutionsCommand,
} from "./commands/ListAuditMitigationActionsExecutionsCommand";
import {
  type ListAuditMitigationActionsTasksCommandInput,
  type ListAuditMitigationActionsTasksCommandOutput,
  ListAuditMitigationActionsTasksCommand,
} from "./commands/ListAuditMitigationActionsTasksCommand";
import {
  type ListAuditSuppressionsCommandInput,
  type ListAuditSuppressionsCommandOutput,
  ListAuditSuppressionsCommand,
} from "./commands/ListAuditSuppressionsCommand";
import {
  type ListAuditTasksCommandInput,
  type ListAuditTasksCommandOutput,
  ListAuditTasksCommand,
} from "./commands/ListAuditTasksCommand";
import {
  type ListAuthorizersCommandInput,
  type ListAuthorizersCommandOutput,
  ListAuthorizersCommand,
} from "./commands/ListAuthorizersCommand";
import {
  type ListBillingGroupsCommandInput,
  type ListBillingGroupsCommandOutput,
  ListBillingGroupsCommand,
} from "./commands/ListBillingGroupsCommand";
import {
  type ListCACertificatesCommandInput,
  type ListCACertificatesCommandOutput,
  ListCACertificatesCommand,
} from "./commands/ListCACertificatesCommand";
import {
  type ListCertificateProvidersCommandInput,
  type ListCertificateProvidersCommandOutput,
  ListCertificateProvidersCommand,
} from "./commands/ListCertificateProvidersCommand";
import {
  type ListCertificatesByCACommandInput,
  type ListCertificatesByCACommandOutput,
  ListCertificatesByCACommand,
} from "./commands/ListCertificatesByCACommand";
import {
  type ListCertificatesCommandInput,
  type ListCertificatesCommandOutput,
  ListCertificatesCommand,
} from "./commands/ListCertificatesCommand";
import {
  type ListCommandExecutionsCommandInput,
  type ListCommandExecutionsCommandOutput,
  ListCommandExecutionsCommand,
} from "./commands/ListCommandExecutionsCommand";
import {
  type ListCommandsCommandInput,
  type ListCommandsCommandOutput,
  ListCommandsCommand,
} from "./commands/ListCommandsCommand";
import {
  type ListCustomMetricsCommandInput,
  type ListCustomMetricsCommandOutput,
  ListCustomMetricsCommand,
} from "./commands/ListCustomMetricsCommand";
import {
  type ListDetectMitigationActionsExecutionsCommandInput,
  type ListDetectMitigationActionsExecutionsCommandOutput,
  ListDetectMitigationActionsExecutionsCommand,
} from "./commands/ListDetectMitigationActionsExecutionsCommand";
import {
  type ListDetectMitigationActionsTasksCommandInput,
  type ListDetectMitigationActionsTasksCommandOutput,
  ListDetectMitigationActionsTasksCommand,
} from "./commands/ListDetectMitigationActionsTasksCommand";
import {
  type ListDimensionsCommandInput,
  type ListDimensionsCommandOutput,
  ListDimensionsCommand,
} from "./commands/ListDimensionsCommand";
import {
  type ListDomainConfigurationsCommandInput,
  type ListDomainConfigurationsCommandOutput,
  ListDomainConfigurationsCommand,
} from "./commands/ListDomainConfigurationsCommand";
import {
  type ListFleetMetricsCommandInput,
  type ListFleetMetricsCommandOutput,
  ListFleetMetricsCommand,
} from "./commands/ListFleetMetricsCommand";
import {
  type ListIndicesCommandInput,
  type ListIndicesCommandOutput,
  ListIndicesCommand,
} from "./commands/ListIndicesCommand";
import {
  type ListJobExecutionsForJobCommandInput,
  type ListJobExecutionsForJobCommandOutput,
  ListJobExecutionsForJobCommand,
} from "./commands/ListJobExecutionsForJobCommand";
import {
  type ListJobExecutionsForThingCommandInput,
  type ListJobExecutionsForThingCommandOutput,
  ListJobExecutionsForThingCommand,
} from "./commands/ListJobExecutionsForThingCommand";
import { type ListJobsCommandInput, type ListJobsCommandOutput, ListJobsCommand } from "./commands/ListJobsCommand";
import {
  type ListJobTemplatesCommandInput,
  type ListJobTemplatesCommandOutput,
  ListJobTemplatesCommand,
} from "./commands/ListJobTemplatesCommand";
import {
  type ListManagedJobTemplatesCommandInput,
  type ListManagedJobTemplatesCommandOutput,
  ListManagedJobTemplatesCommand,
} from "./commands/ListManagedJobTemplatesCommand";
import {
  type ListMetricValuesCommandInput,
  type ListMetricValuesCommandOutput,
  ListMetricValuesCommand,
} from "./commands/ListMetricValuesCommand";
import {
  type ListMitigationActionsCommandInput,
  type ListMitigationActionsCommandOutput,
  ListMitigationActionsCommand,
} from "./commands/ListMitigationActionsCommand";
import {
  type ListOTAUpdatesCommandInput,
  type ListOTAUpdatesCommandOutput,
  ListOTAUpdatesCommand,
} from "./commands/ListOTAUpdatesCommand";
import {
  type ListOutgoingCertificatesCommandInput,
  type ListOutgoingCertificatesCommandOutput,
  ListOutgoingCertificatesCommand,
} from "./commands/ListOutgoingCertificatesCommand";
import {
  type ListPackagesCommandInput,
  type ListPackagesCommandOutput,
  ListPackagesCommand,
} from "./commands/ListPackagesCommand";
import {
  type ListPackageVersionsCommandInput,
  type ListPackageVersionsCommandOutput,
  ListPackageVersionsCommand,
} from "./commands/ListPackageVersionsCommand";
import {
  type ListPoliciesCommandInput,
  type ListPoliciesCommandOutput,
  ListPoliciesCommand,
} from "./commands/ListPoliciesCommand";
import {
  type ListPolicyPrincipalsCommandInput,
  type ListPolicyPrincipalsCommandOutput,
  ListPolicyPrincipalsCommand,
} from "./commands/ListPolicyPrincipalsCommand";
import {
  type ListPolicyVersionsCommandInput,
  type ListPolicyVersionsCommandOutput,
  ListPolicyVersionsCommand,
} from "./commands/ListPolicyVersionsCommand";
import {
  type ListPrincipalPoliciesCommandInput,
  type ListPrincipalPoliciesCommandOutput,
  ListPrincipalPoliciesCommand,
} from "./commands/ListPrincipalPoliciesCommand";
import {
  type ListPrincipalThingsCommandInput,
  type ListPrincipalThingsCommandOutput,
  ListPrincipalThingsCommand,
} from "./commands/ListPrincipalThingsCommand";
import {
  type ListPrincipalThingsV2CommandInput,
  type ListPrincipalThingsV2CommandOutput,
  ListPrincipalThingsV2Command,
} from "./commands/ListPrincipalThingsV2Command";
import {
  type ListProvisioningTemplatesCommandInput,
  type ListProvisioningTemplatesCommandOutput,
  ListProvisioningTemplatesCommand,
} from "./commands/ListProvisioningTemplatesCommand";
import {
  type ListProvisioningTemplateVersionsCommandInput,
  type ListProvisioningTemplateVersionsCommandOutput,
  ListProvisioningTemplateVersionsCommand,
} from "./commands/ListProvisioningTemplateVersionsCommand";
import {
  type ListRelatedResourcesForAuditFindingCommandInput,
  type ListRelatedResourcesForAuditFindingCommandOutput,
  ListRelatedResourcesForAuditFindingCommand,
} from "./commands/ListRelatedResourcesForAuditFindingCommand";
import {
  type ListRoleAliasesCommandInput,
  type ListRoleAliasesCommandOutput,
  ListRoleAliasesCommand,
} from "./commands/ListRoleAliasesCommand";
import {
  type ListSbomValidationResultsCommandInput,
  type ListSbomValidationResultsCommandOutput,
  ListSbomValidationResultsCommand,
} from "./commands/ListSbomValidationResultsCommand";
import {
  type ListScheduledAuditsCommandInput,
  type ListScheduledAuditsCommandOutput,
  ListScheduledAuditsCommand,
} from "./commands/ListScheduledAuditsCommand";
import {
  type ListSecurityProfilesCommandInput,
  type ListSecurityProfilesCommandOutput,
  ListSecurityProfilesCommand,
} from "./commands/ListSecurityProfilesCommand";
import {
  type ListSecurityProfilesForTargetCommandInput,
  type ListSecurityProfilesForTargetCommandOutput,
  ListSecurityProfilesForTargetCommand,
} from "./commands/ListSecurityProfilesForTargetCommand";
import {
  type ListStreamsCommandInput,
  type ListStreamsCommandOutput,
  ListStreamsCommand,
} from "./commands/ListStreamsCommand";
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
  type ListTargetsForSecurityProfileCommandInput,
  type ListTargetsForSecurityProfileCommandOutput,
  ListTargetsForSecurityProfileCommand,
} from "./commands/ListTargetsForSecurityProfileCommand";
import {
  type ListThingGroupsCommandInput,
  type ListThingGroupsCommandOutput,
  ListThingGroupsCommand,
} from "./commands/ListThingGroupsCommand";
import {
  type ListThingGroupsForThingCommandInput,
  type ListThingGroupsForThingCommandOutput,
  ListThingGroupsForThingCommand,
} from "./commands/ListThingGroupsForThingCommand";
import {
  type ListThingPrincipalsCommandInput,
  type ListThingPrincipalsCommandOutput,
  ListThingPrincipalsCommand,
} from "./commands/ListThingPrincipalsCommand";
import {
  type ListThingPrincipalsV2CommandInput,
  type ListThingPrincipalsV2CommandOutput,
  ListThingPrincipalsV2Command,
} from "./commands/ListThingPrincipalsV2Command";
import {
  type ListThingRegistrationTaskReportsCommandInput,
  type ListThingRegistrationTaskReportsCommandOutput,
  ListThingRegistrationTaskReportsCommand,
} from "./commands/ListThingRegistrationTaskReportsCommand";
import {
  type ListThingRegistrationTasksCommandInput,
  type ListThingRegistrationTasksCommandOutput,
  ListThingRegistrationTasksCommand,
} from "./commands/ListThingRegistrationTasksCommand";
import {
  type ListThingsCommandInput,
  type ListThingsCommandOutput,
  ListThingsCommand,
} from "./commands/ListThingsCommand";
import {
  type ListThingsInBillingGroupCommandInput,
  type ListThingsInBillingGroupCommandOutput,
  ListThingsInBillingGroupCommand,
} from "./commands/ListThingsInBillingGroupCommand";
import {
  type ListThingsInThingGroupCommandInput,
  type ListThingsInThingGroupCommandOutput,
  ListThingsInThingGroupCommand,
} from "./commands/ListThingsInThingGroupCommand";
import {
  type ListThingTypesCommandInput,
  type ListThingTypesCommandOutput,
  ListThingTypesCommand,
} from "./commands/ListThingTypesCommand";
import {
  type ListTopicRuleDestinationsCommandInput,
  type ListTopicRuleDestinationsCommandOutput,
  ListTopicRuleDestinationsCommand,
} from "./commands/ListTopicRuleDestinationsCommand";
import {
  type ListTopicRulesCommandInput,
  type ListTopicRulesCommandOutput,
  ListTopicRulesCommand,
} from "./commands/ListTopicRulesCommand";
import {
  type ListV2LoggingLevelsCommandInput,
  type ListV2LoggingLevelsCommandOutput,
  ListV2LoggingLevelsCommand,
} from "./commands/ListV2LoggingLevelsCommand";
import {
  type ListViolationEventsCommandInput,
  type ListViolationEventsCommandOutput,
  ListViolationEventsCommand,
} from "./commands/ListViolationEventsCommand";
import {
  type PutVerificationStateOnViolationCommandInput,
  type PutVerificationStateOnViolationCommandOutput,
  PutVerificationStateOnViolationCommand,
} from "./commands/PutVerificationStateOnViolationCommand";
import {
  type RegisterCACertificateCommandInput,
  type RegisterCACertificateCommandOutput,
  RegisterCACertificateCommand,
} from "./commands/RegisterCACertificateCommand";
import {
  type RegisterCertificateCommandInput,
  type RegisterCertificateCommandOutput,
  RegisterCertificateCommand,
} from "./commands/RegisterCertificateCommand";
import {
  type RegisterCertificateWithoutCACommandInput,
  type RegisterCertificateWithoutCACommandOutput,
  RegisterCertificateWithoutCACommand,
} from "./commands/RegisterCertificateWithoutCACommand";
import {
  type RegisterThingCommandInput,
  type RegisterThingCommandOutput,
  RegisterThingCommand,
} from "./commands/RegisterThingCommand";
import {
  type RejectCertificateTransferCommandInput,
  type RejectCertificateTransferCommandOutput,
  RejectCertificateTransferCommand,
} from "./commands/RejectCertificateTransferCommand";
import {
  type RemoveThingFromBillingGroupCommandInput,
  type RemoveThingFromBillingGroupCommandOutput,
  RemoveThingFromBillingGroupCommand,
} from "./commands/RemoveThingFromBillingGroupCommand";
import {
  type RemoveThingFromThingGroupCommandInput,
  type RemoveThingFromThingGroupCommandOutput,
  RemoveThingFromThingGroupCommand,
} from "./commands/RemoveThingFromThingGroupCommand";
import {
  type ReplaceTopicRuleCommandInput,
  type ReplaceTopicRuleCommandOutput,
  ReplaceTopicRuleCommand,
} from "./commands/ReplaceTopicRuleCommand";
import {
  type SearchIndexCommandInput,
  type SearchIndexCommandOutput,
  SearchIndexCommand,
} from "./commands/SearchIndexCommand";
import {
  type SetDefaultAuthorizerCommandInput,
  type SetDefaultAuthorizerCommandOutput,
  SetDefaultAuthorizerCommand,
} from "./commands/SetDefaultAuthorizerCommand";
import {
  type SetDefaultPolicyVersionCommandInput,
  type SetDefaultPolicyVersionCommandOutput,
  SetDefaultPolicyVersionCommand,
} from "./commands/SetDefaultPolicyVersionCommand";
import {
  type SetLoggingOptionsCommandInput,
  type SetLoggingOptionsCommandOutput,
  SetLoggingOptionsCommand,
} from "./commands/SetLoggingOptionsCommand";
import {
  type SetV2LoggingLevelCommandInput,
  type SetV2LoggingLevelCommandOutput,
  SetV2LoggingLevelCommand,
} from "./commands/SetV2LoggingLevelCommand";
import {
  type SetV2LoggingOptionsCommandInput,
  type SetV2LoggingOptionsCommandOutput,
  SetV2LoggingOptionsCommand,
} from "./commands/SetV2LoggingOptionsCommand";
import {
  type StartAuditMitigationActionsTaskCommandInput,
  type StartAuditMitigationActionsTaskCommandOutput,
  StartAuditMitigationActionsTaskCommand,
} from "./commands/StartAuditMitigationActionsTaskCommand";
import {
  type StartDetectMitigationActionsTaskCommandInput,
  type StartDetectMitigationActionsTaskCommandOutput,
  StartDetectMitigationActionsTaskCommand,
} from "./commands/StartDetectMitigationActionsTaskCommand";
import {
  type StartOnDemandAuditTaskCommandInput,
  type StartOnDemandAuditTaskCommandOutput,
  StartOnDemandAuditTaskCommand,
} from "./commands/StartOnDemandAuditTaskCommand";
import {
  type StartThingRegistrationTaskCommandInput,
  type StartThingRegistrationTaskCommandOutput,
  StartThingRegistrationTaskCommand,
} from "./commands/StartThingRegistrationTaskCommand";
import {
  type StopThingRegistrationTaskCommandInput,
  type StopThingRegistrationTaskCommandOutput,
  StopThingRegistrationTaskCommand,
} from "./commands/StopThingRegistrationTaskCommand";
import {
  type TagResourceCommandInput,
  type TagResourceCommandOutput,
  TagResourceCommand,
} from "./commands/TagResourceCommand";
import {
  type TestAuthorizationCommandInput,
  type TestAuthorizationCommandOutput,
  TestAuthorizationCommand,
} from "./commands/TestAuthorizationCommand";
import {
  type TestInvokeAuthorizerCommandInput,
  type TestInvokeAuthorizerCommandOutput,
  TestInvokeAuthorizerCommand,
} from "./commands/TestInvokeAuthorizerCommand";
import {
  type TransferCertificateCommandInput,
  type TransferCertificateCommandOutput,
  TransferCertificateCommand,
} from "./commands/TransferCertificateCommand";
import {
  type UntagResourceCommandInput,
  type UntagResourceCommandOutput,
  UntagResourceCommand,
} from "./commands/UntagResourceCommand";
import {
  type UpdateAccountAuditConfigurationCommandInput,
  type UpdateAccountAuditConfigurationCommandOutput,
  UpdateAccountAuditConfigurationCommand,
} from "./commands/UpdateAccountAuditConfigurationCommand";
import {
  type UpdateAuditSuppressionCommandInput,
  type UpdateAuditSuppressionCommandOutput,
  UpdateAuditSuppressionCommand,
} from "./commands/UpdateAuditSuppressionCommand";
import {
  type UpdateAuthorizerCommandInput,
  type UpdateAuthorizerCommandOutput,
  UpdateAuthorizerCommand,
} from "./commands/UpdateAuthorizerCommand";
import {
  type UpdateBillingGroupCommandInput,
  type UpdateBillingGroupCommandOutput,
  UpdateBillingGroupCommand,
} from "./commands/UpdateBillingGroupCommand";
import {
  type UpdateCACertificateCommandInput,
  type UpdateCACertificateCommandOutput,
  UpdateCACertificateCommand,
} from "./commands/UpdateCACertificateCommand";
import {
  type UpdateCertificateCommandInput,
  type UpdateCertificateCommandOutput,
  UpdateCertificateCommand,
} from "./commands/UpdateCertificateCommand";
import {
  type UpdateCertificateProviderCommandInput,
  type UpdateCertificateProviderCommandOutput,
  UpdateCertificateProviderCommand,
} from "./commands/UpdateCertificateProviderCommand";
import {
  type UpdateCommandCommandInput,
  type UpdateCommandCommandOutput,
  UpdateCommandCommand,
} from "./commands/UpdateCommandCommand";
import {
  type UpdateCustomMetricCommandInput,
  type UpdateCustomMetricCommandOutput,
  UpdateCustomMetricCommand,
} from "./commands/UpdateCustomMetricCommand";
import {
  type UpdateDimensionCommandInput,
  type UpdateDimensionCommandOutput,
  UpdateDimensionCommand,
} from "./commands/UpdateDimensionCommand";
import {
  type UpdateDomainConfigurationCommandInput,
  type UpdateDomainConfigurationCommandOutput,
  UpdateDomainConfigurationCommand,
} from "./commands/UpdateDomainConfigurationCommand";
import {
  type UpdateDynamicThingGroupCommandInput,
  type UpdateDynamicThingGroupCommandOutput,
  UpdateDynamicThingGroupCommand,
} from "./commands/UpdateDynamicThingGroupCommand";
import {
  type UpdateEncryptionConfigurationCommandInput,
  type UpdateEncryptionConfigurationCommandOutput,
  UpdateEncryptionConfigurationCommand,
} from "./commands/UpdateEncryptionConfigurationCommand";
import {
  type UpdateEventConfigurationsCommandInput,
  type UpdateEventConfigurationsCommandOutput,
  UpdateEventConfigurationsCommand,
} from "./commands/UpdateEventConfigurationsCommand";
import {
  type UpdateFleetMetricCommandInput,
  type UpdateFleetMetricCommandOutput,
  UpdateFleetMetricCommand,
} from "./commands/UpdateFleetMetricCommand";
import {
  type UpdateIndexingConfigurationCommandInput,
  type UpdateIndexingConfigurationCommandOutput,
  UpdateIndexingConfigurationCommand,
} from "./commands/UpdateIndexingConfigurationCommand";
import { type UpdateJobCommandInput, type UpdateJobCommandOutput, UpdateJobCommand } from "./commands/UpdateJobCommand";
import {
  type UpdateMitigationActionCommandInput,
  type UpdateMitigationActionCommandOutput,
  UpdateMitigationActionCommand,
} from "./commands/UpdateMitigationActionCommand";
import {
  type UpdatePackageCommandInput,
  type UpdatePackageCommandOutput,
  UpdatePackageCommand,
} from "./commands/UpdatePackageCommand";
import {
  type UpdatePackageConfigurationCommandInput,
  type UpdatePackageConfigurationCommandOutput,
  UpdatePackageConfigurationCommand,
} from "./commands/UpdatePackageConfigurationCommand";
import {
  type UpdatePackageVersionCommandInput,
  type UpdatePackageVersionCommandOutput,
  UpdatePackageVersionCommand,
} from "./commands/UpdatePackageVersionCommand";
import {
  type UpdateProvisioningTemplateCommandInput,
  type UpdateProvisioningTemplateCommandOutput,
  UpdateProvisioningTemplateCommand,
} from "./commands/UpdateProvisioningTemplateCommand";
import {
  type UpdateRoleAliasCommandInput,
  type UpdateRoleAliasCommandOutput,
  UpdateRoleAliasCommand,
} from "./commands/UpdateRoleAliasCommand";
import {
  type UpdateScheduledAuditCommandInput,
  type UpdateScheduledAuditCommandOutput,
  UpdateScheduledAuditCommand,
} from "./commands/UpdateScheduledAuditCommand";
import {
  type UpdateSecurityProfileCommandInput,
  type UpdateSecurityProfileCommandOutput,
  UpdateSecurityProfileCommand,
} from "./commands/UpdateSecurityProfileCommand";
import {
  type UpdateStreamCommandInput,
  type UpdateStreamCommandOutput,
  UpdateStreamCommand,
} from "./commands/UpdateStreamCommand";
import {
  type UpdateThingCommandInput,
  type UpdateThingCommandOutput,
  UpdateThingCommand,
} from "./commands/UpdateThingCommand";
import {
  type UpdateThingGroupCommandInput,
  type UpdateThingGroupCommandOutput,
  UpdateThingGroupCommand,
} from "./commands/UpdateThingGroupCommand";
import {
  type UpdateThingGroupsForThingCommandInput,
  type UpdateThingGroupsForThingCommandOutput,
  UpdateThingGroupsForThingCommand,
} from "./commands/UpdateThingGroupsForThingCommand";
import {
  type UpdateThingTypeCommandInput,
  type UpdateThingTypeCommandOutput,
  UpdateThingTypeCommand,
} from "./commands/UpdateThingTypeCommand";
import {
  type UpdateTopicRuleDestinationCommandInput,
  type UpdateTopicRuleDestinationCommandOutput,
  UpdateTopicRuleDestinationCommand,
} from "./commands/UpdateTopicRuleDestinationCommand";
import {
  type ValidateSecurityProfileBehaviorsCommandInput,
  type ValidateSecurityProfileBehaviorsCommandOutput,
  ValidateSecurityProfileBehaviorsCommand,
} from "./commands/ValidateSecurityProfileBehaviorsCommand";
import { IoTClient } from "./IoTClient";
import { paginateGetBehaviorModelTrainingSummaries } from "./pagination/GetBehaviorModelTrainingSummariesPaginator";
import { paginateListActiveViolations } from "./pagination/ListActiveViolationsPaginator";
import { paginateListAttachedPolicies } from "./pagination/ListAttachedPoliciesPaginator";
import { paginateListAuditFindings } from "./pagination/ListAuditFindingsPaginator";
import {
  paginateListAuditMitigationActionsExecutions,
} from "./pagination/ListAuditMitigationActionsExecutionsPaginator";
import { paginateListAuditMitigationActionsTasks } from "./pagination/ListAuditMitigationActionsTasksPaginator";
import { paginateListAuditSuppressions } from "./pagination/ListAuditSuppressionsPaginator";
import { paginateListAuditTasks } from "./pagination/ListAuditTasksPaginator";
import { paginateListAuthorizers } from "./pagination/ListAuthorizersPaginator";
import { paginateListBillingGroups } from "./pagination/ListBillingGroupsPaginator";
import { paginateListCACertificates } from "./pagination/ListCACertificatesPaginator";
import { paginateListCertificatesByCA } from "./pagination/ListCertificatesByCAPaginator";
import { paginateListCertificates } from "./pagination/ListCertificatesPaginator";
import { paginateListCommandExecutions } from "./pagination/ListCommandExecutionsPaginator";
import { paginateListCommands } from "./pagination/ListCommandsPaginator";
import { paginateListCustomMetrics } from "./pagination/ListCustomMetricsPaginator";
import {
  paginateListDetectMitigationActionsExecutions,
} from "./pagination/ListDetectMitigationActionsExecutionsPaginator";
import { paginateListDetectMitigationActionsTasks } from "./pagination/ListDetectMitigationActionsTasksPaginator";
import { paginateListDimensions } from "./pagination/ListDimensionsPaginator";
import { paginateListDomainConfigurations } from "./pagination/ListDomainConfigurationsPaginator";
import { paginateListFleetMetrics } from "./pagination/ListFleetMetricsPaginator";
import { paginateListIndices } from "./pagination/ListIndicesPaginator";
import { paginateListJobExecutionsForJob } from "./pagination/ListJobExecutionsForJobPaginator";
import { paginateListJobExecutionsForThing } from "./pagination/ListJobExecutionsForThingPaginator";
import { paginateListJobs } from "./pagination/ListJobsPaginator";
import { paginateListJobTemplates } from "./pagination/ListJobTemplatesPaginator";
import { paginateListManagedJobTemplates } from "./pagination/ListManagedJobTemplatesPaginator";
import { paginateListMetricValues } from "./pagination/ListMetricValuesPaginator";
import { paginateListMitigationActions } from "./pagination/ListMitigationActionsPaginator";
import { paginateListOTAUpdates } from "./pagination/ListOTAUpdatesPaginator";
import { paginateListOutgoingCertificates } from "./pagination/ListOutgoingCertificatesPaginator";
import { paginateListPackages } from "./pagination/ListPackagesPaginator";
import { paginateListPackageVersions } from "./pagination/ListPackageVersionsPaginator";
import { paginateListPolicies } from "./pagination/ListPoliciesPaginator";
import { paginateListPolicyPrincipals } from "./pagination/ListPolicyPrincipalsPaginator";
import { paginateListPrincipalPolicies } from "./pagination/ListPrincipalPoliciesPaginator";
import { paginateListPrincipalThings } from "./pagination/ListPrincipalThingsPaginator";
import { paginateListPrincipalThingsV2 } from "./pagination/ListPrincipalThingsV2Paginator";
import { paginateListProvisioningTemplates } from "./pagination/ListProvisioningTemplatesPaginator";
import { paginateListProvisioningTemplateVersions } from "./pagination/ListProvisioningTemplateVersionsPaginator";
import { paginateListRelatedResourcesForAuditFinding } from "./pagination/ListRelatedResourcesForAuditFindingPaginator";
import { paginateListRoleAliases } from "./pagination/ListRoleAliasesPaginator";
import { paginateListSbomValidationResults } from "./pagination/ListSbomValidationResultsPaginator";
import { paginateListScheduledAudits } from "./pagination/ListScheduledAuditsPaginator";
import { paginateListSecurityProfilesForTarget } from "./pagination/ListSecurityProfilesForTargetPaginator";
import { paginateListSecurityProfiles } from "./pagination/ListSecurityProfilesPaginator";
import { paginateListStreams } from "./pagination/ListStreamsPaginator";
import { paginateListTagsForResource } from "./pagination/ListTagsForResourcePaginator";
import { paginateListTargetsForPolicy } from "./pagination/ListTargetsForPolicyPaginator";
import { paginateListTargetsForSecurityProfile } from "./pagination/ListTargetsForSecurityProfilePaginator";
import { paginateListThingGroupsForThing } from "./pagination/ListThingGroupsForThingPaginator";
import { paginateListThingGroups } from "./pagination/ListThingGroupsPaginator";
import { paginateListThingPrincipals } from "./pagination/ListThingPrincipalsPaginator";
import { paginateListThingPrincipalsV2 } from "./pagination/ListThingPrincipalsV2Paginator";
import { paginateListThingRegistrationTaskReports } from "./pagination/ListThingRegistrationTaskReportsPaginator";
import { paginateListThingRegistrationTasks } from "./pagination/ListThingRegistrationTasksPaginator";
import { paginateListThingsInBillingGroup } from "./pagination/ListThingsInBillingGroupPaginator";
import { paginateListThingsInThingGroup } from "./pagination/ListThingsInThingGroupPaginator";
import { paginateListThings } from "./pagination/ListThingsPaginator";
import { paginateListThingTypes } from "./pagination/ListThingTypesPaginator";
import { paginateListTopicRuleDestinations } from "./pagination/ListTopicRuleDestinationsPaginator";
import { paginateListTopicRules } from "./pagination/ListTopicRulesPaginator";
import { paginateListV2LoggingLevels } from "./pagination/ListV2LoggingLevelsPaginator";
import { paginateListViolationEvents } from "./pagination/ListViolationEventsPaginator";

const commands = {
  AcceptCertificateTransferCommand,
  AddThingToBillingGroupCommand,
  AddThingToThingGroupCommand,
  AssociateSbomWithPackageVersionCommand,
  AssociateTargetsWithJobCommand,
  AttachPolicyCommand,
  AttachPrincipalPolicyCommand,
  AttachSecurityProfileCommand,
  AttachThingPrincipalCommand,
  CancelAuditMitigationActionsTaskCommand,
  CancelAuditTaskCommand,
  CancelCertificateTransferCommand,
  CancelDetectMitigationActionsTaskCommand,
  CancelJobCommand,
  CancelJobExecutionCommand,
  ClearDefaultAuthorizerCommand,
  ConfirmTopicRuleDestinationCommand,
  CreateAuditSuppressionCommand,
  CreateAuthorizerCommand,
  CreateBillingGroupCommand,
  CreateCertificateFromCsrCommand,
  CreateCertificateProviderCommand,
  CreateCommandCommand,
  CreateCustomMetricCommand,
  CreateDimensionCommand,
  CreateDomainConfigurationCommand,
  CreateDynamicThingGroupCommand,
  CreateFleetMetricCommand,
  CreateJobCommand,
  CreateJobTemplateCommand,
  CreateKeysAndCertificateCommand,
  CreateMitigationActionCommand,
  CreateOTAUpdateCommand,
  CreatePackageCommand,
  CreatePackageVersionCommand,
  CreatePolicyCommand,
  CreatePolicyVersionCommand,
  CreateProvisioningClaimCommand,
  CreateProvisioningTemplateCommand,
  CreateProvisioningTemplateVersionCommand,
  CreateRoleAliasCommand,
  CreateScheduledAuditCommand,
  CreateSecurityProfileCommand,
  CreateStreamCommand,
  CreateThingCommand,
  CreateThingGroupCommand,
  CreateThingTypeCommand,
  CreateTopicRuleCommand,
  CreateTopicRuleDestinationCommand,
  DeleteAccountAuditConfigurationCommand,
  DeleteAuditSuppressionCommand,
  DeleteAuthorizerCommand,
  DeleteBillingGroupCommand,
  DeleteCACertificateCommand,
  DeleteCertificateCommand,
  DeleteCertificateProviderCommand,
  DeleteCommandCommand,
  DeleteCommandExecutionCommand,
  DeleteCustomMetricCommand,
  DeleteDimensionCommand,
  DeleteDomainConfigurationCommand,
  DeleteDynamicThingGroupCommand,
  DeleteFleetMetricCommand,
  DeleteJobCommand,
  DeleteJobExecutionCommand,
  DeleteJobTemplateCommand,
  DeleteMitigationActionCommand,
  DeleteOTAUpdateCommand,
  DeletePackageCommand,
  DeletePackageVersionCommand,
  DeletePolicyCommand,
  DeletePolicyVersionCommand,
  DeleteProvisioningTemplateCommand,
  DeleteProvisioningTemplateVersionCommand,
  DeleteRegistrationCodeCommand,
  DeleteRoleAliasCommand,
  DeleteScheduledAuditCommand,
  DeleteSecurityProfileCommand,
  DeleteStreamCommand,
  DeleteThingCommand,
  DeleteThingGroupCommand,
  DeleteThingTypeCommand,
  DeleteTopicRuleCommand,
  DeleteTopicRuleDestinationCommand,
  DeleteV2LoggingLevelCommand,
  DeprecateThingTypeCommand,
  DescribeAccountAuditConfigurationCommand,
  DescribeAuditFindingCommand,
  DescribeAuditMitigationActionsTaskCommand,
  DescribeAuditSuppressionCommand,
  DescribeAuditTaskCommand,
  DescribeAuthorizerCommand,
  DescribeBillingGroupCommand,
  DescribeCACertificateCommand,
  DescribeCertificateCommand,
  DescribeCertificateProviderCommand,
  DescribeCustomMetricCommand,
  DescribeDefaultAuthorizerCommand,
  DescribeDetectMitigationActionsTaskCommand,
  DescribeDimensionCommand,
  DescribeDomainConfigurationCommand,
  DescribeEncryptionConfigurationCommand,
  DescribeEndpointCommand,
  DescribeEventConfigurationsCommand,
  DescribeFleetMetricCommand,
  DescribeIndexCommand,
  DescribeJobCommand,
  DescribeJobExecutionCommand,
  DescribeJobTemplateCommand,
  DescribeManagedJobTemplateCommand,
  DescribeMitigationActionCommand,
  DescribeProvisioningTemplateCommand,
  DescribeProvisioningTemplateVersionCommand,
  DescribeRoleAliasCommand,
  DescribeScheduledAuditCommand,
  DescribeSecurityProfileCommand,
  DescribeStreamCommand,
  DescribeThingCommand,
  DescribeThingGroupCommand,
  DescribeThingRegistrationTaskCommand,
  DescribeThingTypeCommand,
  DetachPolicyCommand,
  DetachPrincipalPolicyCommand,
  DetachSecurityProfileCommand,
  DetachThingPrincipalCommand,
  DisableTopicRuleCommand,
  DisassociateSbomFromPackageVersionCommand,
  EnableTopicRuleCommand,
  GetBehaviorModelTrainingSummariesCommand,
  GetBucketsAggregationCommand,
  GetCardinalityCommand,
  GetCommandCommand,
  GetCommandExecutionCommand,
  GetEffectivePoliciesCommand,
  GetIndexingConfigurationCommand,
  GetJobDocumentCommand,
  GetLoggingOptionsCommand,
  GetOTAUpdateCommand,
  GetPackageCommand,
  GetPackageConfigurationCommand,
  GetPackageVersionCommand,
  GetPercentilesCommand,
  GetPolicyCommand,
  GetPolicyVersionCommand,
  GetRegistrationCodeCommand,
  GetStatisticsCommand,
  GetThingConnectivityDataCommand,
  GetTopicRuleCommand,
  GetTopicRuleDestinationCommand,
  GetV2LoggingOptionsCommand,
  ListActiveViolationsCommand,
  ListAttachedPoliciesCommand,
  ListAuditFindingsCommand,
  ListAuditMitigationActionsExecutionsCommand,
  ListAuditMitigationActionsTasksCommand,
  ListAuditSuppressionsCommand,
  ListAuditTasksCommand,
  ListAuthorizersCommand,
  ListBillingGroupsCommand,
  ListCACertificatesCommand,
  ListCertificateProvidersCommand,
  ListCertificatesCommand,
  ListCertificatesByCACommand,
  ListCommandExecutionsCommand,
  ListCommandsCommand,
  ListCustomMetricsCommand,
  ListDetectMitigationActionsExecutionsCommand,
  ListDetectMitigationActionsTasksCommand,
  ListDimensionsCommand,
  ListDomainConfigurationsCommand,
  ListFleetMetricsCommand,
  ListIndicesCommand,
  ListJobExecutionsForJobCommand,
  ListJobExecutionsForThingCommand,
  ListJobsCommand,
  ListJobTemplatesCommand,
  ListManagedJobTemplatesCommand,
  ListMetricValuesCommand,
  ListMitigationActionsCommand,
  ListOTAUpdatesCommand,
  ListOutgoingCertificatesCommand,
  ListPackagesCommand,
  ListPackageVersionsCommand,
  ListPoliciesCommand,
  ListPolicyPrincipalsCommand,
  ListPolicyVersionsCommand,
  ListPrincipalPoliciesCommand,
  ListPrincipalThingsCommand,
  ListPrincipalThingsV2Command,
  ListProvisioningTemplatesCommand,
  ListProvisioningTemplateVersionsCommand,
  ListRelatedResourcesForAuditFindingCommand,
  ListRoleAliasesCommand,
  ListSbomValidationResultsCommand,
  ListScheduledAuditsCommand,
  ListSecurityProfilesCommand,
  ListSecurityProfilesForTargetCommand,
  ListStreamsCommand,
  ListTagsForResourceCommand,
  ListTargetsForPolicyCommand,
  ListTargetsForSecurityProfileCommand,
  ListThingGroupsCommand,
  ListThingGroupsForThingCommand,
  ListThingPrincipalsCommand,
  ListThingPrincipalsV2Command,
  ListThingRegistrationTaskReportsCommand,
  ListThingRegistrationTasksCommand,
  ListThingsCommand,
  ListThingsInBillingGroupCommand,
  ListThingsInThingGroupCommand,
  ListThingTypesCommand,
  ListTopicRuleDestinationsCommand,
  ListTopicRulesCommand,
  ListV2LoggingLevelsCommand,
  ListViolationEventsCommand,
  PutVerificationStateOnViolationCommand,
  RegisterCACertificateCommand,
  RegisterCertificateCommand,
  RegisterCertificateWithoutCACommand,
  RegisterThingCommand,
  RejectCertificateTransferCommand,
  RemoveThingFromBillingGroupCommand,
  RemoveThingFromThingGroupCommand,
  ReplaceTopicRuleCommand,
  SearchIndexCommand,
  SetDefaultAuthorizerCommand,
  SetDefaultPolicyVersionCommand,
  SetLoggingOptionsCommand,
  SetV2LoggingLevelCommand,
  SetV2LoggingOptionsCommand,
  StartAuditMitigationActionsTaskCommand,
  StartDetectMitigationActionsTaskCommand,
  StartOnDemandAuditTaskCommand,
  StartThingRegistrationTaskCommand,
  StopThingRegistrationTaskCommand,
  TagResourceCommand,
  TestAuthorizationCommand,
  TestInvokeAuthorizerCommand,
  TransferCertificateCommand,
  UntagResourceCommand,
  UpdateAccountAuditConfigurationCommand,
  UpdateAuditSuppressionCommand,
  UpdateAuthorizerCommand,
  UpdateBillingGroupCommand,
  UpdateCACertificateCommand,
  UpdateCertificateCommand,
  UpdateCertificateProviderCommand,
  UpdateCommandCommand,
  UpdateCustomMetricCommand,
  UpdateDimensionCommand,
  UpdateDomainConfigurationCommand,
  UpdateDynamicThingGroupCommand,
  UpdateEncryptionConfigurationCommand,
  UpdateEventConfigurationsCommand,
  UpdateFleetMetricCommand,
  UpdateIndexingConfigurationCommand,
  UpdateJobCommand,
  UpdateMitigationActionCommand,
  UpdatePackageCommand,
  UpdatePackageConfigurationCommand,
  UpdatePackageVersionCommand,
  UpdateProvisioningTemplateCommand,
  UpdateRoleAliasCommand,
  UpdateScheduledAuditCommand,
  UpdateSecurityProfileCommand,
  UpdateStreamCommand,
  UpdateThingCommand,
  UpdateThingGroupCommand,
  UpdateThingGroupsForThingCommand,
  UpdateThingTypeCommand,
  UpdateTopicRuleDestinationCommand,
  ValidateSecurityProfileBehaviorsCommand,
};
const paginators = {
  paginateGetBehaviorModelTrainingSummaries,
  paginateListActiveViolations,
  paginateListAttachedPolicies,
  paginateListAuditFindings,
  paginateListAuditMitigationActionsExecutions,
  paginateListAuditMitigationActionsTasks,
  paginateListAuditSuppressions,
  paginateListAuditTasks,
  paginateListAuthorizers,
  paginateListBillingGroups,
  paginateListCACertificates,
  paginateListCertificates,
  paginateListCertificatesByCA,
  paginateListCommandExecutions,
  paginateListCommands,
  paginateListCustomMetrics,
  paginateListDetectMitigationActionsExecutions,
  paginateListDetectMitigationActionsTasks,
  paginateListDimensions,
  paginateListDomainConfigurations,
  paginateListFleetMetrics,
  paginateListIndices,
  paginateListJobExecutionsForJob,
  paginateListJobExecutionsForThing,
  paginateListJobs,
  paginateListJobTemplates,
  paginateListManagedJobTemplates,
  paginateListMetricValues,
  paginateListMitigationActions,
  paginateListOTAUpdates,
  paginateListOutgoingCertificates,
  paginateListPackages,
  paginateListPackageVersions,
  paginateListPolicies,
  paginateListPolicyPrincipals,
  paginateListPrincipalPolicies,
  paginateListPrincipalThings,
  paginateListPrincipalThingsV2,
  paginateListProvisioningTemplates,
  paginateListProvisioningTemplateVersions,
  paginateListRelatedResourcesForAuditFinding,
  paginateListRoleAliases,
  paginateListSbomValidationResults,
  paginateListScheduledAudits,
  paginateListSecurityProfiles,
  paginateListSecurityProfilesForTarget,
  paginateListStreams,
  paginateListTagsForResource,
  paginateListTargetsForPolicy,
  paginateListTargetsForSecurityProfile,
  paginateListThingGroups,
  paginateListThingGroupsForThing,
  paginateListThingPrincipals,
  paginateListThingPrincipalsV2,
  paginateListThingRegistrationTaskReports,
  paginateListThingRegistrationTasks,
  paginateListThings,
  paginateListThingsInBillingGroup,
  paginateListThingsInThingGroup,
  paginateListThingTypes,
  paginateListTopicRuleDestinations,
  paginateListTopicRules,
  paginateListV2LoggingLevels,
  paginateListViolationEvents,
};

/**
 * @public
 */
export interface IoTRequestOptions extends __HttpHandlerOptions {
  metricsRecorder?: __MetricsRecorder<unknown>;
}

export interface IoT {
  /**
   * @see {@link AcceptCertificateTransferCommand}
   */
  acceptCertificateTransfer(
    args: AcceptCertificateTransferCommandInput,
    options?: IoTRequestOptions
  ): Promise<AcceptCertificateTransferCommandOutput>;
  acceptCertificateTransfer(
    args: AcceptCertificateTransferCommandInput,
    cb: (err: any, data?: AcceptCertificateTransferCommandOutput) => void
  ): void;
  acceptCertificateTransfer(
    args: AcceptCertificateTransferCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: AcceptCertificateTransferCommandOutput) => void
  ): void;

  /**
   * @see {@link AddThingToBillingGroupCommand}
   */
  addThingToBillingGroup(): Promise<AddThingToBillingGroupCommandOutput>;
  addThingToBillingGroup(
    args: AddThingToBillingGroupCommandInput,
    options?: IoTRequestOptions
  ): Promise<AddThingToBillingGroupCommandOutput>;
  addThingToBillingGroup(
    args: AddThingToBillingGroupCommandInput,
    cb: (err: any, data?: AddThingToBillingGroupCommandOutput) => void
  ): void;
  addThingToBillingGroup(
    args: AddThingToBillingGroupCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: AddThingToBillingGroupCommandOutput) => void
  ): void;

  /**
   * @see {@link AddThingToThingGroupCommand}
   */
  addThingToThingGroup(): Promise<AddThingToThingGroupCommandOutput>;
  addThingToThingGroup(
    args: AddThingToThingGroupCommandInput,
    options?: IoTRequestOptions
  ): Promise<AddThingToThingGroupCommandOutput>;
  addThingToThingGroup(
    args: AddThingToThingGroupCommandInput,
    cb: (err: any, data?: AddThingToThingGroupCommandOutput) => void
  ): void;
  addThingToThingGroup(
    args: AddThingToThingGroupCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: AddThingToThingGroupCommandOutput) => void
  ): void;

  /**
   * @see {@link AssociateSbomWithPackageVersionCommand}
   */
  associateSbomWithPackageVersion(
    args: AssociateSbomWithPackageVersionCommandInput,
    options?: IoTRequestOptions
  ): Promise<AssociateSbomWithPackageVersionCommandOutput>;
  associateSbomWithPackageVersion(
    args: AssociateSbomWithPackageVersionCommandInput,
    cb: (err: any, data?: AssociateSbomWithPackageVersionCommandOutput) => void
  ): void;
  associateSbomWithPackageVersion(
    args: AssociateSbomWithPackageVersionCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: AssociateSbomWithPackageVersionCommandOutput) => void
  ): void;

  /**
   * @see {@link AssociateTargetsWithJobCommand}
   */
  associateTargetsWithJob(
    args: AssociateTargetsWithJobCommandInput,
    options?: IoTRequestOptions
  ): Promise<AssociateTargetsWithJobCommandOutput>;
  associateTargetsWithJob(
    args: AssociateTargetsWithJobCommandInput,
    cb: (err: any, data?: AssociateTargetsWithJobCommandOutput) => void
  ): void;
  associateTargetsWithJob(
    args: AssociateTargetsWithJobCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: AssociateTargetsWithJobCommandOutput) => void
  ): void;

  /**
   * @see {@link AttachPolicyCommand}
   */
  attachPolicy(
    args: AttachPolicyCommandInput,
    options?: IoTRequestOptions
  ): Promise<AttachPolicyCommandOutput>;
  attachPolicy(
    args: AttachPolicyCommandInput,
    cb: (err: any, data?: AttachPolicyCommandOutput) => void
  ): void;
  attachPolicy(
    args: AttachPolicyCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: AttachPolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link AttachPrincipalPolicyCommand}
   */
  attachPrincipalPolicy(
    args: AttachPrincipalPolicyCommandInput,
    options?: IoTRequestOptions
  ): Promise<AttachPrincipalPolicyCommandOutput>;
  attachPrincipalPolicy(
    args: AttachPrincipalPolicyCommandInput,
    cb: (err: any, data?: AttachPrincipalPolicyCommandOutput) => void
  ): void;
  attachPrincipalPolicy(
    args: AttachPrincipalPolicyCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: AttachPrincipalPolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link AttachSecurityProfileCommand}
   */
  attachSecurityProfile(
    args: AttachSecurityProfileCommandInput,
    options?: IoTRequestOptions
  ): Promise<AttachSecurityProfileCommandOutput>;
  attachSecurityProfile(
    args: AttachSecurityProfileCommandInput,
    cb: (err: any, data?: AttachSecurityProfileCommandOutput) => void
  ): void;
  attachSecurityProfile(
    args: AttachSecurityProfileCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: AttachSecurityProfileCommandOutput) => void
  ): void;

  /**
   * @see {@link AttachThingPrincipalCommand}
   */
  attachThingPrincipal(
    args: AttachThingPrincipalCommandInput,
    options?: IoTRequestOptions
  ): Promise<AttachThingPrincipalCommandOutput>;
  attachThingPrincipal(
    args: AttachThingPrincipalCommandInput,
    cb: (err: any, data?: AttachThingPrincipalCommandOutput) => void
  ): void;
  attachThingPrincipal(
    args: AttachThingPrincipalCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: AttachThingPrincipalCommandOutput) => void
  ): void;

  /**
   * @see {@link CancelAuditMitigationActionsTaskCommand}
   */
  cancelAuditMitigationActionsTask(
    args: CancelAuditMitigationActionsTaskCommandInput,
    options?: IoTRequestOptions
  ): Promise<CancelAuditMitigationActionsTaskCommandOutput>;
  cancelAuditMitigationActionsTask(
    args: CancelAuditMitigationActionsTaskCommandInput,
    cb: (err: any, data?: CancelAuditMitigationActionsTaskCommandOutput) => void
  ): void;
  cancelAuditMitigationActionsTask(
    args: CancelAuditMitigationActionsTaskCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: CancelAuditMitigationActionsTaskCommandOutput) => void
  ): void;

  /**
   * @see {@link CancelAuditTaskCommand}
   */
  cancelAuditTask(
    args: CancelAuditTaskCommandInput,
    options?: IoTRequestOptions
  ): Promise<CancelAuditTaskCommandOutput>;
  cancelAuditTask(
    args: CancelAuditTaskCommandInput,
    cb: (err: any, data?: CancelAuditTaskCommandOutput) => void
  ): void;
  cancelAuditTask(
    args: CancelAuditTaskCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: CancelAuditTaskCommandOutput) => void
  ): void;

  /**
   * @see {@link CancelCertificateTransferCommand}
   */
  cancelCertificateTransfer(
    args: CancelCertificateTransferCommandInput,
    options?: IoTRequestOptions
  ): Promise<CancelCertificateTransferCommandOutput>;
  cancelCertificateTransfer(
    args: CancelCertificateTransferCommandInput,
    cb: (err: any, data?: CancelCertificateTransferCommandOutput) => void
  ): void;
  cancelCertificateTransfer(
    args: CancelCertificateTransferCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: CancelCertificateTransferCommandOutput) => void
  ): void;

  /**
   * @see {@link CancelDetectMitigationActionsTaskCommand}
   */
  cancelDetectMitigationActionsTask(
    args: CancelDetectMitigationActionsTaskCommandInput,
    options?: IoTRequestOptions
  ): Promise<CancelDetectMitigationActionsTaskCommandOutput>;
  cancelDetectMitigationActionsTask(
    args: CancelDetectMitigationActionsTaskCommandInput,
    cb: (err: any, data?: CancelDetectMitigationActionsTaskCommandOutput) => void
  ): void;
  cancelDetectMitigationActionsTask(
    args: CancelDetectMitigationActionsTaskCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: CancelDetectMitigationActionsTaskCommandOutput) => void
  ): void;

  /**
   * @see {@link CancelJobCommand}
   */
  cancelJob(
    args: CancelJobCommandInput,
    options?: IoTRequestOptions
  ): Promise<CancelJobCommandOutput>;
  cancelJob(
    args: CancelJobCommandInput,
    cb: (err: any, data?: CancelJobCommandOutput) => void
  ): void;
  cancelJob(
    args: CancelJobCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: CancelJobCommandOutput) => void
  ): void;

  /**
   * @see {@link CancelJobExecutionCommand}
   */
  cancelJobExecution(
    args: CancelJobExecutionCommandInput,
    options?: IoTRequestOptions
  ): Promise<CancelJobExecutionCommandOutput>;
  cancelJobExecution(
    args: CancelJobExecutionCommandInput,
    cb: (err: any, data?: CancelJobExecutionCommandOutput) => void
  ): void;
  cancelJobExecution(
    args: CancelJobExecutionCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: CancelJobExecutionCommandOutput) => void
  ): void;

  /**
   * @see {@link ClearDefaultAuthorizerCommand}
   */
  clearDefaultAuthorizer(): Promise<ClearDefaultAuthorizerCommandOutput>;
  clearDefaultAuthorizer(
    args: ClearDefaultAuthorizerCommandInput,
    options?: IoTRequestOptions
  ): Promise<ClearDefaultAuthorizerCommandOutput>;
  clearDefaultAuthorizer(
    args: ClearDefaultAuthorizerCommandInput,
    cb: (err: any, data?: ClearDefaultAuthorizerCommandOutput) => void
  ): void;
  clearDefaultAuthorizer(
    args: ClearDefaultAuthorizerCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: ClearDefaultAuthorizerCommandOutput) => void
  ): void;

  /**
   * @see {@link ConfirmTopicRuleDestinationCommand}
   */
  confirmTopicRuleDestination(
    args: ConfirmTopicRuleDestinationCommandInput,
    options?: IoTRequestOptions
  ): Promise<ConfirmTopicRuleDestinationCommandOutput>;
  confirmTopicRuleDestination(
    args: ConfirmTopicRuleDestinationCommandInput,
    cb: (err: any, data?: ConfirmTopicRuleDestinationCommandOutput) => void
  ): void;
  confirmTopicRuleDestination(
    args: ConfirmTopicRuleDestinationCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: ConfirmTopicRuleDestinationCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateAuditSuppressionCommand}
   */
  createAuditSuppression(
    args: CreateAuditSuppressionCommandInput,
    options?: IoTRequestOptions
  ): Promise<CreateAuditSuppressionCommandOutput>;
  createAuditSuppression(
    args: CreateAuditSuppressionCommandInput,
    cb: (err: any, data?: CreateAuditSuppressionCommandOutput) => void
  ): void;
  createAuditSuppression(
    args: CreateAuditSuppressionCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: CreateAuditSuppressionCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateAuthorizerCommand}
   */
  createAuthorizer(
    args: CreateAuthorizerCommandInput,
    options?: IoTRequestOptions
  ): Promise<CreateAuthorizerCommandOutput>;
  createAuthorizer(
    args: CreateAuthorizerCommandInput,
    cb: (err: any, data?: CreateAuthorizerCommandOutput) => void
  ): void;
  createAuthorizer(
    args: CreateAuthorizerCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: CreateAuthorizerCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateBillingGroupCommand}
   */
  createBillingGroup(
    args: CreateBillingGroupCommandInput,
    options?: IoTRequestOptions
  ): Promise<CreateBillingGroupCommandOutput>;
  createBillingGroup(
    args: CreateBillingGroupCommandInput,
    cb: (err: any, data?: CreateBillingGroupCommandOutput) => void
  ): void;
  createBillingGroup(
    args: CreateBillingGroupCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: CreateBillingGroupCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateCertificateFromCsrCommand}
   */
  createCertificateFromCsr(
    args: CreateCertificateFromCsrCommandInput,
    options?: IoTRequestOptions
  ): Promise<CreateCertificateFromCsrCommandOutput>;
  createCertificateFromCsr(
    args: CreateCertificateFromCsrCommandInput,
    cb: (err: any, data?: CreateCertificateFromCsrCommandOutput) => void
  ): void;
  createCertificateFromCsr(
    args: CreateCertificateFromCsrCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: CreateCertificateFromCsrCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateCertificateProviderCommand}
   */
  createCertificateProvider(
    args: CreateCertificateProviderCommandInput,
    options?: IoTRequestOptions
  ): Promise<CreateCertificateProviderCommandOutput>;
  createCertificateProvider(
    args: CreateCertificateProviderCommandInput,
    cb: (err: any, data?: CreateCertificateProviderCommandOutput) => void
  ): void;
  createCertificateProvider(
    args: CreateCertificateProviderCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: CreateCertificateProviderCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateCommandCommand}
   */
  createCommand(
    args: CreateCommandCommandInput,
    options?: IoTRequestOptions
  ): Promise<CreateCommandCommandOutput>;
  createCommand(
    args: CreateCommandCommandInput,
    cb: (err: any, data?: CreateCommandCommandOutput) => void
  ): void;
  createCommand(
    args: CreateCommandCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: CreateCommandCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateCustomMetricCommand}
   */
  createCustomMetric(
    args: CreateCustomMetricCommandInput,
    options?: IoTRequestOptions
  ): Promise<CreateCustomMetricCommandOutput>;
  createCustomMetric(
    args: CreateCustomMetricCommandInput,
    cb: (err: any, data?: CreateCustomMetricCommandOutput) => void
  ): void;
  createCustomMetric(
    args: CreateCustomMetricCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: CreateCustomMetricCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateDimensionCommand}
   */
  createDimension(
    args: CreateDimensionCommandInput,
    options?: IoTRequestOptions
  ): Promise<CreateDimensionCommandOutput>;
  createDimension(
    args: CreateDimensionCommandInput,
    cb: (err: any, data?: CreateDimensionCommandOutput) => void
  ): void;
  createDimension(
    args: CreateDimensionCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: CreateDimensionCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateDomainConfigurationCommand}
   */
  createDomainConfiguration(
    args: CreateDomainConfigurationCommandInput,
    options?: IoTRequestOptions
  ): Promise<CreateDomainConfigurationCommandOutput>;
  createDomainConfiguration(
    args: CreateDomainConfigurationCommandInput,
    cb: (err: any, data?: CreateDomainConfigurationCommandOutput) => void
  ): void;
  createDomainConfiguration(
    args: CreateDomainConfigurationCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: CreateDomainConfigurationCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateDynamicThingGroupCommand}
   */
  createDynamicThingGroup(
    args: CreateDynamicThingGroupCommandInput,
    options?: IoTRequestOptions
  ): Promise<CreateDynamicThingGroupCommandOutput>;
  createDynamicThingGroup(
    args: CreateDynamicThingGroupCommandInput,
    cb: (err: any, data?: CreateDynamicThingGroupCommandOutput) => void
  ): void;
  createDynamicThingGroup(
    args: CreateDynamicThingGroupCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: CreateDynamicThingGroupCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateFleetMetricCommand}
   */
  createFleetMetric(
    args: CreateFleetMetricCommandInput,
    options?: IoTRequestOptions
  ): Promise<CreateFleetMetricCommandOutput>;
  createFleetMetric(
    args: CreateFleetMetricCommandInput,
    cb: (err: any, data?: CreateFleetMetricCommandOutput) => void
  ): void;
  createFleetMetric(
    args: CreateFleetMetricCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: CreateFleetMetricCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateJobCommand}
   */
  createJob(
    args: CreateJobCommandInput,
    options?: IoTRequestOptions
  ): Promise<CreateJobCommandOutput>;
  createJob(
    args: CreateJobCommandInput,
    cb: (err: any, data?: CreateJobCommandOutput) => void
  ): void;
  createJob(
    args: CreateJobCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: CreateJobCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateJobTemplateCommand}
   */
  createJobTemplate(
    args: CreateJobTemplateCommandInput,
    options?: IoTRequestOptions
  ): Promise<CreateJobTemplateCommandOutput>;
  createJobTemplate(
    args: CreateJobTemplateCommandInput,
    cb: (err: any, data?: CreateJobTemplateCommandOutput) => void
  ): void;
  createJobTemplate(
    args: CreateJobTemplateCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: CreateJobTemplateCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateKeysAndCertificateCommand}
   */
  createKeysAndCertificate(): Promise<CreateKeysAndCertificateCommandOutput>;
  createKeysAndCertificate(
    args: CreateKeysAndCertificateCommandInput,
    options?: IoTRequestOptions
  ): Promise<CreateKeysAndCertificateCommandOutput>;
  createKeysAndCertificate(
    args: CreateKeysAndCertificateCommandInput,
    cb: (err: any, data?: CreateKeysAndCertificateCommandOutput) => void
  ): void;
  createKeysAndCertificate(
    args: CreateKeysAndCertificateCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: CreateKeysAndCertificateCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateMitigationActionCommand}
   */
  createMitigationAction(
    args: CreateMitigationActionCommandInput,
    options?: IoTRequestOptions
  ): Promise<CreateMitigationActionCommandOutput>;
  createMitigationAction(
    args: CreateMitigationActionCommandInput,
    cb: (err: any, data?: CreateMitigationActionCommandOutput) => void
  ): void;
  createMitigationAction(
    args: CreateMitigationActionCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: CreateMitigationActionCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateOTAUpdateCommand}
   */
  createOTAUpdate(
    args: CreateOTAUpdateCommandInput,
    options?: IoTRequestOptions
  ): Promise<CreateOTAUpdateCommandOutput>;
  createOTAUpdate(
    args: CreateOTAUpdateCommandInput,
    cb: (err: any, data?: CreateOTAUpdateCommandOutput) => void
  ): void;
  createOTAUpdate(
    args: CreateOTAUpdateCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: CreateOTAUpdateCommandOutput) => void
  ): void;

  /**
   * @see {@link CreatePackageCommand}
   */
  createPackage(
    args: CreatePackageCommandInput,
    options?: IoTRequestOptions
  ): Promise<CreatePackageCommandOutput>;
  createPackage(
    args: CreatePackageCommandInput,
    cb: (err: any, data?: CreatePackageCommandOutput) => void
  ): void;
  createPackage(
    args: CreatePackageCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: CreatePackageCommandOutput) => void
  ): void;

  /**
   * @see {@link CreatePackageVersionCommand}
   */
  createPackageVersion(
    args: CreatePackageVersionCommandInput,
    options?: IoTRequestOptions
  ): Promise<CreatePackageVersionCommandOutput>;
  createPackageVersion(
    args: CreatePackageVersionCommandInput,
    cb: (err: any, data?: CreatePackageVersionCommandOutput) => void
  ): void;
  createPackageVersion(
    args: CreatePackageVersionCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: CreatePackageVersionCommandOutput) => void
  ): void;

  /**
   * @see {@link CreatePolicyCommand}
   */
  createPolicy(
    args: CreatePolicyCommandInput,
    options?: IoTRequestOptions
  ): Promise<CreatePolicyCommandOutput>;
  createPolicy(
    args: CreatePolicyCommandInput,
    cb: (err: any, data?: CreatePolicyCommandOutput) => void
  ): void;
  createPolicy(
    args: CreatePolicyCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: CreatePolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link CreatePolicyVersionCommand}
   */
  createPolicyVersion(
    args: CreatePolicyVersionCommandInput,
    options?: IoTRequestOptions
  ): Promise<CreatePolicyVersionCommandOutput>;
  createPolicyVersion(
    args: CreatePolicyVersionCommandInput,
    cb: (err: any, data?: CreatePolicyVersionCommandOutput) => void
  ): void;
  createPolicyVersion(
    args: CreatePolicyVersionCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: CreatePolicyVersionCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateProvisioningClaimCommand}
   */
  createProvisioningClaim(
    args: CreateProvisioningClaimCommandInput,
    options?: IoTRequestOptions
  ): Promise<CreateProvisioningClaimCommandOutput>;
  createProvisioningClaim(
    args: CreateProvisioningClaimCommandInput,
    cb: (err: any, data?: CreateProvisioningClaimCommandOutput) => void
  ): void;
  createProvisioningClaim(
    args: CreateProvisioningClaimCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: CreateProvisioningClaimCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateProvisioningTemplateCommand}
   */
  createProvisioningTemplate(
    args: CreateProvisioningTemplateCommandInput,
    options?: IoTRequestOptions
  ): Promise<CreateProvisioningTemplateCommandOutput>;
  createProvisioningTemplate(
    args: CreateProvisioningTemplateCommandInput,
    cb: (err: any, data?: CreateProvisioningTemplateCommandOutput) => void
  ): void;
  createProvisioningTemplate(
    args: CreateProvisioningTemplateCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: CreateProvisioningTemplateCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateProvisioningTemplateVersionCommand}
   */
  createProvisioningTemplateVersion(
    args: CreateProvisioningTemplateVersionCommandInput,
    options?: IoTRequestOptions
  ): Promise<CreateProvisioningTemplateVersionCommandOutput>;
  createProvisioningTemplateVersion(
    args: CreateProvisioningTemplateVersionCommandInput,
    cb: (err: any, data?: CreateProvisioningTemplateVersionCommandOutput) => void
  ): void;
  createProvisioningTemplateVersion(
    args: CreateProvisioningTemplateVersionCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: CreateProvisioningTemplateVersionCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateRoleAliasCommand}
   */
  createRoleAlias(
    args: CreateRoleAliasCommandInput,
    options?: IoTRequestOptions
  ): Promise<CreateRoleAliasCommandOutput>;
  createRoleAlias(
    args: CreateRoleAliasCommandInput,
    cb: (err: any, data?: CreateRoleAliasCommandOutput) => void
  ): void;
  createRoleAlias(
    args: CreateRoleAliasCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: CreateRoleAliasCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateScheduledAuditCommand}
   */
  createScheduledAudit(
    args: CreateScheduledAuditCommandInput,
    options?: IoTRequestOptions
  ): Promise<CreateScheduledAuditCommandOutput>;
  createScheduledAudit(
    args: CreateScheduledAuditCommandInput,
    cb: (err: any, data?: CreateScheduledAuditCommandOutput) => void
  ): void;
  createScheduledAudit(
    args: CreateScheduledAuditCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: CreateScheduledAuditCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateSecurityProfileCommand}
   */
  createSecurityProfile(
    args: CreateSecurityProfileCommandInput,
    options?: IoTRequestOptions
  ): Promise<CreateSecurityProfileCommandOutput>;
  createSecurityProfile(
    args: CreateSecurityProfileCommandInput,
    cb: (err: any, data?: CreateSecurityProfileCommandOutput) => void
  ): void;
  createSecurityProfile(
    args: CreateSecurityProfileCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: CreateSecurityProfileCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateStreamCommand}
   */
  createStream(
    args: CreateStreamCommandInput,
    options?: IoTRequestOptions
  ): Promise<CreateStreamCommandOutput>;
  createStream(
    args: CreateStreamCommandInput,
    cb: (err: any, data?: CreateStreamCommandOutput) => void
  ): void;
  createStream(
    args: CreateStreamCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: CreateStreamCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateThingCommand}
   */
  createThing(
    args: CreateThingCommandInput,
    options?: IoTRequestOptions
  ): Promise<CreateThingCommandOutput>;
  createThing(
    args: CreateThingCommandInput,
    cb: (err: any, data?: CreateThingCommandOutput) => void
  ): void;
  createThing(
    args: CreateThingCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: CreateThingCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateThingGroupCommand}
   */
  createThingGroup(
    args: CreateThingGroupCommandInput,
    options?: IoTRequestOptions
  ): Promise<CreateThingGroupCommandOutput>;
  createThingGroup(
    args: CreateThingGroupCommandInput,
    cb: (err: any, data?: CreateThingGroupCommandOutput) => void
  ): void;
  createThingGroup(
    args: CreateThingGroupCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: CreateThingGroupCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateThingTypeCommand}
   */
  createThingType(
    args: CreateThingTypeCommandInput,
    options?: IoTRequestOptions
  ): Promise<CreateThingTypeCommandOutput>;
  createThingType(
    args: CreateThingTypeCommandInput,
    cb: (err: any, data?: CreateThingTypeCommandOutput) => void
  ): void;
  createThingType(
    args: CreateThingTypeCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: CreateThingTypeCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateTopicRuleCommand}
   */
  createTopicRule(
    args: CreateTopicRuleCommandInput,
    options?: IoTRequestOptions
  ): Promise<CreateTopicRuleCommandOutput>;
  createTopicRule(
    args: CreateTopicRuleCommandInput,
    cb: (err: any, data?: CreateTopicRuleCommandOutput) => void
  ): void;
  createTopicRule(
    args: CreateTopicRuleCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: CreateTopicRuleCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateTopicRuleDestinationCommand}
   */
  createTopicRuleDestination(
    args: CreateTopicRuleDestinationCommandInput,
    options?: IoTRequestOptions
  ): Promise<CreateTopicRuleDestinationCommandOutput>;
  createTopicRuleDestination(
    args: CreateTopicRuleDestinationCommandInput,
    cb: (err: any, data?: CreateTopicRuleDestinationCommandOutput) => void
  ): void;
  createTopicRuleDestination(
    args: CreateTopicRuleDestinationCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: CreateTopicRuleDestinationCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteAccountAuditConfigurationCommand}
   */
  deleteAccountAuditConfiguration(): Promise<DeleteAccountAuditConfigurationCommandOutput>;
  deleteAccountAuditConfiguration(
    args: DeleteAccountAuditConfigurationCommandInput,
    options?: IoTRequestOptions
  ): Promise<DeleteAccountAuditConfigurationCommandOutput>;
  deleteAccountAuditConfiguration(
    args: DeleteAccountAuditConfigurationCommandInput,
    cb: (err: any, data?: DeleteAccountAuditConfigurationCommandOutput) => void
  ): void;
  deleteAccountAuditConfiguration(
    args: DeleteAccountAuditConfigurationCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: DeleteAccountAuditConfigurationCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteAuditSuppressionCommand}
   */
  deleteAuditSuppression(
    args: DeleteAuditSuppressionCommandInput,
    options?: IoTRequestOptions
  ): Promise<DeleteAuditSuppressionCommandOutput>;
  deleteAuditSuppression(
    args: DeleteAuditSuppressionCommandInput,
    cb: (err: any, data?: DeleteAuditSuppressionCommandOutput) => void
  ): void;
  deleteAuditSuppression(
    args: DeleteAuditSuppressionCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: DeleteAuditSuppressionCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteAuthorizerCommand}
   */
  deleteAuthorizer(
    args: DeleteAuthorizerCommandInput,
    options?: IoTRequestOptions
  ): Promise<DeleteAuthorizerCommandOutput>;
  deleteAuthorizer(
    args: DeleteAuthorizerCommandInput,
    cb: (err: any, data?: DeleteAuthorizerCommandOutput) => void
  ): void;
  deleteAuthorizer(
    args: DeleteAuthorizerCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: DeleteAuthorizerCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteBillingGroupCommand}
   */
  deleteBillingGroup(
    args: DeleteBillingGroupCommandInput,
    options?: IoTRequestOptions
  ): Promise<DeleteBillingGroupCommandOutput>;
  deleteBillingGroup(
    args: DeleteBillingGroupCommandInput,
    cb: (err: any, data?: DeleteBillingGroupCommandOutput) => void
  ): void;
  deleteBillingGroup(
    args: DeleteBillingGroupCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: DeleteBillingGroupCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteCACertificateCommand}
   */
  deleteCACertificate(
    args: DeleteCACertificateCommandInput,
    options?: IoTRequestOptions
  ): Promise<DeleteCACertificateCommandOutput>;
  deleteCACertificate(
    args: DeleteCACertificateCommandInput,
    cb: (err: any, data?: DeleteCACertificateCommandOutput) => void
  ): void;
  deleteCACertificate(
    args: DeleteCACertificateCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: DeleteCACertificateCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteCertificateCommand}
   */
  deleteCertificate(
    args: DeleteCertificateCommandInput,
    options?: IoTRequestOptions
  ): Promise<DeleteCertificateCommandOutput>;
  deleteCertificate(
    args: DeleteCertificateCommandInput,
    cb: (err: any, data?: DeleteCertificateCommandOutput) => void
  ): void;
  deleteCertificate(
    args: DeleteCertificateCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: DeleteCertificateCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteCertificateProviderCommand}
   */
  deleteCertificateProvider(
    args: DeleteCertificateProviderCommandInput,
    options?: IoTRequestOptions
  ): Promise<DeleteCertificateProviderCommandOutput>;
  deleteCertificateProvider(
    args: DeleteCertificateProviderCommandInput,
    cb: (err: any, data?: DeleteCertificateProviderCommandOutput) => void
  ): void;
  deleteCertificateProvider(
    args: DeleteCertificateProviderCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: DeleteCertificateProviderCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteCommandCommand}
   */
  deleteCommand(
    args: DeleteCommandCommandInput,
    options?: IoTRequestOptions
  ): Promise<DeleteCommandCommandOutput>;
  deleteCommand(
    args: DeleteCommandCommandInput,
    cb: (err: any, data?: DeleteCommandCommandOutput) => void
  ): void;
  deleteCommand(
    args: DeleteCommandCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: DeleteCommandCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteCommandExecutionCommand}
   */
  deleteCommandExecution(
    args: DeleteCommandExecutionCommandInput,
    options?: IoTRequestOptions
  ): Promise<DeleteCommandExecutionCommandOutput>;
  deleteCommandExecution(
    args: DeleteCommandExecutionCommandInput,
    cb: (err: any, data?: DeleteCommandExecutionCommandOutput) => void
  ): void;
  deleteCommandExecution(
    args: DeleteCommandExecutionCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: DeleteCommandExecutionCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteCustomMetricCommand}
   */
  deleteCustomMetric(
    args: DeleteCustomMetricCommandInput,
    options?: IoTRequestOptions
  ): Promise<DeleteCustomMetricCommandOutput>;
  deleteCustomMetric(
    args: DeleteCustomMetricCommandInput,
    cb: (err: any, data?: DeleteCustomMetricCommandOutput) => void
  ): void;
  deleteCustomMetric(
    args: DeleteCustomMetricCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: DeleteCustomMetricCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteDimensionCommand}
   */
  deleteDimension(
    args: DeleteDimensionCommandInput,
    options?: IoTRequestOptions
  ): Promise<DeleteDimensionCommandOutput>;
  deleteDimension(
    args: DeleteDimensionCommandInput,
    cb: (err: any, data?: DeleteDimensionCommandOutput) => void
  ): void;
  deleteDimension(
    args: DeleteDimensionCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: DeleteDimensionCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteDomainConfigurationCommand}
   */
  deleteDomainConfiguration(
    args: DeleteDomainConfigurationCommandInput,
    options?: IoTRequestOptions
  ): Promise<DeleteDomainConfigurationCommandOutput>;
  deleteDomainConfiguration(
    args: DeleteDomainConfigurationCommandInput,
    cb: (err: any, data?: DeleteDomainConfigurationCommandOutput) => void
  ): void;
  deleteDomainConfiguration(
    args: DeleteDomainConfigurationCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: DeleteDomainConfigurationCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteDynamicThingGroupCommand}
   */
  deleteDynamicThingGroup(
    args: DeleteDynamicThingGroupCommandInput,
    options?: IoTRequestOptions
  ): Promise<DeleteDynamicThingGroupCommandOutput>;
  deleteDynamicThingGroup(
    args: DeleteDynamicThingGroupCommandInput,
    cb: (err: any, data?: DeleteDynamicThingGroupCommandOutput) => void
  ): void;
  deleteDynamicThingGroup(
    args: DeleteDynamicThingGroupCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: DeleteDynamicThingGroupCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteFleetMetricCommand}
   */
  deleteFleetMetric(
    args: DeleteFleetMetricCommandInput,
    options?: IoTRequestOptions
  ): Promise<DeleteFleetMetricCommandOutput>;
  deleteFleetMetric(
    args: DeleteFleetMetricCommandInput,
    cb: (err: any, data?: DeleteFleetMetricCommandOutput) => void
  ): void;
  deleteFleetMetric(
    args: DeleteFleetMetricCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: DeleteFleetMetricCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteJobCommand}
   */
  deleteJob(
    args: DeleteJobCommandInput,
    options?: IoTRequestOptions
  ): Promise<DeleteJobCommandOutput>;
  deleteJob(
    args: DeleteJobCommandInput,
    cb: (err: any, data?: DeleteJobCommandOutput) => void
  ): void;
  deleteJob(
    args: DeleteJobCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: DeleteJobCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteJobExecutionCommand}
   */
  deleteJobExecution(
    args: DeleteJobExecutionCommandInput,
    options?: IoTRequestOptions
  ): Promise<DeleteJobExecutionCommandOutput>;
  deleteJobExecution(
    args: DeleteJobExecutionCommandInput,
    cb: (err: any, data?: DeleteJobExecutionCommandOutput) => void
  ): void;
  deleteJobExecution(
    args: DeleteJobExecutionCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: DeleteJobExecutionCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteJobTemplateCommand}
   */
  deleteJobTemplate(
    args: DeleteJobTemplateCommandInput,
    options?: IoTRequestOptions
  ): Promise<DeleteJobTemplateCommandOutput>;
  deleteJobTemplate(
    args: DeleteJobTemplateCommandInput,
    cb: (err: any, data?: DeleteJobTemplateCommandOutput) => void
  ): void;
  deleteJobTemplate(
    args: DeleteJobTemplateCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: DeleteJobTemplateCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteMitigationActionCommand}
   */
  deleteMitigationAction(
    args: DeleteMitigationActionCommandInput,
    options?: IoTRequestOptions
  ): Promise<DeleteMitigationActionCommandOutput>;
  deleteMitigationAction(
    args: DeleteMitigationActionCommandInput,
    cb: (err: any, data?: DeleteMitigationActionCommandOutput) => void
  ): void;
  deleteMitigationAction(
    args: DeleteMitigationActionCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: DeleteMitigationActionCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteOTAUpdateCommand}
   */
  deleteOTAUpdate(
    args: DeleteOTAUpdateCommandInput,
    options?: IoTRequestOptions
  ): Promise<DeleteOTAUpdateCommandOutput>;
  deleteOTAUpdate(
    args: DeleteOTAUpdateCommandInput,
    cb: (err: any, data?: DeleteOTAUpdateCommandOutput) => void
  ): void;
  deleteOTAUpdate(
    args: DeleteOTAUpdateCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: DeleteOTAUpdateCommandOutput) => void
  ): void;

  /**
   * @see {@link DeletePackageCommand}
   */
  deletePackage(
    args: DeletePackageCommandInput,
    options?: IoTRequestOptions
  ): Promise<DeletePackageCommandOutput>;
  deletePackage(
    args: DeletePackageCommandInput,
    cb: (err: any, data?: DeletePackageCommandOutput) => void
  ): void;
  deletePackage(
    args: DeletePackageCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: DeletePackageCommandOutput) => void
  ): void;

  /**
   * @see {@link DeletePackageVersionCommand}
   */
  deletePackageVersion(
    args: DeletePackageVersionCommandInput,
    options?: IoTRequestOptions
  ): Promise<DeletePackageVersionCommandOutput>;
  deletePackageVersion(
    args: DeletePackageVersionCommandInput,
    cb: (err: any, data?: DeletePackageVersionCommandOutput) => void
  ): void;
  deletePackageVersion(
    args: DeletePackageVersionCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: DeletePackageVersionCommandOutput) => void
  ): void;

  /**
   * @see {@link DeletePolicyCommand}
   */
  deletePolicy(
    args: DeletePolicyCommandInput,
    options?: IoTRequestOptions
  ): Promise<DeletePolicyCommandOutput>;
  deletePolicy(
    args: DeletePolicyCommandInput,
    cb: (err: any, data?: DeletePolicyCommandOutput) => void
  ): void;
  deletePolicy(
    args: DeletePolicyCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: DeletePolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link DeletePolicyVersionCommand}
   */
  deletePolicyVersion(
    args: DeletePolicyVersionCommandInput,
    options?: IoTRequestOptions
  ): Promise<DeletePolicyVersionCommandOutput>;
  deletePolicyVersion(
    args: DeletePolicyVersionCommandInput,
    cb: (err: any, data?: DeletePolicyVersionCommandOutput) => void
  ): void;
  deletePolicyVersion(
    args: DeletePolicyVersionCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: DeletePolicyVersionCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteProvisioningTemplateCommand}
   */
  deleteProvisioningTemplate(
    args: DeleteProvisioningTemplateCommandInput,
    options?: IoTRequestOptions
  ): Promise<DeleteProvisioningTemplateCommandOutput>;
  deleteProvisioningTemplate(
    args: DeleteProvisioningTemplateCommandInput,
    cb: (err: any, data?: DeleteProvisioningTemplateCommandOutput) => void
  ): void;
  deleteProvisioningTemplate(
    args: DeleteProvisioningTemplateCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: DeleteProvisioningTemplateCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteProvisioningTemplateVersionCommand}
   */
  deleteProvisioningTemplateVersion(
    args: DeleteProvisioningTemplateVersionCommandInput,
    options?: IoTRequestOptions
  ): Promise<DeleteProvisioningTemplateVersionCommandOutput>;
  deleteProvisioningTemplateVersion(
    args: DeleteProvisioningTemplateVersionCommandInput,
    cb: (err: any, data?: DeleteProvisioningTemplateVersionCommandOutput) => void
  ): void;
  deleteProvisioningTemplateVersion(
    args: DeleteProvisioningTemplateVersionCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: DeleteProvisioningTemplateVersionCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteRegistrationCodeCommand}
   */
  deleteRegistrationCode(): Promise<DeleteRegistrationCodeCommandOutput>;
  deleteRegistrationCode(
    args: DeleteRegistrationCodeCommandInput,
    options?: IoTRequestOptions
  ): Promise<DeleteRegistrationCodeCommandOutput>;
  deleteRegistrationCode(
    args: DeleteRegistrationCodeCommandInput,
    cb: (err: any, data?: DeleteRegistrationCodeCommandOutput) => void
  ): void;
  deleteRegistrationCode(
    args: DeleteRegistrationCodeCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: DeleteRegistrationCodeCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteRoleAliasCommand}
   */
  deleteRoleAlias(
    args: DeleteRoleAliasCommandInput,
    options?: IoTRequestOptions
  ): Promise<DeleteRoleAliasCommandOutput>;
  deleteRoleAlias(
    args: DeleteRoleAliasCommandInput,
    cb: (err: any, data?: DeleteRoleAliasCommandOutput) => void
  ): void;
  deleteRoleAlias(
    args: DeleteRoleAliasCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: DeleteRoleAliasCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteScheduledAuditCommand}
   */
  deleteScheduledAudit(
    args: DeleteScheduledAuditCommandInput,
    options?: IoTRequestOptions
  ): Promise<DeleteScheduledAuditCommandOutput>;
  deleteScheduledAudit(
    args: DeleteScheduledAuditCommandInput,
    cb: (err: any, data?: DeleteScheduledAuditCommandOutput) => void
  ): void;
  deleteScheduledAudit(
    args: DeleteScheduledAuditCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: DeleteScheduledAuditCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteSecurityProfileCommand}
   */
  deleteSecurityProfile(
    args: DeleteSecurityProfileCommandInput,
    options?: IoTRequestOptions
  ): Promise<DeleteSecurityProfileCommandOutput>;
  deleteSecurityProfile(
    args: DeleteSecurityProfileCommandInput,
    cb: (err: any, data?: DeleteSecurityProfileCommandOutput) => void
  ): void;
  deleteSecurityProfile(
    args: DeleteSecurityProfileCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: DeleteSecurityProfileCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteStreamCommand}
   */
  deleteStream(
    args: DeleteStreamCommandInput,
    options?: IoTRequestOptions
  ): Promise<DeleteStreamCommandOutput>;
  deleteStream(
    args: DeleteStreamCommandInput,
    cb: (err: any, data?: DeleteStreamCommandOutput) => void
  ): void;
  deleteStream(
    args: DeleteStreamCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: DeleteStreamCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteThingCommand}
   */
  deleteThing(
    args: DeleteThingCommandInput,
    options?: IoTRequestOptions
  ): Promise<DeleteThingCommandOutput>;
  deleteThing(
    args: DeleteThingCommandInput,
    cb: (err: any, data?: DeleteThingCommandOutput) => void
  ): void;
  deleteThing(
    args: DeleteThingCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: DeleteThingCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteThingGroupCommand}
   */
  deleteThingGroup(
    args: DeleteThingGroupCommandInput,
    options?: IoTRequestOptions
  ): Promise<DeleteThingGroupCommandOutput>;
  deleteThingGroup(
    args: DeleteThingGroupCommandInput,
    cb: (err: any, data?: DeleteThingGroupCommandOutput) => void
  ): void;
  deleteThingGroup(
    args: DeleteThingGroupCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: DeleteThingGroupCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteThingTypeCommand}
   */
  deleteThingType(
    args: DeleteThingTypeCommandInput,
    options?: IoTRequestOptions
  ): Promise<DeleteThingTypeCommandOutput>;
  deleteThingType(
    args: DeleteThingTypeCommandInput,
    cb: (err: any, data?: DeleteThingTypeCommandOutput) => void
  ): void;
  deleteThingType(
    args: DeleteThingTypeCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: DeleteThingTypeCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteTopicRuleCommand}
   */
  deleteTopicRule(
    args: DeleteTopicRuleCommandInput,
    options?: IoTRequestOptions
  ): Promise<DeleteTopicRuleCommandOutput>;
  deleteTopicRule(
    args: DeleteTopicRuleCommandInput,
    cb: (err: any, data?: DeleteTopicRuleCommandOutput) => void
  ): void;
  deleteTopicRule(
    args: DeleteTopicRuleCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: DeleteTopicRuleCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteTopicRuleDestinationCommand}
   */
  deleteTopicRuleDestination(
    args: DeleteTopicRuleDestinationCommandInput,
    options?: IoTRequestOptions
  ): Promise<DeleteTopicRuleDestinationCommandOutput>;
  deleteTopicRuleDestination(
    args: DeleteTopicRuleDestinationCommandInput,
    cb: (err: any, data?: DeleteTopicRuleDestinationCommandOutput) => void
  ): void;
  deleteTopicRuleDestination(
    args: DeleteTopicRuleDestinationCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: DeleteTopicRuleDestinationCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteV2LoggingLevelCommand}
   */
  deleteV2LoggingLevel(
    args: DeleteV2LoggingLevelCommandInput,
    options?: IoTRequestOptions
  ): Promise<DeleteV2LoggingLevelCommandOutput>;
  deleteV2LoggingLevel(
    args: DeleteV2LoggingLevelCommandInput,
    cb: (err: any, data?: DeleteV2LoggingLevelCommandOutput) => void
  ): void;
  deleteV2LoggingLevel(
    args: DeleteV2LoggingLevelCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: DeleteV2LoggingLevelCommandOutput) => void
  ): void;

  /**
   * @see {@link DeprecateThingTypeCommand}
   */
  deprecateThingType(
    args: DeprecateThingTypeCommandInput,
    options?: IoTRequestOptions
  ): Promise<DeprecateThingTypeCommandOutput>;
  deprecateThingType(
    args: DeprecateThingTypeCommandInput,
    cb: (err: any, data?: DeprecateThingTypeCommandOutput) => void
  ): void;
  deprecateThingType(
    args: DeprecateThingTypeCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: DeprecateThingTypeCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeAccountAuditConfigurationCommand}
   */
  describeAccountAuditConfiguration(): Promise<DescribeAccountAuditConfigurationCommandOutput>;
  describeAccountAuditConfiguration(
    args: DescribeAccountAuditConfigurationCommandInput,
    options?: IoTRequestOptions
  ): Promise<DescribeAccountAuditConfigurationCommandOutput>;
  describeAccountAuditConfiguration(
    args: DescribeAccountAuditConfigurationCommandInput,
    cb: (err: any, data?: DescribeAccountAuditConfigurationCommandOutput) => void
  ): void;
  describeAccountAuditConfiguration(
    args: DescribeAccountAuditConfigurationCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: DescribeAccountAuditConfigurationCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeAuditFindingCommand}
   */
  describeAuditFinding(
    args: DescribeAuditFindingCommandInput,
    options?: IoTRequestOptions
  ): Promise<DescribeAuditFindingCommandOutput>;
  describeAuditFinding(
    args: DescribeAuditFindingCommandInput,
    cb: (err: any, data?: DescribeAuditFindingCommandOutput) => void
  ): void;
  describeAuditFinding(
    args: DescribeAuditFindingCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: DescribeAuditFindingCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeAuditMitigationActionsTaskCommand}
   */
  describeAuditMitigationActionsTask(
    args: DescribeAuditMitigationActionsTaskCommandInput,
    options?: IoTRequestOptions
  ): Promise<DescribeAuditMitigationActionsTaskCommandOutput>;
  describeAuditMitigationActionsTask(
    args: DescribeAuditMitigationActionsTaskCommandInput,
    cb: (err: any, data?: DescribeAuditMitigationActionsTaskCommandOutput) => void
  ): void;
  describeAuditMitigationActionsTask(
    args: DescribeAuditMitigationActionsTaskCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: DescribeAuditMitigationActionsTaskCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeAuditSuppressionCommand}
   */
  describeAuditSuppression(
    args: DescribeAuditSuppressionCommandInput,
    options?: IoTRequestOptions
  ): Promise<DescribeAuditSuppressionCommandOutput>;
  describeAuditSuppression(
    args: DescribeAuditSuppressionCommandInput,
    cb: (err: any, data?: DescribeAuditSuppressionCommandOutput) => void
  ): void;
  describeAuditSuppression(
    args: DescribeAuditSuppressionCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: DescribeAuditSuppressionCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeAuditTaskCommand}
   */
  describeAuditTask(
    args: DescribeAuditTaskCommandInput,
    options?: IoTRequestOptions
  ): Promise<DescribeAuditTaskCommandOutput>;
  describeAuditTask(
    args: DescribeAuditTaskCommandInput,
    cb: (err: any, data?: DescribeAuditTaskCommandOutput) => void
  ): void;
  describeAuditTask(
    args: DescribeAuditTaskCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: DescribeAuditTaskCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeAuthorizerCommand}
   */
  describeAuthorizer(
    args: DescribeAuthorizerCommandInput,
    options?: IoTRequestOptions
  ): Promise<DescribeAuthorizerCommandOutput>;
  describeAuthorizer(
    args: DescribeAuthorizerCommandInput,
    cb: (err: any, data?: DescribeAuthorizerCommandOutput) => void
  ): void;
  describeAuthorizer(
    args: DescribeAuthorizerCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: DescribeAuthorizerCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeBillingGroupCommand}
   */
  describeBillingGroup(
    args: DescribeBillingGroupCommandInput,
    options?: IoTRequestOptions
  ): Promise<DescribeBillingGroupCommandOutput>;
  describeBillingGroup(
    args: DescribeBillingGroupCommandInput,
    cb: (err: any, data?: DescribeBillingGroupCommandOutput) => void
  ): void;
  describeBillingGroup(
    args: DescribeBillingGroupCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: DescribeBillingGroupCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeCACertificateCommand}
   */
  describeCACertificate(
    args: DescribeCACertificateCommandInput,
    options?: IoTRequestOptions
  ): Promise<DescribeCACertificateCommandOutput>;
  describeCACertificate(
    args: DescribeCACertificateCommandInput,
    cb: (err: any, data?: DescribeCACertificateCommandOutput) => void
  ): void;
  describeCACertificate(
    args: DescribeCACertificateCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: DescribeCACertificateCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeCertificateCommand}
   */
  describeCertificate(
    args: DescribeCertificateCommandInput,
    options?: IoTRequestOptions
  ): Promise<DescribeCertificateCommandOutput>;
  describeCertificate(
    args: DescribeCertificateCommandInput,
    cb: (err: any, data?: DescribeCertificateCommandOutput) => void
  ): void;
  describeCertificate(
    args: DescribeCertificateCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: DescribeCertificateCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeCertificateProviderCommand}
   */
  describeCertificateProvider(
    args: DescribeCertificateProviderCommandInput,
    options?: IoTRequestOptions
  ): Promise<DescribeCertificateProviderCommandOutput>;
  describeCertificateProvider(
    args: DescribeCertificateProviderCommandInput,
    cb: (err: any, data?: DescribeCertificateProviderCommandOutput) => void
  ): void;
  describeCertificateProvider(
    args: DescribeCertificateProviderCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: DescribeCertificateProviderCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeCustomMetricCommand}
   */
  describeCustomMetric(
    args: DescribeCustomMetricCommandInput,
    options?: IoTRequestOptions
  ): Promise<DescribeCustomMetricCommandOutput>;
  describeCustomMetric(
    args: DescribeCustomMetricCommandInput,
    cb: (err: any, data?: DescribeCustomMetricCommandOutput) => void
  ): void;
  describeCustomMetric(
    args: DescribeCustomMetricCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: DescribeCustomMetricCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeDefaultAuthorizerCommand}
   */
  describeDefaultAuthorizer(): Promise<DescribeDefaultAuthorizerCommandOutput>;
  describeDefaultAuthorizer(
    args: DescribeDefaultAuthorizerCommandInput,
    options?: IoTRequestOptions
  ): Promise<DescribeDefaultAuthorizerCommandOutput>;
  describeDefaultAuthorizer(
    args: DescribeDefaultAuthorizerCommandInput,
    cb: (err: any, data?: DescribeDefaultAuthorizerCommandOutput) => void
  ): void;
  describeDefaultAuthorizer(
    args: DescribeDefaultAuthorizerCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: DescribeDefaultAuthorizerCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeDetectMitigationActionsTaskCommand}
   */
  describeDetectMitigationActionsTask(
    args: DescribeDetectMitigationActionsTaskCommandInput,
    options?: IoTRequestOptions
  ): Promise<DescribeDetectMitigationActionsTaskCommandOutput>;
  describeDetectMitigationActionsTask(
    args: DescribeDetectMitigationActionsTaskCommandInput,
    cb: (err: any, data?: DescribeDetectMitigationActionsTaskCommandOutput) => void
  ): void;
  describeDetectMitigationActionsTask(
    args: DescribeDetectMitigationActionsTaskCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: DescribeDetectMitigationActionsTaskCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeDimensionCommand}
   */
  describeDimension(
    args: DescribeDimensionCommandInput,
    options?: IoTRequestOptions
  ): Promise<DescribeDimensionCommandOutput>;
  describeDimension(
    args: DescribeDimensionCommandInput,
    cb: (err: any, data?: DescribeDimensionCommandOutput) => void
  ): void;
  describeDimension(
    args: DescribeDimensionCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: DescribeDimensionCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeDomainConfigurationCommand}
   */
  describeDomainConfiguration(
    args: DescribeDomainConfigurationCommandInput,
    options?: IoTRequestOptions
  ): Promise<DescribeDomainConfigurationCommandOutput>;
  describeDomainConfiguration(
    args: DescribeDomainConfigurationCommandInput,
    cb: (err: any, data?: DescribeDomainConfigurationCommandOutput) => void
  ): void;
  describeDomainConfiguration(
    args: DescribeDomainConfigurationCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: DescribeDomainConfigurationCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeEncryptionConfigurationCommand}
   */
  describeEncryptionConfiguration(): Promise<DescribeEncryptionConfigurationCommandOutput>;
  describeEncryptionConfiguration(
    args: DescribeEncryptionConfigurationCommandInput,
    options?: IoTRequestOptions
  ): Promise<DescribeEncryptionConfigurationCommandOutput>;
  describeEncryptionConfiguration(
    args: DescribeEncryptionConfigurationCommandInput,
    cb: (err: any, data?: DescribeEncryptionConfigurationCommandOutput) => void
  ): void;
  describeEncryptionConfiguration(
    args: DescribeEncryptionConfigurationCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: DescribeEncryptionConfigurationCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeEndpointCommand}
   */
  describeEndpoint(): Promise<DescribeEndpointCommandOutput>;
  describeEndpoint(
    args: DescribeEndpointCommandInput,
    options?: IoTRequestOptions
  ): Promise<DescribeEndpointCommandOutput>;
  describeEndpoint(
    args: DescribeEndpointCommandInput,
    cb: (err: any, data?: DescribeEndpointCommandOutput) => void
  ): void;
  describeEndpoint(
    args: DescribeEndpointCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: DescribeEndpointCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeEventConfigurationsCommand}
   */
  describeEventConfigurations(): Promise<DescribeEventConfigurationsCommandOutput>;
  describeEventConfigurations(
    args: DescribeEventConfigurationsCommandInput,
    options?: IoTRequestOptions
  ): Promise<DescribeEventConfigurationsCommandOutput>;
  describeEventConfigurations(
    args: DescribeEventConfigurationsCommandInput,
    cb: (err: any, data?: DescribeEventConfigurationsCommandOutput) => void
  ): void;
  describeEventConfigurations(
    args: DescribeEventConfigurationsCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: DescribeEventConfigurationsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeFleetMetricCommand}
   */
  describeFleetMetric(
    args: DescribeFleetMetricCommandInput,
    options?: IoTRequestOptions
  ): Promise<DescribeFleetMetricCommandOutput>;
  describeFleetMetric(
    args: DescribeFleetMetricCommandInput,
    cb: (err: any, data?: DescribeFleetMetricCommandOutput) => void
  ): void;
  describeFleetMetric(
    args: DescribeFleetMetricCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: DescribeFleetMetricCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeIndexCommand}
   */
  describeIndex(
    args: DescribeIndexCommandInput,
    options?: IoTRequestOptions
  ): Promise<DescribeIndexCommandOutput>;
  describeIndex(
    args: DescribeIndexCommandInput,
    cb: (err: any, data?: DescribeIndexCommandOutput) => void
  ): void;
  describeIndex(
    args: DescribeIndexCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: DescribeIndexCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeJobCommand}
   */
  describeJob(
    args: DescribeJobCommandInput,
    options?: IoTRequestOptions
  ): Promise<DescribeJobCommandOutput>;
  describeJob(
    args: DescribeJobCommandInput,
    cb: (err: any, data?: DescribeJobCommandOutput) => void
  ): void;
  describeJob(
    args: DescribeJobCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: DescribeJobCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeJobExecutionCommand}
   */
  describeJobExecution(
    args: DescribeJobExecutionCommandInput,
    options?: IoTRequestOptions
  ): Promise<DescribeJobExecutionCommandOutput>;
  describeJobExecution(
    args: DescribeJobExecutionCommandInput,
    cb: (err: any, data?: DescribeJobExecutionCommandOutput) => void
  ): void;
  describeJobExecution(
    args: DescribeJobExecutionCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: DescribeJobExecutionCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeJobTemplateCommand}
   */
  describeJobTemplate(
    args: DescribeJobTemplateCommandInput,
    options?: IoTRequestOptions
  ): Promise<DescribeJobTemplateCommandOutput>;
  describeJobTemplate(
    args: DescribeJobTemplateCommandInput,
    cb: (err: any, data?: DescribeJobTemplateCommandOutput) => void
  ): void;
  describeJobTemplate(
    args: DescribeJobTemplateCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: DescribeJobTemplateCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeManagedJobTemplateCommand}
   */
  describeManagedJobTemplate(
    args: DescribeManagedJobTemplateCommandInput,
    options?: IoTRequestOptions
  ): Promise<DescribeManagedJobTemplateCommandOutput>;
  describeManagedJobTemplate(
    args: DescribeManagedJobTemplateCommandInput,
    cb: (err: any, data?: DescribeManagedJobTemplateCommandOutput) => void
  ): void;
  describeManagedJobTemplate(
    args: DescribeManagedJobTemplateCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: DescribeManagedJobTemplateCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeMitigationActionCommand}
   */
  describeMitigationAction(
    args: DescribeMitigationActionCommandInput,
    options?: IoTRequestOptions
  ): Promise<DescribeMitigationActionCommandOutput>;
  describeMitigationAction(
    args: DescribeMitigationActionCommandInput,
    cb: (err: any, data?: DescribeMitigationActionCommandOutput) => void
  ): void;
  describeMitigationAction(
    args: DescribeMitigationActionCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: DescribeMitigationActionCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeProvisioningTemplateCommand}
   */
  describeProvisioningTemplate(
    args: DescribeProvisioningTemplateCommandInput,
    options?: IoTRequestOptions
  ): Promise<DescribeProvisioningTemplateCommandOutput>;
  describeProvisioningTemplate(
    args: DescribeProvisioningTemplateCommandInput,
    cb: (err: any, data?: DescribeProvisioningTemplateCommandOutput) => void
  ): void;
  describeProvisioningTemplate(
    args: DescribeProvisioningTemplateCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: DescribeProvisioningTemplateCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeProvisioningTemplateVersionCommand}
   */
  describeProvisioningTemplateVersion(
    args: DescribeProvisioningTemplateVersionCommandInput,
    options?: IoTRequestOptions
  ): Promise<DescribeProvisioningTemplateVersionCommandOutput>;
  describeProvisioningTemplateVersion(
    args: DescribeProvisioningTemplateVersionCommandInput,
    cb: (err: any, data?: DescribeProvisioningTemplateVersionCommandOutput) => void
  ): void;
  describeProvisioningTemplateVersion(
    args: DescribeProvisioningTemplateVersionCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: DescribeProvisioningTemplateVersionCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeRoleAliasCommand}
   */
  describeRoleAlias(
    args: DescribeRoleAliasCommandInput,
    options?: IoTRequestOptions
  ): Promise<DescribeRoleAliasCommandOutput>;
  describeRoleAlias(
    args: DescribeRoleAliasCommandInput,
    cb: (err: any, data?: DescribeRoleAliasCommandOutput) => void
  ): void;
  describeRoleAlias(
    args: DescribeRoleAliasCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: DescribeRoleAliasCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeScheduledAuditCommand}
   */
  describeScheduledAudit(
    args: DescribeScheduledAuditCommandInput,
    options?: IoTRequestOptions
  ): Promise<DescribeScheduledAuditCommandOutput>;
  describeScheduledAudit(
    args: DescribeScheduledAuditCommandInput,
    cb: (err: any, data?: DescribeScheduledAuditCommandOutput) => void
  ): void;
  describeScheduledAudit(
    args: DescribeScheduledAuditCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: DescribeScheduledAuditCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeSecurityProfileCommand}
   */
  describeSecurityProfile(
    args: DescribeSecurityProfileCommandInput,
    options?: IoTRequestOptions
  ): Promise<DescribeSecurityProfileCommandOutput>;
  describeSecurityProfile(
    args: DescribeSecurityProfileCommandInput,
    cb: (err: any, data?: DescribeSecurityProfileCommandOutput) => void
  ): void;
  describeSecurityProfile(
    args: DescribeSecurityProfileCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: DescribeSecurityProfileCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeStreamCommand}
   */
  describeStream(
    args: DescribeStreamCommandInput,
    options?: IoTRequestOptions
  ): Promise<DescribeStreamCommandOutput>;
  describeStream(
    args: DescribeStreamCommandInput,
    cb: (err: any, data?: DescribeStreamCommandOutput) => void
  ): void;
  describeStream(
    args: DescribeStreamCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: DescribeStreamCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeThingCommand}
   */
  describeThing(
    args: DescribeThingCommandInput,
    options?: IoTRequestOptions
  ): Promise<DescribeThingCommandOutput>;
  describeThing(
    args: DescribeThingCommandInput,
    cb: (err: any, data?: DescribeThingCommandOutput) => void
  ): void;
  describeThing(
    args: DescribeThingCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: DescribeThingCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeThingGroupCommand}
   */
  describeThingGroup(
    args: DescribeThingGroupCommandInput,
    options?: IoTRequestOptions
  ): Promise<DescribeThingGroupCommandOutput>;
  describeThingGroup(
    args: DescribeThingGroupCommandInput,
    cb: (err: any, data?: DescribeThingGroupCommandOutput) => void
  ): void;
  describeThingGroup(
    args: DescribeThingGroupCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: DescribeThingGroupCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeThingRegistrationTaskCommand}
   */
  describeThingRegistrationTask(
    args: DescribeThingRegistrationTaskCommandInput,
    options?: IoTRequestOptions
  ): Promise<DescribeThingRegistrationTaskCommandOutput>;
  describeThingRegistrationTask(
    args: DescribeThingRegistrationTaskCommandInput,
    cb: (err: any, data?: DescribeThingRegistrationTaskCommandOutput) => void
  ): void;
  describeThingRegistrationTask(
    args: DescribeThingRegistrationTaskCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: DescribeThingRegistrationTaskCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeThingTypeCommand}
   */
  describeThingType(
    args: DescribeThingTypeCommandInput,
    options?: IoTRequestOptions
  ): Promise<DescribeThingTypeCommandOutput>;
  describeThingType(
    args: DescribeThingTypeCommandInput,
    cb: (err: any, data?: DescribeThingTypeCommandOutput) => void
  ): void;
  describeThingType(
    args: DescribeThingTypeCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: DescribeThingTypeCommandOutput) => void
  ): void;

  /**
   * @see {@link DetachPolicyCommand}
   */
  detachPolicy(
    args: DetachPolicyCommandInput,
    options?: IoTRequestOptions
  ): Promise<DetachPolicyCommandOutput>;
  detachPolicy(
    args: DetachPolicyCommandInput,
    cb: (err: any, data?: DetachPolicyCommandOutput) => void
  ): void;
  detachPolicy(
    args: DetachPolicyCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: DetachPolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link DetachPrincipalPolicyCommand}
   */
  detachPrincipalPolicy(
    args: DetachPrincipalPolicyCommandInput,
    options?: IoTRequestOptions
  ): Promise<DetachPrincipalPolicyCommandOutput>;
  detachPrincipalPolicy(
    args: DetachPrincipalPolicyCommandInput,
    cb: (err: any, data?: DetachPrincipalPolicyCommandOutput) => void
  ): void;
  detachPrincipalPolicy(
    args: DetachPrincipalPolicyCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: DetachPrincipalPolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link DetachSecurityProfileCommand}
   */
  detachSecurityProfile(
    args: DetachSecurityProfileCommandInput,
    options?: IoTRequestOptions
  ): Promise<DetachSecurityProfileCommandOutput>;
  detachSecurityProfile(
    args: DetachSecurityProfileCommandInput,
    cb: (err: any, data?: DetachSecurityProfileCommandOutput) => void
  ): void;
  detachSecurityProfile(
    args: DetachSecurityProfileCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: DetachSecurityProfileCommandOutput) => void
  ): void;

  /**
   * @see {@link DetachThingPrincipalCommand}
   */
  detachThingPrincipal(
    args: DetachThingPrincipalCommandInput,
    options?: IoTRequestOptions
  ): Promise<DetachThingPrincipalCommandOutput>;
  detachThingPrincipal(
    args: DetachThingPrincipalCommandInput,
    cb: (err: any, data?: DetachThingPrincipalCommandOutput) => void
  ): void;
  detachThingPrincipal(
    args: DetachThingPrincipalCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: DetachThingPrincipalCommandOutput) => void
  ): void;

  /**
   * @see {@link DisableTopicRuleCommand}
   */
  disableTopicRule(
    args: DisableTopicRuleCommandInput,
    options?: IoTRequestOptions
  ): Promise<DisableTopicRuleCommandOutput>;
  disableTopicRule(
    args: DisableTopicRuleCommandInput,
    cb: (err: any, data?: DisableTopicRuleCommandOutput) => void
  ): void;
  disableTopicRule(
    args: DisableTopicRuleCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: DisableTopicRuleCommandOutput) => void
  ): void;

  /**
   * @see {@link DisassociateSbomFromPackageVersionCommand}
   */
  disassociateSbomFromPackageVersion(
    args: DisassociateSbomFromPackageVersionCommandInput,
    options?: IoTRequestOptions
  ): Promise<DisassociateSbomFromPackageVersionCommandOutput>;
  disassociateSbomFromPackageVersion(
    args: DisassociateSbomFromPackageVersionCommandInput,
    cb: (err: any, data?: DisassociateSbomFromPackageVersionCommandOutput) => void
  ): void;
  disassociateSbomFromPackageVersion(
    args: DisassociateSbomFromPackageVersionCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: DisassociateSbomFromPackageVersionCommandOutput) => void
  ): void;

  /**
   * @see {@link EnableTopicRuleCommand}
   */
  enableTopicRule(
    args: EnableTopicRuleCommandInput,
    options?: IoTRequestOptions
  ): Promise<EnableTopicRuleCommandOutput>;
  enableTopicRule(
    args: EnableTopicRuleCommandInput,
    cb: (err: any, data?: EnableTopicRuleCommandOutput) => void
  ): void;
  enableTopicRule(
    args: EnableTopicRuleCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: EnableTopicRuleCommandOutput) => void
  ): void;

  /**
   * @see {@link GetBehaviorModelTrainingSummariesCommand}
   */
  getBehaviorModelTrainingSummaries(): Promise<GetBehaviorModelTrainingSummariesCommandOutput>;
  getBehaviorModelTrainingSummaries(
    args: GetBehaviorModelTrainingSummariesCommandInput,
    options?: IoTRequestOptions
  ): Promise<GetBehaviorModelTrainingSummariesCommandOutput>;
  getBehaviorModelTrainingSummaries(
    args: GetBehaviorModelTrainingSummariesCommandInput,
    cb: (err: any, data?: GetBehaviorModelTrainingSummariesCommandOutput) => void
  ): void;
  getBehaviorModelTrainingSummaries(
    args: GetBehaviorModelTrainingSummariesCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: GetBehaviorModelTrainingSummariesCommandOutput) => void
  ): void;

  /**
   * @see {@link GetBucketsAggregationCommand}
   */
  getBucketsAggregation(
    args: GetBucketsAggregationCommandInput,
    options?: IoTRequestOptions
  ): Promise<GetBucketsAggregationCommandOutput>;
  getBucketsAggregation(
    args: GetBucketsAggregationCommandInput,
    cb: (err: any, data?: GetBucketsAggregationCommandOutput) => void
  ): void;
  getBucketsAggregation(
    args: GetBucketsAggregationCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: GetBucketsAggregationCommandOutput) => void
  ): void;

  /**
   * @see {@link GetCardinalityCommand}
   */
  getCardinality(
    args: GetCardinalityCommandInput,
    options?: IoTRequestOptions
  ): Promise<GetCardinalityCommandOutput>;
  getCardinality(
    args: GetCardinalityCommandInput,
    cb: (err: any, data?: GetCardinalityCommandOutput) => void
  ): void;
  getCardinality(
    args: GetCardinalityCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: GetCardinalityCommandOutput) => void
  ): void;

  /**
   * @see {@link GetCommandCommand}
   */
  getCommand(
    args: GetCommandCommandInput,
    options?: IoTRequestOptions
  ): Promise<GetCommandCommandOutput>;
  getCommand(
    args: GetCommandCommandInput,
    cb: (err: any, data?: GetCommandCommandOutput) => void
  ): void;
  getCommand(
    args: GetCommandCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: GetCommandCommandOutput) => void
  ): void;

  /**
   * @see {@link GetCommandExecutionCommand}
   */
  getCommandExecution(
    args: GetCommandExecutionCommandInput,
    options?: IoTRequestOptions
  ): Promise<GetCommandExecutionCommandOutput>;
  getCommandExecution(
    args: GetCommandExecutionCommandInput,
    cb: (err: any, data?: GetCommandExecutionCommandOutput) => void
  ): void;
  getCommandExecution(
    args: GetCommandExecutionCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: GetCommandExecutionCommandOutput) => void
  ): void;

  /**
   * @see {@link GetEffectivePoliciesCommand}
   */
  getEffectivePolicies(): Promise<GetEffectivePoliciesCommandOutput>;
  getEffectivePolicies(
    args: GetEffectivePoliciesCommandInput,
    options?: IoTRequestOptions
  ): Promise<GetEffectivePoliciesCommandOutput>;
  getEffectivePolicies(
    args: GetEffectivePoliciesCommandInput,
    cb: (err: any, data?: GetEffectivePoliciesCommandOutput) => void
  ): void;
  getEffectivePolicies(
    args: GetEffectivePoliciesCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: GetEffectivePoliciesCommandOutput) => void
  ): void;

  /**
   * @see {@link GetIndexingConfigurationCommand}
   */
  getIndexingConfiguration(): Promise<GetIndexingConfigurationCommandOutput>;
  getIndexingConfiguration(
    args: GetIndexingConfigurationCommandInput,
    options?: IoTRequestOptions
  ): Promise<GetIndexingConfigurationCommandOutput>;
  getIndexingConfiguration(
    args: GetIndexingConfigurationCommandInput,
    cb: (err: any, data?: GetIndexingConfigurationCommandOutput) => void
  ): void;
  getIndexingConfiguration(
    args: GetIndexingConfigurationCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: GetIndexingConfigurationCommandOutput) => void
  ): void;

  /**
   * @see {@link GetJobDocumentCommand}
   */
  getJobDocument(
    args: GetJobDocumentCommandInput,
    options?: IoTRequestOptions
  ): Promise<GetJobDocumentCommandOutput>;
  getJobDocument(
    args: GetJobDocumentCommandInput,
    cb: (err: any, data?: GetJobDocumentCommandOutput) => void
  ): void;
  getJobDocument(
    args: GetJobDocumentCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: GetJobDocumentCommandOutput) => void
  ): void;

  /**
   * @see {@link GetLoggingOptionsCommand}
   */
  getLoggingOptions(): Promise<GetLoggingOptionsCommandOutput>;
  getLoggingOptions(
    args: GetLoggingOptionsCommandInput,
    options?: IoTRequestOptions
  ): Promise<GetLoggingOptionsCommandOutput>;
  getLoggingOptions(
    args: GetLoggingOptionsCommandInput,
    cb: (err: any, data?: GetLoggingOptionsCommandOutput) => void
  ): void;
  getLoggingOptions(
    args: GetLoggingOptionsCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: GetLoggingOptionsCommandOutput) => void
  ): void;

  /**
   * @see {@link GetOTAUpdateCommand}
   */
  getOTAUpdate(
    args: GetOTAUpdateCommandInput,
    options?: IoTRequestOptions
  ): Promise<GetOTAUpdateCommandOutput>;
  getOTAUpdate(
    args: GetOTAUpdateCommandInput,
    cb: (err: any, data?: GetOTAUpdateCommandOutput) => void
  ): void;
  getOTAUpdate(
    args: GetOTAUpdateCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: GetOTAUpdateCommandOutput) => void
  ): void;

  /**
   * @see {@link GetPackageCommand}
   */
  getPackage(
    args: GetPackageCommandInput,
    options?: IoTRequestOptions
  ): Promise<GetPackageCommandOutput>;
  getPackage(
    args: GetPackageCommandInput,
    cb: (err: any, data?: GetPackageCommandOutput) => void
  ): void;
  getPackage(
    args: GetPackageCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: GetPackageCommandOutput) => void
  ): void;

  /**
   * @see {@link GetPackageConfigurationCommand}
   */
  getPackageConfiguration(): Promise<GetPackageConfigurationCommandOutput>;
  getPackageConfiguration(
    args: GetPackageConfigurationCommandInput,
    options?: IoTRequestOptions
  ): Promise<GetPackageConfigurationCommandOutput>;
  getPackageConfiguration(
    args: GetPackageConfigurationCommandInput,
    cb: (err: any, data?: GetPackageConfigurationCommandOutput) => void
  ): void;
  getPackageConfiguration(
    args: GetPackageConfigurationCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: GetPackageConfigurationCommandOutput) => void
  ): void;

  /**
   * @see {@link GetPackageVersionCommand}
   */
  getPackageVersion(
    args: GetPackageVersionCommandInput,
    options?: IoTRequestOptions
  ): Promise<GetPackageVersionCommandOutput>;
  getPackageVersion(
    args: GetPackageVersionCommandInput,
    cb: (err: any, data?: GetPackageVersionCommandOutput) => void
  ): void;
  getPackageVersion(
    args: GetPackageVersionCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: GetPackageVersionCommandOutput) => void
  ): void;

  /**
   * @see {@link GetPercentilesCommand}
   */
  getPercentiles(
    args: GetPercentilesCommandInput,
    options?: IoTRequestOptions
  ): Promise<GetPercentilesCommandOutput>;
  getPercentiles(
    args: GetPercentilesCommandInput,
    cb: (err: any, data?: GetPercentilesCommandOutput) => void
  ): void;
  getPercentiles(
    args: GetPercentilesCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: GetPercentilesCommandOutput) => void
  ): void;

  /**
   * @see {@link GetPolicyCommand}
   */
  getPolicy(
    args: GetPolicyCommandInput,
    options?: IoTRequestOptions
  ): Promise<GetPolicyCommandOutput>;
  getPolicy(
    args: GetPolicyCommandInput,
    cb: (err: any, data?: GetPolicyCommandOutput) => void
  ): void;
  getPolicy(
    args: GetPolicyCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: GetPolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link GetPolicyVersionCommand}
   */
  getPolicyVersion(
    args: GetPolicyVersionCommandInput,
    options?: IoTRequestOptions
  ): Promise<GetPolicyVersionCommandOutput>;
  getPolicyVersion(
    args: GetPolicyVersionCommandInput,
    cb: (err: any, data?: GetPolicyVersionCommandOutput) => void
  ): void;
  getPolicyVersion(
    args: GetPolicyVersionCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: GetPolicyVersionCommandOutput) => void
  ): void;

  /**
   * @see {@link GetRegistrationCodeCommand}
   */
  getRegistrationCode(): Promise<GetRegistrationCodeCommandOutput>;
  getRegistrationCode(
    args: GetRegistrationCodeCommandInput,
    options?: IoTRequestOptions
  ): Promise<GetRegistrationCodeCommandOutput>;
  getRegistrationCode(
    args: GetRegistrationCodeCommandInput,
    cb: (err: any, data?: GetRegistrationCodeCommandOutput) => void
  ): void;
  getRegistrationCode(
    args: GetRegistrationCodeCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: GetRegistrationCodeCommandOutput) => void
  ): void;

  /**
   * @see {@link GetStatisticsCommand}
   */
  getStatistics(
    args: GetStatisticsCommandInput,
    options?: IoTRequestOptions
  ): Promise<GetStatisticsCommandOutput>;
  getStatistics(
    args: GetStatisticsCommandInput,
    cb: (err: any, data?: GetStatisticsCommandOutput) => void
  ): void;
  getStatistics(
    args: GetStatisticsCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: GetStatisticsCommandOutput) => void
  ): void;

  /**
   * @see {@link GetThingConnectivityDataCommand}
   */
  getThingConnectivityData(
    args: GetThingConnectivityDataCommandInput,
    options?: IoTRequestOptions
  ): Promise<GetThingConnectivityDataCommandOutput>;
  getThingConnectivityData(
    args: GetThingConnectivityDataCommandInput,
    cb: (err: any, data?: GetThingConnectivityDataCommandOutput) => void
  ): void;
  getThingConnectivityData(
    args: GetThingConnectivityDataCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: GetThingConnectivityDataCommandOutput) => void
  ): void;

  /**
   * @see {@link GetTopicRuleCommand}
   */
  getTopicRule(
    args: GetTopicRuleCommandInput,
    options?: IoTRequestOptions
  ): Promise<GetTopicRuleCommandOutput>;
  getTopicRule(
    args: GetTopicRuleCommandInput,
    cb: (err: any, data?: GetTopicRuleCommandOutput) => void
  ): void;
  getTopicRule(
    args: GetTopicRuleCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: GetTopicRuleCommandOutput) => void
  ): void;

  /**
   * @see {@link GetTopicRuleDestinationCommand}
   */
  getTopicRuleDestination(
    args: GetTopicRuleDestinationCommandInput,
    options?: IoTRequestOptions
  ): Promise<GetTopicRuleDestinationCommandOutput>;
  getTopicRuleDestination(
    args: GetTopicRuleDestinationCommandInput,
    cb: (err: any, data?: GetTopicRuleDestinationCommandOutput) => void
  ): void;
  getTopicRuleDestination(
    args: GetTopicRuleDestinationCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: GetTopicRuleDestinationCommandOutput) => void
  ): void;

  /**
   * @see {@link GetV2LoggingOptionsCommand}
   */
  getV2LoggingOptions(): Promise<GetV2LoggingOptionsCommandOutput>;
  getV2LoggingOptions(
    args: GetV2LoggingOptionsCommandInput,
    options?: IoTRequestOptions
  ): Promise<GetV2LoggingOptionsCommandOutput>;
  getV2LoggingOptions(
    args: GetV2LoggingOptionsCommandInput,
    cb: (err: any, data?: GetV2LoggingOptionsCommandOutput) => void
  ): void;
  getV2LoggingOptions(
    args: GetV2LoggingOptionsCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: GetV2LoggingOptionsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListActiveViolationsCommand}
   */
  listActiveViolations(): Promise<ListActiveViolationsCommandOutput>;
  listActiveViolations(
    args: ListActiveViolationsCommandInput,
    options?: IoTRequestOptions
  ): Promise<ListActiveViolationsCommandOutput>;
  listActiveViolations(
    args: ListActiveViolationsCommandInput,
    cb: (err: any, data?: ListActiveViolationsCommandOutput) => void
  ): void;
  listActiveViolations(
    args: ListActiveViolationsCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: ListActiveViolationsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListAttachedPoliciesCommand}
   */
  listAttachedPolicies(
    args: ListAttachedPoliciesCommandInput,
    options?: IoTRequestOptions
  ): Promise<ListAttachedPoliciesCommandOutput>;
  listAttachedPolicies(
    args: ListAttachedPoliciesCommandInput,
    cb: (err: any, data?: ListAttachedPoliciesCommandOutput) => void
  ): void;
  listAttachedPolicies(
    args: ListAttachedPoliciesCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: ListAttachedPoliciesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListAuditFindingsCommand}
   */
  listAuditFindings(): Promise<ListAuditFindingsCommandOutput>;
  listAuditFindings(
    args: ListAuditFindingsCommandInput,
    options?: IoTRequestOptions
  ): Promise<ListAuditFindingsCommandOutput>;
  listAuditFindings(
    args: ListAuditFindingsCommandInput,
    cb: (err: any, data?: ListAuditFindingsCommandOutput) => void
  ): void;
  listAuditFindings(
    args: ListAuditFindingsCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: ListAuditFindingsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListAuditMitigationActionsExecutionsCommand}
   */
  listAuditMitigationActionsExecutions(
    args: ListAuditMitigationActionsExecutionsCommandInput,
    options?: IoTRequestOptions
  ): Promise<ListAuditMitigationActionsExecutionsCommandOutput>;
  listAuditMitigationActionsExecutions(
    args: ListAuditMitigationActionsExecutionsCommandInput,
    cb: (err: any, data?: ListAuditMitigationActionsExecutionsCommandOutput) => void
  ): void;
  listAuditMitigationActionsExecutions(
    args: ListAuditMitigationActionsExecutionsCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: ListAuditMitigationActionsExecutionsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListAuditMitigationActionsTasksCommand}
   */
  listAuditMitigationActionsTasks(
    args: ListAuditMitigationActionsTasksCommandInput,
    options?: IoTRequestOptions
  ): Promise<ListAuditMitigationActionsTasksCommandOutput>;
  listAuditMitigationActionsTasks(
    args: ListAuditMitigationActionsTasksCommandInput,
    cb: (err: any, data?: ListAuditMitigationActionsTasksCommandOutput) => void
  ): void;
  listAuditMitigationActionsTasks(
    args: ListAuditMitigationActionsTasksCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: ListAuditMitigationActionsTasksCommandOutput) => void
  ): void;

  /**
   * @see {@link ListAuditSuppressionsCommand}
   */
  listAuditSuppressions(): Promise<ListAuditSuppressionsCommandOutput>;
  listAuditSuppressions(
    args: ListAuditSuppressionsCommandInput,
    options?: IoTRequestOptions
  ): Promise<ListAuditSuppressionsCommandOutput>;
  listAuditSuppressions(
    args: ListAuditSuppressionsCommandInput,
    cb: (err: any, data?: ListAuditSuppressionsCommandOutput) => void
  ): void;
  listAuditSuppressions(
    args: ListAuditSuppressionsCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: ListAuditSuppressionsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListAuditTasksCommand}
   */
  listAuditTasks(
    args: ListAuditTasksCommandInput,
    options?: IoTRequestOptions
  ): Promise<ListAuditTasksCommandOutput>;
  listAuditTasks(
    args: ListAuditTasksCommandInput,
    cb: (err: any, data?: ListAuditTasksCommandOutput) => void
  ): void;
  listAuditTasks(
    args: ListAuditTasksCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: ListAuditTasksCommandOutput) => void
  ): void;

  /**
   * @see {@link ListAuthorizersCommand}
   */
  listAuthorizers(): Promise<ListAuthorizersCommandOutput>;
  listAuthorizers(
    args: ListAuthorizersCommandInput,
    options?: IoTRequestOptions
  ): Promise<ListAuthorizersCommandOutput>;
  listAuthorizers(
    args: ListAuthorizersCommandInput,
    cb: (err: any, data?: ListAuthorizersCommandOutput) => void
  ): void;
  listAuthorizers(
    args: ListAuthorizersCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: ListAuthorizersCommandOutput) => void
  ): void;

  /**
   * @see {@link ListBillingGroupsCommand}
   */
  listBillingGroups(): Promise<ListBillingGroupsCommandOutput>;
  listBillingGroups(
    args: ListBillingGroupsCommandInput,
    options?: IoTRequestOptions
  ): Promise<ListBillingGroupsCommandOutput>;
  listBillingGroups(
    args: ListBillingGroupsCommandInput,
    cb: (err: any, data?: ListBillingGroupsCommandOutput) => void
  ): void;
  listBillingGroups(
    args: ListBillingGroupsCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: ListBillingGroupsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListCACertificatesCommand}
   */
  listCACertificates(): Promise<ListCACertificatesCommandOutput>;
  listCACertificates(
    args: ListCACertificatesCommandInput,
    options?: IoTRequestOptions
  ): Promise<ListCACertificatesCommandOutput>;
  listCACertificates(
    args: ListCACertificatesCommandInput,
    cb: (err: any, data?: ListCACertificatesCommandOutput) => void
  ): void;
  listCACertificates(
    args: ListCACertificatesCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: ListCACertificatesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListCertificateProvidersCommand}
   */
  listCertificateProviders(): Promise<ListCertificateProvidersCommandOutput>;
  listCertificateProviders(
    args: ListCertificateProvidersCommandInput,
    options?: IoTRequestOptions
  ): Promise<ListCertificateProvidersCommandOutput>;
  listCertificateProviders(
    args: ListCertificateProvidersCommandInput,
    cb: (err: any, data?: ListCertificateProvidersCommandOutput) => void
  ): void;
  listCertificateProviders(
    args: ListCertificateProvidersCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: ListCertificateProvidersCommandOutput) => void
  ): void;

  /**
   * @see {@link ListCertificatesCommand}
   */
  listCertificates(): Promise<ListCertificatesCommandOutput>;
  listCertificates(
    args: ListCertificatesCommandInput,
    options?: IoTRequestOptions
  ): Promise<ListCertificatesCommandOutput>;
  listCertificates(
    args: ListCertificatesCommandInput,
    cb: (err: any, data?: ListCertificatesCommandOutput) => void
  ): void;
  listCertificates(
    args: ListCertificatesCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: ListCertificatesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListCertificatesByCACommand}
   */
  listCertificatesByCA(
    args: ListCertificatesByCACommandInput,
    options?: IoTRequestOptions
  ): Promise<ListCertificatesByCACommandOutput>;
  listCertificatesByCA(
    args: ListCertificatesByCACommandInput,
    cb: (err: any, data?: ListCertificatesByCACommandOutput) => void
  ): void;
  listCertificatesByCA(
    args: ListCertificatesByCACommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: ListCertificatesByCACommandOutput) => void
  ): void;

  /**
   * @see {@link ListCommandExecutionsCommand}
   */
  listCommandExecutions(): Promise<ListCommandExecutionsCommandOutput>;
  listCommandExecutions(
    args: ListCommandExecutionsCommandInput,
    options?: IoTRequestOptions
  ): Promise<ListCommandExecutionsCommandOutput>;
  listCommandExecutions(
    args: ListCommandExecutionsCommandInput,
    cb: (err: any, data?: ListCommandExecutionsCommandOutput) => void
  ): void;
  listCommandExecutions(
    args: ListCommandExecutionsCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: ListCommandExecutionsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListCommandsCommand}
   */
  listCommands(): Promise<ListCommandsCommandOutput>;
  listCommands(
    args: ListCommandsCommandInput,
    options?: IoTRequestOptions
  ): Promise<ListCommandsCommandOutput>;
  listCommands(
    args: ListCommandsCommandInput,
    cb: (err: any, data?: ListCommandsCommandOutput) => void
  ): void;
  listCommands(
    args: ListCommandsCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: ListCommandsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListCustomMetricsCommand}
   */
  listCustomMetrics(): Promise<ListCustomMetricsCommandOutput>;
  listCustomMetrics(
    args: ListCustomMetricsCommandInput,
    options?: IoTRequestOptions
  ): Promise<ListCustomMetricsCommandOutput>;
  listCustomMetrics(
    args: ListCustomMetricsCommandInput,
    cb: (err: any, data?: ListCustomMetricsCommandOutput) => void
  ): void;
  listCustomMetrics(
    args: ListCustomMetricsCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: ListCustomMetricsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListDetectMitigationActionsExecutionsCommand}
   */
  listDetectMitigationActionsExecutions(): Promise<ListDetectMitigationActionsExecutionsCommandOutput>;
  listDetectMitigationActionsExecutions(
    args: ListDetectMitigationActionsExecutionsCommandInput,
    options?: IoTRequestOptions
  ): Promise<ListDetectMitigationActionsExecutionsCommandOutput>;
  listDetectMitigationActionsExecutions(
    args: ListDetectMitigationActionsExecutionsCommandInput,
    cb: (err: any, data?: ListDetectMitigationActionsExecutionsCommandOutput) => void
  ): void;
  listDetectMitigationActionsExecutions(
    args: ListDetectMitigationActionsExecutionsCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: ListDetectMitigationActionsExecutionsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListDetectMitigationActionsTasksCommand}
   */
  listDetectMitigationActionsTasks(
    args: ListDetectMitigationActionsTasksCommandInput,
    options?: IoTRequestOptions
  ): Promise<ListDetectMitigationActionsTasksCommandOutput>;
  listDetectMitigationActionsTasks(
    args: ListDetectMitigationActionsTasksCommandInput,
    cb: (err: any, data?: ListDetectMitigationActionsTasksCommandOutput) => void
  ): void;
  listDetectMitigationActionsTasks(
    args: ListDetectMitigationActionsTasksCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: ListDetectMitigationActionsTasksCommandOutput) => void
  ): void;

  /**
   * @see {@link ListDimensionsCommand}
   */
  listDimensions(): Promise<ListDimensionsCommandOutput>;
  listDimensions(
    args: ListDimensionsCommandInput,
    options?: IoTRequestOptions
  ): Promise<ListDimensionsCommandOutput>;
  listDimensions(
    args: ListDimensionsCommandInput,
    cb: (err: any, data?: ListDimensionsCommandOutput) => void
  ): void;
  listDimensions(
    args: ListDimensionsCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: ListDimensionsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListDomainConfigurationsCommand}
   */
  listDomainConfigurations(): Promise<ListDomainConfigurationsCommandOutput>;
  listDomainConfigurations(
    args: ListDomainConfigurationsCommandInput,
    options?: IoTRequestOptions
  ): Promise<ListDomainConfigurationsCommandOutput>;
  listDomainConfigurations(
    args: ListDomainConfigurationsCommandInput,
    cb: (err: any, data?: ListDomainConfigurationsCommandOutput) => void
  ): void;
  listDomainConfigurations(
    args: ListDomainConfigurationsCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: ListDomainConfigurationsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListFleetMetricsCommand}
   */
  listFleetMetrics(): Promise<ListFleetMetricsCommandOutput>;
  listFleetMetrics(
    args: ListFleetMetricsCommandInput,
    options?: IoTRequestOptions
  ): Promise<ListFleetMetricsCommandOutput>;
  listFleetMetrics(
    args: ListFleetMetricsCommandInput,
    cb: (err: any, data?: ListFleetMetricsCommandOutput) => void
  ): void;
  listFleetMetrics(
    args: ListFleetMetricsCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: ListFleetMetricsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListIndicesCommand}
   */
  listIndices(): Promise<ListIndicesCommandOutput>;
  listIndices(
    args: ListIndicesCommandInput,
    options?: IoTRequestOptions
  ): Promise<ListIndicesCommandOutput>;
  listIndices(
    args: ListIndicesCommandInput,
    cb: (err: any, data?: ListIndicesCommandOutput) => void
  ): void;
  listIndices(
    args: ListIndicesCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: ListIndicesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListJobExecutionsForJobCommand}
   */
  listJobExecutionsForJob(
    args: ListJobExecutionsForJobCommandInput,
    options?: IoTRequestOptions
  ): Promise<ListJobExecutionsForJobCommandOutput>;
  listJobExecutionsForJob(
    args: ListJobExecutionsForJobCommandInput,
    cb: (err: any, data?: ListJobExecutionsForJobCommandOutput) => void
  ): void;
  listJobExecutionsForJob(
    args: ListJobExecutionsForJobCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: ListJobExecutionsForJobCommandOutput) => void
  ): void;

  /**
   * @see {@link ListJobExecutionsForThingCommand}
   */
  listJobExecutionsForThing(
    args: ListJobExecutionsForThingCommandInput,
    options?: IoTRequestOptions
  ): Promise<ListJobExecutionsForThingCommandOutput>;
  listJobExecutionsForThing(
    args: ListJobExecutionsForThingCommandInput,
    cb: (err: any, data?: ListJobExecutionsForThingCommandOutput) => void
  ): void;
  listJobExecutionsForThing(
    args: ListJobExecutionsForThingCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: ListJobExecutionsForThingCommandOutput) => void
  ): void;

  /**
   * @see {@link ListJobsCommand}
   */
  listJobs(): Promise<ListJobsCommandOutput>;
  listJobs(
    args: ListJobsCommandInput,
    options?: IoTRequestOptions
  ): Promise<ListJobsCommandOutput>;
  listJobs(
    args: ListJobsCommandInput,
    cb: (err: any, data?: ListJobsCommandOutput) => void
  ): void;
  listJobs(
    args: ListJobsCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: ListJobsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListJobTemplatesCommand}
   */
  listJobTemplates(): Promise<ListJobTemplatesCommandOutput>;
  listJobTemplates(
    args: ListJobTemplatesCommandInput,
    options?: IoTRequestOptions
  ): Promise<ListJobTemplatesCommandOutput>;
  listJobTemplates(
    args: ListJobTemplatesCommandInput,
    cb: (err: any, data?: ListJobTemplatesCommandOutput) => void
  ): void;
  listJobTemplates(
    args: ListJobTemplatesCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: ListJobTemplatesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListManagedJobTemplatesCommand}
   */
  listManagedJobTemplates(): Promise<ListManagedJobTemplatesCommandOutput>;
  listManagedJobTemplates(
    args: ListManagedJobTemplatesCommandInput,
    options?: IoTRequestOptions
  ): Promise<ListManagedJobTemplatesCommandOutput>;
  listManagedJobTemplates(
    args: ListManagedJobTemplatesCommandInput,
    cb: (err: any, data?: ListManagedJobTemplatesCommandOutput) => void
  ): void;
  listManagedJobTemplates(
    args: ListManagedJobTemplatesCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: ListManagedJobTemplatesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListMetricValuesCommand}
   */
  listMetricValues(
    args: ListMetricValuesCommandInput,
    options?: IoTRequestOptions
  ): Promise<ListMetricValuesCommandOutput>;
  listMetricValues(
    args: ListMetricValuesCommandInput,
    cb: (err: any, data?: ListMetricValuesCommandOutput) => void
  ): void;
  listMetricValues(
    args: ListMetricValuesCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: ListMetricValuesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListMitigationActionsCommand}
   */
  listMitigationActions(): Promise<ListMitigationActionsCommandOutput>;
  listMitigationActions(
    args: ListMitigationActionsCommandInput,
    options?: IoTRequestOptions
  ): Promise<ListMitigationActionsCommandOutput>;
  listMitigationActions(
    args: ListMitigationActionsCommandInput,
    cb: (err: any, data?: ListMitigationActionsCommandOutput) => void
  ): void;
  listMitigationActions(
    args: ListMitigationActionsCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: ListMitigationActionsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListOTAUpdatesCommand}
   */
  listOTAUpdates(): Promise<ListOTAUpdatesCommandOutput>;
  listOTAUpdates(
    args: ListOTAUpdatesCommandInput,
    options?: IoTRequestOptions
  ): Promise<ListOTAUpdatesCommandOutput>;
  listOTAUpdates(
    args: ListOTAUpdatesCommandInput,
    cb: (err: any, data?: ListOTAUpdatesCommandOutput) => void
  ): void;
  listOTAUpdates(
    args: ListOTAUpdatesCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: ListOTAUpdatesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListOutgoingCertificatesCommand}
   */
  listOutgoingCertificates(): Promise<ListOutgoingCertificatesCommandOutput>;
  listOutgoingCertificates(
    args: ListOutgoingCertificatesCommandInput,
    options?: IoTRequestOptions
  ): Promise<ListOutgoingCertificatesCommandOutput>;
  listOutgoingCertificates(
    args: ListOutgoingCertificatesCommandInput,
    cb: (err: any, data?: ListOutgoingCertificatesCommandOutput) => void
  ): void;
  listOutgoingCertificates(
    args: ListOutgoingCertificatesCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: ListOutgoingCertificatesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListPackagesCommand}
   */
  listPackages(): Promise<ListPackagesCommandOutput>;
  listPackages(
    args: ListPackagesCommandInput,
    options?: IoTRequestOptions
  ): Promise<ListPackagesCommandOutput>;
  listPackages(
    args: ListPackagesCommandInput,
    cb: (err: any, data?: ListPackagesCommandOutput) => void
  ): void;
  listPackages(
    args: ListPackagesCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: ListPackagesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListPackageVersionsCommand}
   */
  listPackageVersions(
    args: ListPackageVersionsCommandInput,
    options?: IoTRequestOptions
  ): Promise<ListPackageVersionsCommandOutput>;
  listPackageVersions(
    args: ListPackageVersionsCommandInput,
    cb: (err: any, data?: ListPackageVersionsCommandOutput) => void
  ): void;
  listPackageVersions(
    args: ListPackageVersionsCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: ListPackageVersionsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListPoliciesCommand}
   */
  listPolicies(): Promise<ListPoliciesCommandOutput>;
  listPolicies(
    args: ListPoliciesCommandInput,
    options?: IoTRequestOptions
  ): Promise<ListPoliciesCommandOutput>;
  listPolicies(
    args: ListPoliciesCommandInput,
    cb: (err: any, data?: ListPoliciesCommandOutput) => void
  ): void;
  listPolicies(
    args: ListPoliciesCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: ListPoliciesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListPolicyPrincipalsCommand}
   */
  listPolicyPrincipals(
    args: ListPolicyPrincipalsCommandInput,
    options?: IoTRequestOptions
  ): Promise<ListPolicyPrincipalsCommandOutput>;
  listPolicyPrincipals(
    args: ListPolicyPrincipalsCommandInput,
    cb: (err: any, data?: ListPolicyPrincipalsCommandOutput) => void
  ): void;
  listPolicyPrincipals(
    args: ListPolicyPrincipalsCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: ListPolicyPrincipalsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListPolicyVersionsCommand}
   */
  listPolicyVersions(
    args: ListPolicyVersionsCommandInput,
    options?: IoTRequestOptions
  ): Promise<ListPolicyVersionsCommandOutput>;
  listPolicyVersions(
    args: ListPolicyVersionsCommandInput,
    cb: (err: any, data?: ListPolicyVersionsCommandOutput) => void
  ): void;
  listPolicyVersions(
    args: ListPolicyVersionsCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: ListPolicyVersionsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListPrincipalPoliciesCommand}
   */
  listPrincipalPolicies(
    args: ListPrincipalPoliciesCommandInput,
    options?: IoTRequestOptions
  ): Promise<ListPrincipalPoliciesCommandOutput>;
  listPrincipalPolicies(
    args: ListPrincipalPoliciesCommandInput,
    cb: (err: any, data?: ListPrincipalPoliciesCommandOutput) => void
  ): void;
  listPrincipalPolicies(
    args: ListPrincipalPoliciesCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: ListPrincipalPoliciesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListPrincipalThingsCommand}
   */
  listPrincipalThings(
    args: ListPrincipalThingsCommandInput,
    options?: IoTRequestOptions
  ): Promise<ListPrincipalThingsCommandOutput>;
  listPrincipalThings(
    args: ListPrincipalThingsCommandInput,
    cb: (err: any, data?: ListPrincipalThingsCommandOutput) => void
  ): void;
  listPrincipalThings(
    args: ListPrincipalThingsCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: ListPrincipalThingsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListPrincipalThingsV2Command}
   */
  listPrincipalThingsV2(
    args: ListPrincipalThingsV2CommandInput,
    options?: IoTRequestOptions
  ): Promise<ListPrincipalThingsV2CommandOutput>;
  listPrincipalThingsV2(
    args: ListPrincipalThingsV2CommandInput,
    cb: (err: any, data?: ListPrincipalThingsV2CommandOutput) => void
  ): void;
  listPrincipalThingsV2(
    args: ListPrincipalThingsV2CommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: ListPrincipalThingsV2CommandOutput) => void
  ): void;

  /**
   * @see {@link ListProvisioningTemplatesCommand}
   */
  listProvisioningTemplates(): Promise<ListProvisioningTemplatesCommandOutput>;
  listProvisioningTemplates(
    args: ListProvisioningTemplatesCommandInput,
    options?: IoTRequestOptions
  ): Promise<ListProvisioningTemplatesCommandOutput>;
  listProvisioningTemplates(
    args: ListProvisioningTemplatesCommandInput,
    cb: (err: any, data?: ListProvisioningTemplatesCommandOutput) => void
  ): void;
  listProvisioningTemplates(
    args: ListProvisioningTemplatesCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: ListProvisioningTemplatesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListProvisioningTemplateVersionsCommand}
   */
  listProvisioningTemplateVersions(
    args: ListProvisioningTemplateVersionsCommandInput,
    options?: IoTRequestOptions
  ): Promise<ListProvisioningTemplateVersionsCommandOutput>;
  listProvisioningTemplateVersions(
    args: ListProvisioningTemplateVersionsCommandInput,
    cb: (err: any, data?: ListProvisioningTemplateVersionsCommandOutput) => void
  ): void;
  listProvisioningTemplateVersions(
    args: ListProvisioningTemplateVersionsCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: ListProvisioningTemplateVersionsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListRelatedResourcesForAuditFindingCommand}
   */
  listRelatedResourcesForAuditFinding(
    args: ListRelatedResourcesForAuditFindingCommandInput,
    options?: IoTRequestOptions
  ): Promise<ListRelatedResourcesForAuditFindingCommandOutput>;
  listRelatedResourcesForAuditFinding(
    args: ListRelatedResourcesForAuditFindingCommandInput,
    cb: (err: any, data?: ListRelatedResourcesForAuditFindingCommandOutput) => void
  ): void;
  listRelatedResourcesForAuditFinding(
    args: ListRelatedResourcesForAuditFindingCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: ListRelatedResourcesForAuditFindingCommandOutput) => void
  ): void;

  /**
   * @see {@link ListRoleAliasesCommand}
   */
  listRoleAliases(): Promise<ListRoleAliasesCommandOutput>;
  listRoleAliases(
    args: ListRoleAliasesCommandInput,
    options?: IoTRequestOptions
  ): Promise<ListRoleAliasesCommandOutput>;
  listRoleAliases(
    args: ListRoleAliasesCommandInput,
    cb: (err: any, data?: ListRoleAliasesCommandOutput) => void
  ): void;
  listRoleAliases(
    args: ListRoleAliasesCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: ListRoleAliasesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListSbomValidationResultsCommand}
   */
  listSbomValidationResults(
    args: ListSbomValidationResultsCommandInput,
    options?: IoTRequestOptions
  ): Promise<ListSbomValidationResultsCommandOutput>;
  listSbomValidationResults(
    args: ListSbomValidationResultsCommandInput,
    cb: (err: any, data?: ListSbomValidationResultsCommandOutput) => void
  ): void;
  listSbomValidationResults(
    args: ListSbomValidationResultsCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: ListSbomValidationResultsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListScheduledAuditsCommand}
   */
  listScheduledAudits(): Promise<ListScheduledAuditsCommandOutput>;
  listScheduledAudits(
    args: ListScheduledAuditsCommandInput,
    options?: IoTRequestOptions
  ): Promise<ListScheduledAuditsCommandOutput>;
  listScheduledAudits(
    args: ListScheduledAuditsCommandInput,
    cb: (err: any, data?: ListScheduledAuditsCommandOutput) => void
  ): void;
  listScheduledAudits(
    args: ListScheduledAuditsCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: ListScheduledAuditsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListSecurityProfilesCommand}
   */
  listSecurityProfiles(): Promise<ListSecurityProfilesCommandOutput>;
  listSecurityProfiles(
    args: ListSecurityProfilesCommandInput,
    options?: IoTRequestOptions
  ): Promise<ListSecurityProfilesCommandOutput>;
  listSecurityProfiles(
    args: ListSecurityProfilesCommandInput,
    cb: (err: any, data?: ListSecurityProfilesCommandOutput) => void
  ): void;
  listSecurityProfiles(
    args: ListSecurityProfilesCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: ListSecurityProfilesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListSecurityProfilesForTargetCommand}
   */
  listSecurityProfilesForTarget(
    args: ListSecurityProfilesForTargetCommandInput,
    options?: IoTRequestOptions
  ): Promise<ListSecurityProfilesForTargetCommandOutput>;
  listSecurityProfilesForTarget(
    args: ListSecurityProfilesForTargetCommandInput,
    cb: (err: any, data?: ListSecurityProfilesForTargetCommandOutput) => void
  ): void;
  listSecurityProfilesForTarget(
    args: ListSecurityProfilesForTargetCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: ListSecurityProfilesForTargetCommandOutput) => void
  ): void;

  /**
   * @see {@link ListStreamsCommand}
   */
  listStreams(): Promise<ListStreamsCommandOutput>;
  listStreams(
    args: ListStreamsCommandInput,
    options?: IoTRequestOptions
  ): Promise<ListStreamsCommandOutput>;
  listStreams(
    args: ListStreamsCommandInput,
    cb: (err: any, data?: ListStreamsCommandOutput) => void
  ): void;
  listStreams(
    args: ListStreamsCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: ListStreamsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListTagsForResourceCommand}
   */
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    options?: IoTRequestOptions
  ): Promise<ListTagsForResourceCommandOutput>;
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    cb: (err: any, data?: ListTagsForResourceCommandOutput) => void
  ): void;
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: ListTagsForResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link ListTargetsForPolicyCommand}
   */
  listTargetsForPolicy(
    args: ListTargetsForPolicyCommandInput,
    options?: IoTRequestOptions
  ): Promise<ListTargetsForPolicyCommandOutput>;
  listTargetsForPolicy(
    args: ListTargetsForPolicyCommandInput,
    cb: (err: any, data?: ListTargetsForPolicyCommandOutput) => void
  ): void;
  listTargetsForPolicy(
    args: ListTargetsForPolicyCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: ListTargetsForPolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link ListTargetsForSecurityProfileCommand}
   */
  listTargetsForSecurityProfile(
    args: ListTargetsForSecurityProfileCommandInput,
    options?: IoTRequestOptions
  ): Promise<ListTargetsForSecurityProfileCommandOutput>;
  listTargetsForSecurityProfile(
    args: ListTargetsForSecurityProfileCommandInput,
    cb: (err: any, data?: ListTargetsForSecurityProfileCommandOutput) => void
  ): void;
  listTargetsForSecurityProfile(
    args: ListTargetsForSecurityProfileCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: ListTargetsForSecurityProfileCommandOutput) => void
  ): void;

  /**
   * @see {@link ListThingGroupsCommand}
   */
  listThingGroups(): Promise<ListThingGroupsCommandOutput>;
  listThingGroups(
    args: ListThingGroupsCommandInput,
    options?: IoTRequestOptions
  ): Promise<ListThingGroupsCommandOutput>;
  listThingGroups(
    args: ListThingGroupsCommandInput,
    cb: (err: any, data?: ListThingGroupsCommandOutput) => void
  ): void;
  listThingGroups(
    args: ListThingGroupsCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: ListThingGroupsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListThingGroupsForThingCommand}
   */
  listThingGroupsForThing(
    args: ListThingGroupsForThingCommandInput,
    options?: IoTRequestOptions
  ): Promise<ListThingGroupsForThingCommandOutput>;
  listThingGroupsForThing(
    args: ListThingGroupsForThingCommandInput,
    cb: (err: any, data?: ListThingGroupsForThingCommandOutput) => void
  ): void;
  listThingGroupsForThing(
    args: ListThingGroupsForThingCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: ListThingGroupsForThingCommandOutput) => void
  ): void;

  /**
   * @see {@link ListThingPrincipalsCommand}
   */
  listThingPrincipals(
    args: ListThingPrincipalsCommandInput,
    options?: IoTRequestOptions
  ): Promise<ListThingPrincipalsCommandOutput>;
  listThingPrincipals(
    args: ListThingPrincipalsCommandInput,
    cb: (err: any, data?: ListThingPrincipalsCommandOutput) => void
  ): void;
  listThingPrincipals(
    args: ListThingPrincipalsCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: ListThingPrincipalsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListThingPrincipalsV2Command}
   */
  listThingPrincipalsV2(
    args: ListThingPrincipalsV2CommandInput,
    options?: IoTRequestOptions
  ): Promise<ListThingPrincipalsV2CommandOutput>;
  listThingPrincipalsV2(
    args: ListThingPrincipalsV2CommandInput,
    cb: (err: any, data?: ListThingPrincipalsV2CommandOutput) => void
  ): void;
  listThingPrincipalsV2(
    args: ListThingPrincipalsV2CommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: ListThingPrincipalsV2CommandOutput) => void
  ): void;

  /**
   * @see {@link ListThingRegistrationTaskReportsCommand}
   */
  listThingRegistrationTaskReports(
    args: ListThingRegistrationTaskReportsCommandInput,
    options?: IoTRequestOptions
  ): Promise<ListThingRegistrationTaskReportsCommandOutput>;
  listThingRegistrationTaskReports(
    args: ListThingRegistrationTaskReportsCommandInput,
    cb: (err: any, data?: ListThingRegistrationTaskReportsCommandOutput) => void
  ): void;
  listThingRegistrationTaskReports(
    args: ListThingRegistrationTaskReportsCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: ListThingRegistrationTaskReportsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListThingRegistrationTasksCommand}
   */
  listThingRegistrationTasks(): Promise<ListThingRegistrationTasksCommandOutput>;
  listThingRegistrationTasks(
    args: ListThingRegistrationTasksCommandInput,
    options?: IoTRequestOptions
  ): Promise<ListThingRegistrationTasksCommandOutput>;
  listThingRegistrationTasks(
    args: ListThingRegistrationTasksCommandInput,
    cb: (err: any, data?: ListThingRegistrationTasksCommandOutput) => void
  ): void;
  listThingRegistrationTasks(
    args: ListThingRegistrationTasksCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: ListThingRegistrationTasksCommandOutput) => void
  ): void;

  /**
   * @see {@link ListThingsCommand}
   */
  listThings(): Promise<ListThingsCommandOutput>;
  listThings(
    args: ListThingsCommandInput,
    options?: IoTRequestOptions
  ): Promise<ListThingsCommandOutput>;
  listThings(
    args: ListThingsCommandInput,
    cb: (err: any, data?: ListThingsCommandOutput) => void
  ): void;
  listThings(
    args: ListThingsCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: ListThingsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListThingsInBillingGroupCommand}
   */
  listThingsInBillingGroup(
    args: ListThingsInBillingGroupCommandInput,
    options?: IoTRequestOptions
  ): Promise<ListThingsInBillingGroupCommandOutput>;
  listThingsInBillingGroup(
    args: ListThingsInBillingGroupCommandInput,
    cb: (err: any, data?: ListThingsInBillingGroupCommandOutput) => void
  ): void;
  listThingsInBillingGroup(
    args: ListThingsInBillingGroupCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: ListThingsInBillingGroupCommandOutput) => void
  ): void;

  /**
   * @see {@link ListThingsInThingGroupCommand}
   */
  listThingsInThingGroup(
    args: ListThingsInThingGroupCommandInput,
    options?: IoTRequestOptions
  ): Promise<ListThingsInThingGroupCommandOutput>;
  listThingsInThingGroup(
    args: ListThingsInThingGroupCommandInput,
    cb: (err: any, data?: ListThingsInThingGroupCommandOutput) => void
  ): void;
  listThingsInThingGroup(
    args: ListThingsInThingGroupCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: ListThingsInThingGroupCommandOutput) => void
  ): void;

  /**
   * @see {@link ListThingTypesCommand}
   */
  listThingTypes(): Promise<ListThingTypesCommandOutput>;
  listThingTypes(
    args: ListThingTypesCommandInput,
    options?: IoTRequestOptions
  ): Promise<ListThingTypesCommandOutput>;
  listThingTypes(
    args: ListThingTypesCommandInput,
    cb: (err: any, data?: ListThingTypesCommandOutput) => void
  ): void;
  listThingTypes(
    args: ListThingTypesCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: ListThingTypesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListTopicRuleDestinationsCommand}
   */
  listTopicRuleDestinations(): Promise<ListTopicRuleDestinationsCommandOutput>;
  listTopicRuleDestinations(
    args: ListTopicRuleDestinationsCommandInput,
    options?: IoTRequestOptions
  ): Promise<ListTopicRuleDestinationsCommandOutput>;
  listTopicRuleDestinations(
    args: ListTopicRuleDestinationsCommandInput,
    cb: (err: any, data?: ListTopicRuleDestinationsCommandOutput) => void
  ): void;
  listTopicRuleDestinations(
    args: ListTopicRuleDestinationsCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: ListTopicRuleDestinationsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListTopicRulesCommand}
   */
  listTopicRules(): Promise<ListTopicRulesCommandOutput>;
  listTopicRules(
    args: ListTopicRulesCommandInput,
    options?: IoTRequestOptions
  ): Promise<ListTopicRulesCommandOutput>;
  listTopicRules(
    args: ListTopicRulesCommandInput,
    cb: (err: any, data?: ListTopicRulesCommandOutput) => void
  ): void;
  listTopicRules(
    args: ListTopicRulesCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: ListTopicRulesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListV2LoggingLevelsCommand}
   */
  listV2LoggingLevels(): Promise<ListV2LoggingLevelsCommandOutput>;
  listV2LoggingLevels(
    args: ListV2LoggingLevelsCommandInput,
    options?: IoTRequestOptions
  ): Promise<ListV2LoggingLevelsCommandOutput>;
  listV2LoggingLevels(
    args: ListV2LoggingLevelsCommandInput,
    cb: (err: any, data?: ListV2LoggingLevelsCommandOutput) => void
  ): void;
  listV2LoggingLevels(
    args: ListV2LoggingLevelsCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: ListV2LoggingLevelsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListViolationEventsCommand}
   */
  listViolationEvents(
    args: ListViolationEventsCommandInput,
    options?: IoTRequestOptions
  ): Promise<ListViolationEventsCommandOutput>;
  listViolationEvents(
    args: ListViolationEventsCommandInput,
    cb: (err: any, data?: ListViolationEventsCommandOutput) => void
  ): void;
  listViolationEvents(
    args: ListViolationEventsCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: ListViolationEventsCommandOutput) => void
  ): void;

  /**
   * @see {@link PutVerificationStateOnViolationCommand}
   */
  putVerificationStateOnViolation(
    args: PutVerificationStateOnViolationCommandInput,
    options?: IoTRequestOptions
  ): Promise<PutVerificationStateOnViolationCommandOutput>;
  putVerificationStateOnViolation(
    args: PutVerificationStateOnViolationCommandInput,
    cb: (err: any, data?: PutVerificationStateOnViolationCommandOutput) => void
  ): void;
  putVerificationStateOnViolation(
    args: PutVerificationStateOnViolationCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: PutVerificationStateOnViolationCommandOutput) => void
  ): void;

  /**
   * @see {@link RegisterCACertificateCommand}
   */
  registerCACertificate(
    args: RegisterCACertificateCommandInput,
    options?: IoTRequestOptions
  ): Promise<RegisterCACertificateCommandOutput>;
  registerCACertificate(
    args: RegisterCACertificateCommandInput,
    cb: (err: any, data?: RegisterCACertificateCommandOutput) => void
  ): void;
  registerCACertificate(
    args: RegisterCACertificateCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: RegisterCACertificateCommandOutput) => void
  ): void;

  /**
   * @see {@link RegisterCertificateCommand}
   */
  registerCertificate(
    args: RegisterCertificateCommandInput,
    options?: IoTRequestOptions
  ): Promise<RegisterCertificateCommandOutput>;
  registerCertificate(
    args: RegisterCertificateCommandInput,
    cb: (err: any, data?: RegisterCertificateCommandOutput) => void
  ): void;
  registerCertificate(
    args: RegisterCertificateCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: RegisterCertificateCommandOutput) => void
  ): void;

  /**
   * @see {@link RegisterCertificateWithoutCACommand}
   */
  registerCertificateWithoutCA(
    args: RegisterCertificateWithoutCACommandInput,
    options?: IoTRequestOptions
  ): Promise<RegisterCertificateWithoutCACommandOutput>;
  registerCertificateWithoutCA(
    args: RegisterCertificateWithoutCACommandInput,
    cb: (err: any, data?: RegisterCertificateWithoutCACommandOutput) => void
  ): void;
  registerCertificateWithoutCA(
    args: RegisterCertificateWithoutCACommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: RegisterCertificateWithoutCACommandOutput) => void
  ): void;

  /**
   * @see {@link RegisterThingCommand}
   */
  registerThing(
    args: RegisterThingCommandInput,
    options?: IoTRequestOptions
  ): Promise<RegisterThingCommandOutput>;
  registerThing(
    args: RegisterThingCommandInput,
    cb: (err: any, data?: RegisterThingCommandOutput) => void
  ): void;
  registerThing(
    args: RegisterThingCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: RegisterThingCommandOutput) => void
  ): void;

  /**
   * @see {@link RejectCertificateTransferCommand}
   */
  rejectCertificateTransfer(
    args: RejectCertificateTransferCommandInput,
    options?: IoTRequestOptions
  ): Promise<RejectCertificateTransferCommandOutput>;
  rejectCertificateTransfer(
    args: RejectCertificateTransferCommandInput,
    cb: (err: any, data?: RejectCertificateTransferCommandOutput) => void
  ): void;
  rejectCertificateTransfer(
    args: RejectCertificateTransferCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: RejectCertificateTransferCommandOutput) => void
  ): void;

  /**
   * @see {@link RemoveThingFromBillingGroupCommand}
   */
  removeThingFromBillingGroup(): Promise<RemoveThingFromBillingGroupCommandOutput>;
  removeThingFromBillingGroup(
    args: RemoveThingFromBillingGroupCommandInput,
    options?: IoTRequestOptions
  ): Promise<RemoveThingFromBillingGroupCommandOutput>;
  removeThingFromBillingGroup(
    args: RemoveThingFromBillingGroupCommandInput,
    cb: (err: any, data?: RemoveThingFromBillingGroupCommandOutput) => void
  ): void;
  removeThingFromBillingGroup(
    args: RemoveThingFromBillingGroupCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: RemoveThingFromBillingGroupCommandOutput) => void
  ): void;

  /**
   * @see {@link RemoveThingFromThingGroupCommand}
   */
  removeThingFromThingGroup(): Promise<RemoveThingFromThingGroupCommandOutput>;
  removeThingFromThingGroup(
    args: RemoveThingFromThingGroupCommandInput,
    options?: IoTRequestOptions
  ): Promise<RemoveThingFromThingGroupCommandOutput>;
  removeThingFromThingGroup(
    args: RemoveThingFromThingGroupCommandInput,
    cb: (err: any, data?: RemoveThingFromThingGroupCommandOutput) => void
  ): void;
  removeThingFromThingGroup(
    args: RemoveThingFromThingGroupCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: RemoveThingFromThingGroupCommandOutput) => void
  ): void;

  /**
   * @see {@link ReplaceTopicRuleCommand}
   */
  replaceTopicRule(
    args: ReplaceTopicRuleCommandInput,
    options?: IoTRequestOptions
  ): Promise<ReplaceTopicRuleCommandOutput>;
  replaceTopicRule(
    args: ReplaceTopicRuleCommandInput,
    cb: (err: any, data?: ReplaceTopicRuleCommandOutput) => void
  ): void;
  replaceTopicRule(
    args: ReplaceTopicRuleCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: ReplaceTopicRuleCommandOutput) => void
  ): void;

  /**
   * @see {@link SearchIndexCommand}
   */
  searchIndex(
    args: SearchIndexCommandInput,
    options?: IoTRequestOptions
  ): Promise<SearchIndexCommandOutput>;
  searchIndex(
    args: SearchIndexCommandInput,
    cb: (err: any, data?: SearchIndexCommandOutput) => void
  ): void;
  searchIndex(
    args: SearchIndexCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: SearchIndexCommandOutput) => void
  ): void;

  /**
   * @see {@link SetDefaultAuthorizerCommand}
   */
  setDefaultAuthorizer(
    args: SetDefaultAuthorizerCommandInput,
    options?: IoTRequestOptions
  ): Promise<SetDefaultAuthorizerCommandOutput>;
  setDefaultAuthorizer(
    args: SetDefaultAuthorizerCommandInput,
    cb: (err: any, data?: SetDefaultAuthorizerCommandOutput) => void
  ): void;
  setDefaultAuthorizer(
    args: SetDefaultAuthorizerCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: SetDefaultAuthorizerCommandOutput) => void
  ): void;

  /**
   * @see {@link SetDefaultPolicyVersionCommand}
   */
  setDefaultPolicyVersion(
    args: SetDefaultPolicyVersionCommandInput,
    options?: IoTRequestOptions
  ): Promise<SetDefaultPolicyVersionCommandOutput>;
  setDefaultPolicyVersion(
    args: SetDefaultPolicyVersionCommandInput,
    cb: (err: any, data?: SetDefaultPolicyVersionCommandOutput) => void
  ): void;
  setDefaultPolicyVersion(
    args: SetDefaultPolicyVersionCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: SetDefaultPolicyVersionCommandOutput) => void
  ): void;

  /**
   * @see {@link SetLoggingOptionsCommand}
   */
  setLoggingOptions(
    args: SetLoggingOptionsCommandInput,
    options?: IoTRequestOptions
  ): Promise<SetLoggingOptionsCommandOutput>;
  setLoggingOptions(
    args: SetLoggingOptionsCommandInput,
    cb: (err: any, data?: SetLoggingOptionsCommandOutput) => void
  ): void;
  setLoggingOptions(
    args: SetLoggingOptionsCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: SetLoggingOptionsCommandOutput) => void
  ): void;

  /**
   * @see {@link SetV2LoggingLevelCommand}
   */
  setV2LoggingLevel(
    args: SetV2LoggingLevelCommandInput,
    options?: IoTRequestOptions
  ): Promise<SetV2LoggingLevelCommandOutput>;
  setV2LoggingLevel(
    args: SetV2LoggingLevelCommandInput,
    cb: (err: any, data?: SetV2LoggingLevelCommandOutput) => void
  ): void;
  setV2LoggingLevel(
    args: SetV2LoggingLevelCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: SetV2LoggingLevelCommandOutput) => void
  ): void;

  /**
   * @see {@link SetV2LoggingOptionsCommand}
   */
  setV2LoggingOptions(): Promise<SetV2LoggingOptionsCommandOutput>;
  setV2LoggingOptions(
    args: SetV2LoggingOptionsCommandInput,
    options?: IoTRequestOptions
  ): Promise<SetV2LoggingOptionsCommandOutput>;
  setV2LoggingOptions(
    args: SetV2LoggingOptionsCommandInput,
    cb: (err: any, data?: SetV2LoggingOptionsCommandOutput) => void
  ): void;
  setV2LoggingOptions(
    args: SetV2LoggingOptionsCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: SetV2LoggingOptionsCommandOutput) => void
  ): void;

  /**
   * @see {@link StartAuditMitigationActionsTaskCommand}
   */
  startAuditMitigationActionsTask(
    args: StartAuditMitigationActionsTaskCommandInput,
    options?: IoTRequestOptions
  ): Promise<StartAuditMitigationActionsTaskCommandOutput>;
  startAuditMitigationActionsTask(
    args: StartAuditMitigationActionsTaskCommandInput,
    cb: (err: any, data?: StartAuditMitigationActionsTaskCommandOutput) => void
  ): void;
  startAuditMitigationActionsTask(
    args: StartAuditMitigationActionsTaskCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: StartAuditMitigationActionsTaskCommandOutput) => void
  ): void;

  /**
   * @see {@link StartDetectMitigationActionsTaskCommand}
   */
  startDetectMitigationActionsTask(
    args: StartDetectMitigationActionsTaskCommandInput,
    options?: IoTRequestOptions
  ): Promise<StartDetectMitigationActionsTaskCommandOutput>;
  startDetectMitigationActionsTask(
    args: StartDetectMitigationActionsTaskCommandInput,
    cb: (err: any, data?: StartDetectMitigationActionsTaskCommandOutput) => void
  ): void;
  startDetectMitigationActionsTask(
    args: StartDetectMitigationActionsTaskCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: StartDetectMitigationActionsTaskCommandOutput) => void
  ): void;

  /**
   * @see {@link StartOnDemandAuditTaskCommand}
   */
  startOnDemandAuditTask(
    args: StartOnDemandAuditTaskCommandInput,
    options?: IoTRequestOptions
  ): Promise<StartOnDemandAuditTaskCommandOutput>;
  startOnDemandAuditTask(
    args: StartOnDemandAuditTaskCommandInput,
    cb: (err: any, data?: StartOnDemandAuditTaskCommandOutput) => void
  ): void;
  startOnDemandAuditTask(
    args: StartOnDemandAuditTaskCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: StartOnDemandAuditTaskCommandOutput) => void
  ): void;

  /**
   * @see {@link StartThingRegistrationTaskCommand}
   */
  startThingRegistrationTask(
    args: StartThingRegistrationTaskCommandInput,
    options?: IoTRequestOptions
  ): Promise<StartThingRegistrationTaskCommandOutput>;
  startThingRegistrationTask(
    args: StartThingRegistrationTaskCommandInput,
    cb: (err: any, data?: StartThingRegistrationTaskCommandOutput) => void
  ): void;
  startThingRegistrationTask(
    args: StartThingRegistrationTaskCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: StartThingRegistrationTaskCommandOutput) => void
  ): void;

  /**
   * @see {@link StopThingRegistrationTaskCommand}
   */
  stopThingRegistrationTask(
    args: StopThingRegistrationTaskCommandInput,
    options?: IoTRequestOptions
  ): Promise<StopThingRegistrationTaskCommandOutput>;
  stopThingRegistrationTask(
    args: StopThingRegistrationTaskCommandInput,
    cb: (err: any, data?: StopThingRegistrationTaskCommandOutput) => void
  ): void;
  stopThingRegistrationTask(
    args: StopThingRegistrationTaskCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: StopThingRegistrationTaskCommandOutput) => void
  ): void;

  /**
   * @see {@link TagResourceCommand}
   */
  tagResource(
    args: TagResourceCommandInput,
    options?: IoTRequestOptions
  ): Promise<TagResourceCommandOutput>;
  tagResource(
    args: TagResourceCommandInput,
    cb: (err: any, data?: TagResourceCommandOutput) => void
  ): void;
  tagResource(
    args: TagResourceCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: TagResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link TestAuthorizationCommand}
   */
  testAuthorization(
    args: TestAuthorizationCommandInput,
    options?: IoTRequestOptions
  ): Promise<TestAuthorizationCommandOutput>;
  testAuthorization(
    args: TestAuthorizationCommandInput,
    cb: (err: any, data?: TestAuthorizationCommandOutput) => void
  ): void;
  testAuthorization(
    args: TestAuthorizationCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: TestAuthorizationCommandOutput) => void
  ): void;

  /**
   * @see {@link TestInvokeAuthorizerCommand}
   */
  testInvokeAuthorizer(
    args: TestInvokeAuthorizerCommandInput,
    options?: IoTRequestOptions
  ): Promise<TestInvokeAuthorizerCommandOutput>;
  testInvokeAuthorizer(
    args: TestInvokeAuthorizerCommandInput,
    cb: (err: any, data?: TestInvokeAuthorizerCommandOutput) => void
  ): void;
  testInvokeAuthorizer(
    args: TestInvokeAuthorizerCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: TestInvokeAuthorizerCommandOutput) => void
  ): void;

  /**
   * @see {@link TransferCertificateCommand}
   */
  transferCertificate(
    args: TransferCertificateCommandInput,
    options?: IoTRequestOptions
  ): Promise<TransferCertificateCommandOutput>;
  transferCertificate(
    args: TransferCertificateCommandInput,
    cb: (err: any, data?: TransferCertificateCommandOutput) => void
  ): void;
  transferCertificate(
    args: TransferCertificateCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: TransferCertificateCommandOutput) => void
  ): void;

  /**
   * @see {@link UntagResourceCommand}
   */
  untagResource(
    args: UntagResourceCommandInput,
    options?: IoTRequestOptions
  ): Promise<UntagResourceCommandOutput>;
  untagResource(
    args: UntagResourceCommandInput,
    cb: (err: any, data?: UntagResourceCommandOutput) => void
  ): void;
  untagResource(
    args: UntagResourceCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: UntagResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateAccountAuditConfigurationCommand}
   */
  updateAccountAuditConfiguration(): Promise<UpdateAccountAuditConfigurationCommandOutput>;
  updateAccountAuditConfiguration(
    args: UpdateAccountAuditConfigurationCommandInput,
    options?: IoTRequestOptions
  ): Promise<UpdateAccountAuditConfigurationCommandOutput>;
  updateAccountAuditConfiguration(
    args: UpdateAccountAuditConfigurationCommandInput,
    cb: (err: any, data?: UpdateAccountAuditConfigurationCommandOutput) => void
  ): void;
  updateAccountAuditConfiguration(
    args: UpdateAccountAuditConfigurationCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: UpdateAccountAuditConfigurationCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateAuditSuppressionCommand}
   */
  updateAuditSuppression(
    args: UpdateAuditSuppressionCommandInput,
    options?: IoTRequestOptions
  ): Promise<UpdateAuditSuppressionCommandOutput>;
  updateAuditSuppression(
    args: UpdateAuditSuppressionCommandInput,
    cb: (err: any, data?: UpdateAuditSuppressionCommandOutput) => void
  ): void;
  updateAuditSuppression(
    args: UpdateAuditSuppressionCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: UpdateAuditSuppressionCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateAuthorizerCommand}
   */
  updateAuthorizer(
    args: UpdateAuthorizerCommandInput,
    options?: IoTRequestOptions
  ): Promise<UpdateAuthorizerCommandOutput>;
  updateAuthorizer(
    args: UpdateAuthorizerCommandInput,
    cb: (err: any, data?: UpdateAuthorizerCommandOutput) => void
  ): void;
  updateAuthorizer(
    args: UpdateAuthorizerCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: UpdateAuthorizerCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateBillingGroupCommand}
   */
  updateBillingGroup(
    args: UpdateBillingGroupCommandInput,
    options?: IoTRequestOptions
  ): Promise<UpdateBillingGroupCommandOutput>;
  updateBillingGroup(
    args: UpdateBillingGroupCommandInput,
    cb: (err: any, data?: UpdateBillingGroupCommandOutput) => void
  ): void;
  updateBillingGroup(
    args: UpdateBillingGroupCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: UpdateBillingGroupCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateCACertificateCommand}
   */
  updateCACertificate(
    args: UpdateCACertificateCommandInput,
    options?: IoTRequestOptions
  ): Promise<UpdateCACertificateCommandOutput>;
  updateCACertificate(
    args: UpdateCACertificateCommandInput,
    cb: (err: any, data?: UpdateCACertificateCommandOutput) => void
  ): void;
  updateCACertificate(
    args: UpdateCACertificateCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: UpdateCACertificateCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateCertificateCommand}
   */
  updateCertificate(
    args: UpdateCertificateCommandInput,
    options?: IoTRequestOptions
  ): Promise<UpdateCertificateCommandOutput>;
  updateCertificate(
    args: UpdateCertificateCommandInput,
    cb: (err: any, data?: UpdateCertificateCommandOutput) => void
  ): void;
  updateCertificate(
    args: UpdateCertificateCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: UpdateCertificateCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateCertificateProviderCommand}
   */
  updateCertificateProvider(
    args: UpdateCertificateProviderCommandInput,
    options?: IoTRequestOptions
  ): Promise<UpdateCertificateProviderCommandOutput>;
  updateCertificateProvider(
    args: UpdateCertificateProviderCommandInput,
    cb: (err: any, data?: UpdateCertificateProviderCommandOutput) => void
  ): void;
  updateCertificateProvider(
    args: UpdateCertificateProviderCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: UpdateCertificateProviderCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateCommandCommand}
   */
  updateCommand(
    args: UpdateCommandCommandInput,
    options?: IoTRequestOptions
  ): Promise<UpdateCommandCommandOutput>;
  updateCommand(
    args: UpdateCommandCommandInput,
    cb: (err: any, data?: UpdateCommandCommandOutput) => void
  ): void;
  updateCommand(
    args: UpdateCommandCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: UpdateCommandCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateCustomMetricCommand}
   */
  updateCustomMetric(
    args: UpdateCustomMetricCommandInput,
    options?: IoTRequestOptions
  ): Promise<UpdateCustomMetricCommandOutput>;
  updateCustomMetric(
    args: UpdateCustomMetricCommandInput,
    cb: (err: any, data?: UpdateCustomMetricCommandOutput) => void
  ): void;
  updateCustomMetric(
    args: UpdateCustomMetricCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: UpdateCustomMetricCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateDimensionCommand}
   */
  updateDimension(
    args: UpdateDimensionCommandInput,
    options?: IoTRequestOptions
  ): Promise<UpdateDimensionCommandOutput>;
  updateDimension(
    args: UpdateDimensionCommandInput,
    cb: (err: any, data?: UpdateDimensionCommandOutput) => void
  ): void;
  updateDimension(
    args: UpdateDimensionCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: UpdateDimensionCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateDomainConfigurationCommand}
   */
  updateDomainConfiguration(
    args: UpdateDomainConfigurationCommandInput,
    options?: IoTRequestOptions
  ): Promise<UpdateDomainConfigurationCommandOutput>;
  updateDomainConfiguration(
    args: UpdateDomainConfigurationCommandInput,
    cb: (err: any, data?: UpdateDomainConfigurationCommandOutput) => void
  ): void;
  updateDomainConfiguration(
    args: UpdateDomainConfigurationCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: UpdateDomainConfigurationCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateDynamicThingGroupCommand}
   */
  updateDynamicThingGroup(
    args: UpdateDynamicThingGroupCommandInput,
    options?: IoTRequestOptions
  ): Promise<UpdateDynamicThingGroupCommandOutput>;
  updateDynamicThingGroup(
    args: UpdateDynamicThingGroupCommandInput,
    cb: (err: any, data?: UpdateDynamicThingGroupCommandOutput) => void
  ): void;
  updateDynamicThingGroup(
    args: UpdateDynamicThingGroupCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: UpdateDynamicThingGroupCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateEncryptionConfigurationCommand}
   */
  updateEncryptionConfiguration(
    args: UpdateEncryptionConfigurationCommandInput,
    options?: IoTRequestOptions
  ): Promise<UpdateEncryptionConfigurationCommandOutput>;
  updateEncryptionConfiguration(
    args: UpdateEncryptionConfigurationCommandInput,
    cb: (err: any, data?: UpdateEncryptionConfigurationCommandOutput) => void
  ): void;
  updateEncryptionConfiguration(
    args: UpdateEncryptionConfigurationCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: UpdateEncryptionConfigurationCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateEventConfigurationsCommand}
   */
  updateEventConfigurations(): Promise<UpdateEventConfigurationsCommandOutput>;
  updateEventConfigurations(
    args: UpdateEventConfigurationsCommandInput,
    options?: IoTRequestOptions
  ): Promise<UpdateEventConfigurationsCommandOutput>;
  updateEventConfigurations(
    args: UpdateEventConfigurationsCommandInput,
    cb: (err: any, data?: UpdateEventConfigurationsCommandOutput) => void
  ): void;
  updateEventConfigurations(
    args: UpdateEventConfigurationsCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: UpdateEventConfigurationsCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateFleetMetricCommand}
   */
  updateFleetMetric(
    args: UpdateFleetMetricCommandInput,
    options?: IoTRequestOptions
  ): Promise<UpdateFleetMetricCommandOutput>;
  updateFleetMetric(
    args: UpdateFleetMetricCommandInput,
    cb: (err: any, data?: UpdateFleetMetricCommandOutput) => void
  ): void;
  updateFleetMetric(
    args: UpdateFleetMetricCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: UpdateFleetMetricCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateIndexingConfigurationCommand}
   */
  updateIndexingConfiguration(): Promise<UpdateIndexingConfigurationCommandOutput>;
  updateIndexingConfiguration(
    args: UpdateIndexingConfigurationCommandInput,
    options?: IoTRequestOptions
  ): Promise<UpdateIndexingConfigurationCommandOutput>;
  updateIndexingConfiguration(
    args: UpdateIndexingConfigurationCommandInput,
    cb: (err: any, data?: UpdateIndexingConfigurationCommandOutput) => void
  ): void;
  updateIndexingConfiguration(
    args: UpdateIndexingConfigurationCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: UpdateIndexingConfigurationCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateJobCommand}
   */
  updateJob(
    args: UpdateJobCommandInput,
    options?: IoTRequestOptions
  ): Promise<UpdateJobCommandOutput>;
  updateJob(
    args: UpdateJobCommandInput,
    cb: (err: any, data?: UpdateJobCommandOutput) => void
  ): void;
  updateJob(
    args: UpdateJobCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: UpdateJobCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateMitigationActionCommand}
   */
  updateMitigationAction(
    args: UpdateMitigationActionCommandInput,
    options?: IoTRequestOptions
  ): Promise<UpdateMitigationActionCommandOutput>;
  updateMitigationAction(
    args: UpdateMitigationActionCommandInput,
    cb: (err: any, data?: UpdateMitigationActionCommandOutput) => void
  ): void;
  updateMitigationAction(
    args: UpdateMitigationActionCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: UpdateMitigationActionCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdatePackageCommand}
   */
  updatePackage(
    args: UpdatePackageCommandInput,
    options?: IoTRequestOptions
  ): Promise<UpdatePackageCommandOutput>;
  updatePackage(
    args: UpdatePackageCommandInput,
    cb: (err: any, data?: UpdatePackageCommandOutput) => void
  ): void;
  updatePackage(
    args: UpdatePackageCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: UpdatePackageCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdatePackageConfigurationCommand}
   */
  updatePackageConfiguration(): Promise<UpdatePackageConfigurationCommandOutput>;
  updatePackageConfiguration(
    args: UpdatePackageConfigurationCommandInput,
    options?: IoTRequestOptions
  ): Promise<UpdatePackageConfigurationCommandOutput>;
  updatePackageConfiguration(
    args: UpdatePackageConfigurationCommandInput,
    cb: (err: any, data?: UpdatePackageConfigurationCommandOutput) => void
  ): void;
  updatePackageConfiguration(
    args: UpdatePackageConfigurationCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: UpdatePackageConfigurationCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdatePackageVersionCommand}
   */
  updatePackageVersion(
    args: UpdatePackageVersionCommandInput,
    options?: IoTRequestOptions
  ): Promise<UpdatePackageVersionCommandOutput>;
  updatePackageVersion(
    args: UpdatePackageVersionCommandInput,
    cb: (err: any, data?: UpdatePackageVersionCommandOutput) => void
  ): void;
  updatePackageVersion(
    args: UpdatePackageVersionCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: UpdatePackageVersionCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateProvisioningTemplateCommand}
   */
  updateProvisioningTemplate(
    args: UpdateProvisioningTemplateCommandInput,
    options?: IoTRequestOptions
  ): Promise<UpdateProvisioningTemplateCommandOutput>;
  updateProvisioningTemplate(
    args: UpdateProvisioningTemplateCommandInput,
    cb: (err: any, data?: UpdateProvisioningTemplateCommandOutput) => void
  ): void;
  updateProvisioningTemplate(
    args: UpdateProvisioningTemplateCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: UpdateProvisioningTemplateCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateRoleAliasCommand}
   */
  updateRoleAlias(
    args: UpdateRoleAliasCommandInput,
    options?: IoTRequestOptions
  ): Promise<UpdateRoleAliasCommandOutput>;
  updateRoleAlias(
    args: UpdateRoleAliasCommandInput,
    cb: (err: any, data?: UpdateRoleAliasCommandOutput) => void
  ): void;
  updateRoleAlias(
    args: UpdateRoleAliasCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: UpdateRoleAliasCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateScheduledAuditCommand}
   */
  updateScheduledAudit(
    args: UpdateScheduledAuditCommandInput,
    options?: IoTRequestOptions
  ): Promise<UpdateScheduledAuditCommandOutput>;
  updateScheduledAudit(
    args: UpdateScheduledAuditCommandInput,
    cb: (err: any, data?: UpdateScheduledAuditCommandOutput) => void
  ): void;
  updateScheduledAudit(
    args: UpdateScheduledAuditCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: UpdateScheduledAuditCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateSecurityProfileCommand}
   */
  updateSecurityProfile(
    args: UpdateSecurityProfileCommandInput,
    options?: IoTRequestOptions
  ): Promise<UpdateSecurityProfileCommandOutput>;
  updateSecurityProfile(
    args: UpdateSecurityProfileCommandInput,
    cb: (err: any, data?: UpdateSecurityProfileCommandOutput) => void
  ): void;
  updateSecurityProfile(
    args: UpdateSecurityProfileCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: UpdateSecurityProfileCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateStreamCommand}
   */
  updateStream(
    args: UpdateStreamCommandInput,
    options?: IoTRequestOptions
  ): Promise<UpdateStreamCommandOutput>;
  updateStream(
    args: UpdateStreamCommandInput,
    cb: (err: any, data?: UpdateStreamCommandOutput) => void
  ): void;
  updateStream(
    args: UpdateStreamCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: UpdateStreamCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateThingCommand}
   */
  updateThing(
    args: UpdateThingCommandInput,
    options?: IoTRequestOptions
  ): Promise<UpdateThingCommandOutput>;
  updateThing(
    args: UpdateThingCommandInput,
    cb: (err: any, data?: UpdateThingCommandOutput) => void
  ): void;
  updateThing(
    args: UpdateThingCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: UpdateThingCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateThingGroupCommand}
   */
  updateThingGroup(
    args: UpdateThingGroupCommandInput,
    options?: IoTRequestOptions
  ): Promise<UpdateThingGroupCommandOutput>;
  updateThingGroup(
    args: UpdateThingGroupCommandInput,
    cb: (err: any, data?: UpdateThingGroupCommandOutput) => void
  ): void;
  updateThingGroup(
    args: UpdateThingGroupCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: UpdateThingGroupCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateThingGroupsForThingCommand}
   */
  updateThingGroupsForThing(): Promise<UpdateThingGroupsForThingCommandOutput>;
  updateThingGroupsForThing(
    args: UpdateThingGroupsForThingCommandInput,
    options?: IoTRequestOptions
  ): Promise<UpdateThingGroupsForThingCommandOutput>;
  updateThingGroupsForThing(
    args: UpdateThingGroupsForThingCommandInput,
    cb: (err: any, data?: UpdateThingGroupsForThingCommandOutput) => void
  ): void;
  updateThingGroupsForThing(
    args: UpdateThingGroupsForThingCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: UpdateThingGroupsForThingCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateThingTypeCommand}
   */
  updateThingType(
    args: UpdateThingTypeCommandInput,
    options?: IoTRequestOptions
  ): Promise<UpdateThingTypeCommandOutput>;
  updateThingType(
    args: UpdateThingTypeCommandInput,
    cb: (err: any, data?: UpdateThingTypeCommandOutput) => void
  ): void;
  updateThingType(
    args: UpdateThingTypeCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: UpdateThingTypeCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateTopicRuleDestinationCommand}
   */
  updateTopicRuleDestination(
    args: UpdateTopicRuleDestinationCommandInput,
    options?: IoTRequestOptions
  ): Promise<UpdateTopicRuleDestinationCommandOutput>;
  updateTopicRuleDestination(
    args: UpdateTopicRuleDestinationCommandInput,
    cb: (err: any, data?: UpdateTopicRuleDestinationCommandOutput) => void
  ): void;
  updateTopicRuleDestination(
    args: UpdateTopicRuleDestinationCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: UpdateTopicRuleDestinationCommandOutput) => void
  ): void;

  /**
   * @see {@link ValidateSecurityProfileBehaviorsCommand}
   */
  validateSecurityProfileBehaviors(
    args: ValidateSecurityProfileBehaviorsCommandInput,
    options?: IoTRequestOptions
  ): Promise<ValidateSecurityProfileBehaviorsCommandOutput>;
  validateSecurityProfileBehaviors(
    args: ValidateSecurityProfileBehaviorsCommandInput,
    cb: (err: any, data?: ValidateSecurityProfileBehaviorsCommandOutput) => void
  ): void;
  validateSecurityProfileBehaviors(
    args: ValidateSecurityProfileBehaviorsCommandInput,
    options: IoTRequestOptions,
    cb: (err: any, data?: ValidateSecurityProfileBehaviorsCommandOutput) => void
  ): void;

  /**
   * @see {@link GetBehaviorModelTrainingSummariesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link GetBehaviorModelTrainingSummariesCommandOutput}.
   */
  paginateGetBehaviorModelTrainingSummaries(
    args?: GetBehaviorModelTrainingSummariesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<GetBehaviorModelTrainingSummariesCommandOutput, NonNullable<GetBehaviorModelTrainingSummariesCommandOutput["summaries"]>[number]>;

  /**
   * @see {@link ListActiveViolationsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListActiveViolationsCommandOutput}.
   */
  paginateListActiveViolations(
    args?: ListActiveViolationsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListActiveViolationsCommandOutput, NonNullable<ListActiveViolationsCommandOutput["activeViolations"]>[number]>;

  /**
   * @see {@link ListAttachedPoliciesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListAttachedPoliciesCommandOutput}.
   */
  paginateListAttachedPolicies(
    args: ListAttachedPoliciesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListAttachedPoliciesCommandOutput, NonNullable<ListAttachedPoliciesCommandOutput["policies"]>[number]>;

  /**
   * @see {@link ListAuditFindingsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListAuditFindingsCommandOutput}.
   */
  paginateListAuditFindings(
    args?: ListAuditFindingsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListAuditFindingsCommandOutput, NonNullable<ListAuditFindingsCommandOutput["findings"]>[number]>;

  /**
   * @see {@link ListAuditMitigationActionsExecutionsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListAuditMitigationActionsExecutionsCommandOutput}.
   */
  paginateListAuditMitigationActionsExecutions(
    args: ListAuditMitigationActionsExecutionsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListAuditMitigationActionsExecutionsCommandOutput, NonNullable<ListAuditMitigationActionsExecutionsCommandOutput["actionsExecutions"]>[number]>;

  /**
   * @see {@link ListAuditMitigationActionsTasksCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListAuditMitigationActionsTasksCommandOutput}.
   */
  paginateListAuditMitigationActionsTasks(
    args: ListAuditMitigationActionsTasksCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListAuditMitigationActionsTasksCommandOutput, NonNullable<ListAuditMitigationActionsTasksCommandOutput["tasks"]>[number]>;

  /**
   * @see {@link ListAuditSuppressionsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListAuditSuppressionsCommandOutput}.
   */
  paginateListAuditSuppressions(
    args?: ListAuditSuppressionsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListAuditSuppressionsCommandOutput, NonNullable<ListAuditSuppressionsCommandOutput["suppressions"]>[number]>;

  /**
   * @see {@link ListAuditTasksCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListAuditTasksCommandOutput}.
   */
  paginateListAuditTasks(
    args: ListAuditTasksCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListAuditTasksCommandOutput, NonNullable<ListAuditTasksCommandOutput["tasks"]>[number]>;

  /**
   * @see {@link ListAuthorizersCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListAuthorizersCommandOutput}.
   */
  paginateListAuthorizers(
    args?: ListAuthorizersCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListAuthorizersCommandOutput, NonNullable<ListAuthorizersCommandOutput["authorizers"]>[number]>;

  /**
   * @see {@link ListBillingGroupsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListBillingGroupsCommandOutput}.
   */
  paginateListBillingGroups(
    args?: ListBillingGroupsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListBillingGroupsCommandOutput, NonNullable<ListBillingGroupsCommandOutput["billingGroups"]>[number]>;

  /**
   * @see {@link ListCACertificatesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListCACertificatesCommandOutput}.
   */
  paginateListCACertificates(
    args?: ListCACertificatesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListCACertificatesCommandOutput, NonNullable<ListCACertificatesCommandOutput["certificates"]>[number]>;

  /**
   * @see {@link ListCertificatesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListCertificatesCommandOutput}.
   */
  paginateListCertificates(
    args?: ListCertificatesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListCertificatesCommandOutput, NonNullable<ListCertificatesCommandOutput["certificates"]>[number]>;

  /**
   * @see {@link ListCertificatesByCACommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListCertificatesByCACommandOutput}.
   */
  paginateListCertificatesByCA(
    args: ListCertificatesByCACommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListCertificatesByCACommandOutput, NonNullable<ListCertificatesByCACommandOutput["certificates"]>[number]>;

  /**
   * @see {@link ListCommandExecutionsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListCommandExecutionsCommandOutput}.
   */
  paginateListCommandExecutions(
    args?: ListCommandExecutionsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListCommandExecutionsCommandOutput, NonNullable<ListCommandExecutionsCommandOutput["commandExecutions"]>[number]>;

  /**
   * @see {@link ListCommandsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListCommandsCommandOutput}.
   */
  paginateListCommands(
    args?: ListCommandsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListCommandsCommandOutput, NonNullable<ListCommandsCommandOutput["commands"]>[number]>;

  /**
   * @see {@link ListCustomMetricsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListCustomMetricsCommandOutput}.
   */
  paginateListCustomMetrics(
    args?: ListCustomMetricsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListCustomMetricsCommandOutput, NonNullable<ListCustomMetricsCommandOutput["metricNames"]>[number]>;

  /**
   * @see {@link ListDetectMitigationActionsExecutionsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListDetectMitigationActionsExecutionsCommandOutput}.
   */
  paginateListDetectMitigationActionsExecutions(
    args?: ListDetectMitigationActionsExecutionsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListDetectMitigationActionsExecutionsCommandOutput, NonNullable<ListDetectMitigationActionsExecutionsCommandOutput["actionsExecutions"]>[number]>;

  /**
   * @see {@link ListDetectMitigationActionsTasksCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListDetectMitigationActionsTasksCommandOutput}.
   */
  paginateListDetectMitigationActionsTasks(
    args: ListDetectMitigationActionsTasksCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListDetectMitigationActionsTasksCommandOutput, NonNullable<ListDetectMitigationActionsTasksCommandOutput["tasks"]>[number]>;

  /**
   * @see {@link ListDimensionsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListDimensionsCommandOutput}.
   */
  paginateListDimensions(
    args?: ListDimensionsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListDimensionsCommandOutput, NonNullable<ListDimensionsCommandOutput["dimensionNames"]>[number]>;

  /**
   * @see {@link ListDomainConfigurationsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListDomainConfigurationsCommandOutput}.
   */
  paginateListDomainConfigurations(
    args?: ListDomainConfigurationsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListDomainConfigurationsCommandOutput, NonNullable<ListDomainConfigurationsCommandOutput["domainConfigurations"]>[number]>;

  /**
   * @see {@link ListFleetMetricsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListFleetMetricsCommandOutput}.
   */
  paginateListFleetMetrics(
    args?: ListFleetMetricsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListFleetMetricsCommandOutput, NonNullable<ListFleetMetricsCommandOutput["fleetMetrics"]>[number]>;

  /**
   * @see {@link ListIndicesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListIndicesCommandOutput}.
   */
  paginateListIndices(
    args?: ListIndicesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListIndicesCommandOutput, NonNullable<ListIndicesCommandOutput["indexNames"]>[number]>;

  /**
   * @see {@link ListJobExecutionsForJobCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListJobExecutionsForJobCommandOutput}.
   */
  paginateListJobExecutionsForJob(
    args: ListJobExecutionsForJobCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListJobExecutionsForJobCommandOutput, NonNullable<ListJobExecutionsForJobCommandOutput["executionSummaries"]>[number]>;

  /**
   * @see {@link ListJobExecutionsForThingCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListJobExecutionsForThingCommandOutput}.
   */
  paginateListJobExecutionsForThing(
    args: ListJobExecutionsForThingCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListJobExecutionsForThingCommandOutput, NonNullable<ListJobExecutionsForThingCommandOutput["executionSummaries"]>[number]>;

  /**
   * @see {@link ListJobsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListJobsCommandOutput}.
   */
  paginateListJobs(
    args?: ListJobsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListJobsCommandOutput, NonNullable<ListJobsCommandOutput["jobs"]>[number]>;

  /**
   * @see {@link ListJobTemplatesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListJobTemplatesCommandOutput}.
   */
  paginateListJobTemplates(
    args?: ListJobTemplatesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListJobTemplatesCommandOutput, NonNullable<ListJobTemplatesCommandOutput["jobTemplates"]>[number]>;

  /**
   * @see {@link ListManagedJobTemplatesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListManagedJobTemplatesCommandOutput}.
   */
  paginateListManagedJobTemplates(
    args?: ListManagedJobTemplatesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListManagedJobTemplatesCommandOutput, NonNullable<ListManagedJobTemplatesCommandOutput["managedJobTemplates"]>[number]>;

  /**
   * @see {@link ListMetricValuesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListMetricValuesCommandOutput}.
   */
  paginateListMetricValues(
    args: ListMetricValuesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListMetricValuesCommandOutput, NonNullable<ListMetricValuesCommandOutput["metricDatumList"]>[number]>;

  /**
   * @see {@link ListMitigationActionsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListMitigationActionsCommandOutput}.
   */
  paginateListMitigationActions(
    args?: ListMitigationActionsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListMitigationActionsCommandOutput, NonNullable<ListMitigationActionsCommandOutput["actionIdentifiers"]>[number]>;

  /**
   * @see {@link ListOTAUpdatesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListOTAUpdatesCommandOutput}.
   */
  paginateListOTAUpdates(
    args?: ListOTAUpdatesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListOTAUpdatesCommandOutput, NonNullable<ListOTAUpdatesCommandOutput["otaUpdates"]>[number]>;

  /**
   * @see {@link ListOutgoingCertificatesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListOutgoingCertificatesCommandOutput}.
   */
  paginateListOutgoingCertificates(
    args?: ListOutgoingCertificatesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListOutgoingCertificatesCommandOutput, NonNullable<ListOutgoingCertificatesCommandOutput["outgoingCertificates"]>[number]>;

  /**
   * @see {@link ListPackagesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListPackagesCommandOutput}.
   */
  paginateListPackages(
    args?: ListPackagesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListPackagesCommandOutput, NonNullable<ListPackagesCommandOutput["packageSummaries"]>[number]>;

  /**
   * @see {@link ListPackageVersionsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListPackageVersionsCommandOutput}.
   */
  paginateListPackageVersions(
    args: ListPackageVersionsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListPackageVersionsCommandOutput, NonNullable<ListPackageVersionsCommandOutput["packageVersionSummaries"]>[number]>;

  /**
   * @see {@link ListPoliciesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListPoliciesCommandOutput}.
   */
  paginateListPolicies(
    args?: ListPoliciesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListPoliciesCommandOutput, NonNullable<ListPoliciesCommandOutput["policies"]>[number]>;

  /**
   * @see {@link ListPolicyPrincipalsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListPolicyPrincipalsCommandOutput}.
   */
  paginateListPolicyPrincipals(
    args: ListPolicyPrincipalsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListPolicyPrincipalsCommandOutput, NonNullable<ListPolicyPrincipalsCommandOutput["principals"]>[number]>;

  /**
   * @see {@link ListPrincipalPoliciesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListPrincipalPoliciesCommandOutput}.
   */
  paginateListPrincipalPolicies(
    args: ListPrincipalPoliciesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListPrincipalPoliciesCommandOutput, NonNullable<ListPrincipalPoliciesCommandOutput["policies"]>[number]>;

  /**
   * @see {@link ListPrincipalThingsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListPrincipalThingsCommandOutput}.
   */
  paginateListPrincipalThings(
    args: ListPrincipalThingsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListPrincipalThingsCommandOutput, NonNullable<ListPrincipalThingsCommandOutput["things"]>[number]>;

  /**
   * @see {@link ListPrincipalThingsV2Command}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListPrincipalThingsV2CommandOutput}.
   */
  paginateListPrincipalThingsV2(
    args: ListPrincipalThingsV2CommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListPrincipalThingsV2CommandOutput, NonNullable<ListPrincipalThingsV2CommandOutput["principalThingObjects"]>[number]>;

  /**
   * @see {@link ListProvisioningTemplatesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListProvisioningTemplatesCommandOutput}.
   */
  paginateListProvisioningTemplates(
    args?: ListProvisioningTemplatesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListProvisioningTemplatesCommandOutput, NonNullable<ListProvisioningTemplatesCommandOutput["templates"]>[number]>;

  /**
   * @see {@link ListProvisioningTemplateVersionsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListProvisioningTemplateVersionsCommandOutput}.
   */
  paginateListProvisioningTemplateVersions(
    args: ListProvisioningTemplateVersionsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListProvisioningTemplateVersionsCommandOutput, NonNullable<ListProvisioningTemplateVersionsCommandOutput["versions"]>[number]>;

  /**
   * @see {@link ListRelatedResourcesForAuditFindingCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListRelatedResourcesForAuditFindingCommandOutput}.
   */
  paginateListRelatedResourcesForAuditFinding(
    args: ListRelatedResourcesForAuditFindingCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListRelatedResourcesForAuditFindingCommandOutput, NonNullable<ListRelatedResourcesForAuditFindingCommandOutput["relatedResources"]>[number]>;

  /**
   * @see {@link ListRoleAliasesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListRoleAliasesCommandOutput}.
   */
  paginateListRoleAliases(
    args?: ListRoleAliasesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListRoleAliasesCommandOutput, NonNullable<ListRoleAliasesCommandOutput["roleAliases"]>[number]>;

  /**
   * @see {@link ListSbomValidationResultsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListSbomValidationResultsCommandOutput}.
   */
  paginateListSbomValidationResults(
    args: ListSbomValidationResultsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListSbomValidationResultsCommandOutput, NonNullable<ListSbomValidationResultsCommandOutput["validationResultSummaries"]>[number]>;

  /**
   * @see {@link ListScheduledAuditsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListScheduledAuditsCommandOutput}.
   */
  paginateListScheduledAudits(
    args?: ListScheduledAuditsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListScheduledAuditsCommandOutput, NonNullable<ListScheduledAuditsCommandOutput["scheduledAudits"]>[number]>;

  /**
   * @see {@link ListSecurityProfilesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListSecurityProfilesCommandOutput}.
   */
  paginateListSecurityProfiles(
    args?: ListSecurityProfilesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListSecurityProfilesCommandOutput, NonNullable<ListSecurityProfilesCommandOutput["securityProfileIdentifiers"]>[number]>;

  /**
   * @see {@link ListSecurityProfilesForTargetCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListSecurityProfilesForTargetCommandOutput}.
   */
  paginateListSecurityProfilesForTarget(
    args: ListSecurityProfilesForTargetCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListSecurityProfilesForTargetCommandOutput, NonNullable<ListSecurityProfilesForTargetCommandOutput["securityProfileTargetMappings"]>[number]>;

  /**
   * @see {@link ListStreamsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListStreamsCommandOutput}.
   */
  paginateListStreams(
    args?: ListStreamsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListStreamsCommandOutput, NonNullable<ListStreamsCommandOutput["streams"]>[number]>;

  /**
   * @see {@link ListTagsForResourceCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListTagsForResourceCommandOutput}.
   */
  paginateListTagsForResource(
    args: ListTagsForResourceCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListTagsForResourceCommandOutput, NonNullable<ListTagsForResourceCommandOutput["tags"]>[number]>;

  /**
   * @see {@link ListTargetsForPolicyCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListTargetsForPolicyCommandOutput}.
   */
  paginateListTargetsForPolicy(
    args: ListTargetsForPolicyCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListTargetsForPolicyCommandOutput, NonNullable<ListTargetsForPolicyCommandOutput["targets"]>[number]>;

  /**
   * @see {@link ListTargetsForSecurityProfileCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListTargetsForSecurityProfileCommandOutput}.
   */
  paginateListTargetsForSecurityProfile(
    args: ListTargetsForSecurityProfileCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListTargetsForSecurityProfileCommandOutput, NonNullable<ListTargetsForSecurityProfileCommandOutput["securityProfileTargets"]>[number]>;

  /**
   * @see {@link ListThingGroupsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListThingGroupsCommandOutput}.
   */
  paginateListThingGroups(
    args?: ListThingGroupsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListThingGroupsCommandOutput, NonNullable<ListThingGroupsCommandOutput["thingGroups"]>[number]>;

  /**
   * @see {@link ListThingGroupsForThingCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListThingGroupsForThingCommandOutput}.
   */
  paginateListThingGroupsForThing(
    args: ListThingGroupsForThingCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListThingGroupsForThingCommandOutput, NonNullable<ListThingGroupsForThingCommandOutput["thingGroups"]>[number]>;

  /**
   * @see {@link ListThingPrincipalsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListThingPrincipalsCommandOutput}.
   */
  paginateListThingPrincipals(
    args: ListThingPrincipalsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListThingPrincipalsCommandOutput, NonNullable<ListThingPrincipalsCommandOutput["principals"]>[number]>;

  /**
   * @see {@link ListThingPrincipalsV2Command}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListThingPrincipalsV2CommandOutput}.
   */
  paginateListThingPrincipalsV2(
    args: ListThingPrincipalsV2CommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListThingPrincipalsV2CommandOutput, NonNullable<ListThingPrincipalsV2CommandOutput["thingPrincipalObjects"]>[number]>;

  /**
   * @see {@link ListThingRegistrationTaskReportsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListThingRegistrationTaskReportsCommandOutput}.
   */
  paginateListThingRegistrationTaskReports(
    args: ListThingRegistrationTaskReportsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListThingRegistrationTaskReportsCommandOutput, NonNullable<ListThingRegistrationTaskReportsCommandOutput["resourceLinks"]>[number]>;

  /**
   * @see {@link ListThingRegistrationTasksCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListThingRegistrationTasksCommandOutput}.
   */
  paginateListThingRegistrationTasks(
    args?: ListThingRegistrationTasksCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListThingRegistrationTasksCommandOutput, NonNullable<ListThingRegistrationTasksCommandOutput["taskIds"]>[number]>;

  /**
   * @see {@link ListThingsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListThingsCommandOutput}.
   */
  paginateListThings(
    args?: ListThingsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListThingsCommandOutput, NonNullable<ListThingsCommandOutput["things"]>[number]>;

  /**
   * @see {@link ListThingsInBillingGroupCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListThingsInBillingGroupCommandOutput}.
   */
  paginateListThingsInBillingGroup(
    args: ListThingsInBillingGroupCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListThingsInBillingGroupCommandOutput, NonNullable<ListThingsInBillingGroupCommandOutput["things"]>[number]>;

  /**
   * @see {@link ListThingsInThingGroupCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListThingsInThingGroupCommandOutput}.
   */
  paginateListThingsInThingGroup(
    args: ListThingsInThingGroupCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListThingsInThingGroupCommandOutput, NonNullable<ListThingsInThingGroupCommandOutput["things"]>[number]>;

  /**
   * @see {@link ListThingTypesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListThingTypesCommandOutput}.
   */
  paginateListThingTypes(
    args?: ListThingTypesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListThingTypesCommandOutput, NonNullable<ListThingTypesCommandOutput["thingTypes"]>[number]>;

  /**
   * @see {@link ListTopicRuleDestinationsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListTopicRuleDestinationsCommandOutput}.
   */
  paginateListTopicRuleDestinations(
    args?: ListTopicRuleDestinationsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListTopicRuleDestinationsCommandOutput, NonNullable<ListTopicRuleDestinationsCommandOutput["destinationSummaries"]>[number]>;

  /**
   * @see {@link ListTopicRulesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListTopicRulesCommandOutput}.
   */
  paginateListTopicRules(
    args?: ListTopicRulesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListTopicRulesCommandOutput, NonNullable<ListTopicRulesCommandOutput["rules"]>[number]>;

  /**
   * @see {@link ListV2LoggingLevelsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListV2LoggingLevelsCommandOutput}.
   */
  paginateListV2LoggingLevels(
    args?: ListV2LoggingLevelsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListV2LoggingLevelsCommandOutput, NonNullable<ListV2LoggingLevelsCommandOutput["logTargetConfigurations"]>[number]>;

  /**
   * @see {@link ListViolationEventsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListViolationEventsCommandOutput}.
   */
  paginateListViolationEvents(
    args: ListViolationEventsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListViolationEventsCommandOutput, NonNullable<ListViolationEventsCommandOutput["violationEvents"]>[number]>;
}

/**
 * IoT
 *
 * IoT provides secure, bi-directional communication between Internet-connected devices (such as sensors, actuators, embedded devices, or
 * smart appliances) and the Amazon Web Services cloud. You can discover your custom IoT-Data endpoint to communicate with, configure
 * rules for data processing and integration with other services, organize resources associated with each device (Registry), configure
 * logging, and create and manage policies and credentials to authenticate devices.
 *
 * The service endpoints that expose this API are listed in [Amazon Web Services IoT Core Endpoints and
 * Quotas](https://docs.aws.amazon.com/general/latest/gr/iot-core.html). You must use the endpoint for the region that has the resources
 * you want to access.
 *
 * The service name used by [Amazon Web Services Signature Version
 * 4](https://docs.aws.amazon.com/general/latest/gr/signature-version-4.html) to sign the request is: *execute-api*.
 *
 * For more information about how IoT works, see the [Developer
 * Guide](https://docs.aws.amazon.com/iot/latest/developerguide/aws-iot-how-it-works.html).
 *
 * For information about how to use the credentials provider for IoT, see [Authorizing Direct Calls to Amazon Web Services
 * Services](https://docs.aws.amazon.com/iot/latest/developerguide/authorizing-direct-aws.html).
 *
 * @public
 */
export class IoT extends IoTClient implements IoT {}
createAggregatedClient(commands, IoT, { paginators });
