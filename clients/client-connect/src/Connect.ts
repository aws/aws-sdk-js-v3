// smithy-typescript generated code
import { createAggregatedClient } from "@smithy/core/client";
import type {
  HttpHandlerOptions as __HttpHandlerOptions,
  ItemsPaginator,
  MetricsRecorder as __MetricsRecorder,
  PaginationConfiguration,
  Paginator,
} from "@smithy/types";

import {
  type ActivateEvaluationFormCommandInput,
  type ActivateEvaluationFormCommandOutput,
  ActivateEvaluationFormCommand,
} from "./commands/ActivateEvaluationFormCommand";
import {
  type AssociateAnalyticsDataSetCommandInput,
  type AssociateAnalyticsDataSetCommandOutput,
  AssociateAnalyticsDataSetCommand,
} from "./commands/AssociateAnalyticsDataSetCommand";
import {
  type AssociateApprovedOriginCommandInput,
  type AssociateApprovedOriginCommandOutput,
  AssociateApprovedOriginCommand,
} from "./commands/AssociateApprovedOriginCommand";
import {
  type AssociateBotCommandInput,
  type AssociateBotCommandOutput,
  AssociateBotCommand,
} from "./commands/AssociateBotCommand";
import {
  type AssociateContactWithUserCommandInput,
  type AssociateContactWithUserCommandOutput,
  AssociateContactWithUserCommand,
} from "./commands/AssociateContactWithUserCommand";
import {
  type AssociateDefaultVocabularyCommandInput,
  type AssociateDefaultVocabularyCommandOutput,
  AssociateDefaultVocabularyCommand,
} from "./commands/AssociateDefaultVocabularyCommand";
import {
  type AssociateEmailAddressAliasCommandInput,
  type AssociateEmailAddressAliasCommandOutput,
  AssociateEmailAddressAliasCommand,
} from "./commands/AssociateEmailAddressAliasCommand";
import {
  type AssociateFlowCommandInput,
  type AssociateFlowCommandOutput,
  AssociateFlowCommand,
} from "./commands/AssociateFlowCommand";
import {
  type AssociateHoursOfOperationsCommandInput,
  type AssociateHoursOfOperationsCommandOutput,
  AssociateHoursOfOperationsCommand,
} from "./commands/AssociateHoursOfOperationsCommand";
import {
  type AssociateInstanceStorageConfigCommandInput,
  type AssociateInstanceStorageConfigCommandOutput,
  AssociateInstanceStorageConfigCommand,
} from "./commands/AssociateInstanceStorageConfigCommand";
import {
  type AssociateLambdaFunctionCommandInput,
  type AssociateLambdaFunctionCommandOutput,
  AssociateLambdaFunctionCommand,
} from "./commands/AssociateLambdaFunctionCommand";
import {
  type AssociateLexBotCommandInput,
  type AssociateLexBotCommandOutput,
  AssociateLexBotCommand,
} from "./commands/AssociateLexBotCommand";
import {
  type AssociatePhoneNumberContactFlowCommandInput,
  type AssociatePhoneNumberContactFlowCommandOutput,
  AssociatePhoneNumberContactFlowCommand,
} from "./commands/AssociatePhoneNumberContactFlowCommand";
import {
  type AssociateQueueEmailAddressesCommandInput,
  type AssociateQueueEmailAddressesCommandOutput,
  AssociateQueueEmailAddressesCommand,
} from "./commands/AssociateQueueEmailAddressesCommand";
import {
  type AssociateQueueQuickConnectsCommandInput,
  type AssociateQueueQuickConnectsCommandOutput,
  AssociateQueueQuickConnectsCommand,
} from "./commands/AssociateQueueQuickConnectsCommand";
import {
  type AssociateRoutingProfileQueuesCommandInput,
  type AssociateRoutingProfileQueuesCommandOutput,
  AssociateRoutingProfileQueuesCommand,
} from "./commands/AssociateRoutingProfileQueuesCommand";
import {
  type AssociateSecurityKeyCommandInput,
  type AssociateSecurityKeyCommandOutput,
  AssociateSecurityKeyCommand,
} from "./commands/AssociateSecurityKeyCommand";
import {
  type AssociateSecurityProfilesCommandInput,
  type AssociateSecurityProfilesCommandOutput,
  AssociateSecurityProfilesCommand,
} from "./commands/AssociateSecurityProfilesCommand";
import {
  type AssociateTrafficDistributionGroupUserCommandInput,
  type AssociateTrafficDistributionGroupUserCommandOutput,
  AssociateTrafficDistributionGroupUserCommand,
} from "./commands/AssociateTrafficDistributionGroupUserCommand";
import {
  type AssociateUserProficienciesCommandInput,
  type AssociateUserProficienciesCommandOutput,
  AssociateUserProficienciesCommand,
} from "./commands/AssociateUserProficienciesCommand";
import {
  type AssociateWorkspaceCommandInput,
  type AssociateWorkspaceCommandOutput,
  AssociateWorkspaceCommand,
} from "./commands/AssociateWorkspaceCommand";
import {
  type BatchAssociateAnalyticsDataSetCommandInput,
  type BatchAssociateAnalyticsDataSetCommandOutput,
  BatchAssociateAnalyticsDataSetCommand,
} from "./commands/BatchAssociateAnalyticsDataSetCommand";
import {
  type BatchCreateDataTableValueCommandInput,
  type BatchCreateDataTableValueCommandOutput,
  BatchCreateDataTableValueCommand,
} from "./commands/BatchCreateDataTableValueCommand";
import {
  type BatchDeleteDataTableValueCommandInput,
  type BatchDeleteDataTableValueCommandOutput,
  BatchDeleteDataTableValueCommand,
} from "./commands/BatchDeleteDataTableValueCommand";
import {
  type BatchDescribeDataTableValueCommandInput,
  type BatchDescribeDataTableValueCommandOutput,
  BatchDescribeDataTableValueCommand,
} from "./commands/BatchDescribeDataTableValueCommand";
import {
  type BatchDisassociateAnalyticsDataSetCommandInput,
  type BatchDisassociateAnalyticsDataSetCommandOutput,
  BatchDisassociateAnalyticsDataSetCommand,
} from "./commands/BatchDisassociateAnalyticsDataSetCommand";
import {
  type BatchGetAttachedFileMetadataCommandInput,
  type BatchGetAttachedFileMetadataCommandOutput,
  BatchGetAttachedFileMetadataCommand,
} from "./commands/BatchGetAttachedFileMetadataCommand";
import {
  type BatchGetFlowAssociationCommandInput,
  type BatchGetFlowAssociationCommandOutput,
  BatchGetFlowAssociationCommand,
} from "./commands/BatchGetFlowAssociationCommand";
import {
  type BatchPutContactCommandInput,
  type BatchPutContactCommandOutput,
  BatchPutContactCommand,
} from "./commands/BatchPutContactCommand";
import {
  type BatchUpdateDataTableValueCommandInput,
  type BatchUpdateDataTableValueCommandOutput,
  BatchUpdateDataTableValueCommand,
} from "./commands/BatchUpdateDataTableValueCommand";
import {
  type ClaimPhoneNumberCommandInput,
  type ClaimPhoneNumberCommandOutput,
  ClaimPhoneNumberCommand,
} from "./commands/ClaimPhoneNumberCommand";
import {
  type CompleteAttachedFileUploadCommandInput,
  type CompleteAttachedFileUploadCommandOutput,
  CompleteAttachedFileUploadCommand,
} from "./commands/CompleteAttachedFileUploadCommand";
import {
  type CreateAgentStatusCommandInput,
  type CreateAgentStatusCommandOutput,
  CreateAgentStatusCommand,
} from "./commands/CreateAgentStatusCommand";
import {
  type CreateAnalyticsDashboardCommandInput,
  type CreateAnalyticsDashboardCommandOutput,
  CreateAnalyticsDashboardCommand,
} from "./commands/CreateAnalyticsDashboardCommand";
import {
  type CreateAnalyticsWidgetCommandInput,
  type CreateAnalyticsWidgetCommandOutput,
  CreateAnalyticsWidgetCommand,
} from "./commands/CreateAnalyticsWidgetCommand";
import {
  type CreateAttachedFileCommandInput,
  type CreateAttachedFileCommandOutput,
  CreateAttachedFileCommand,
} from "./commands/CreateAttachedFileCommand";
import {
  type CreateAuthCodeCommandInput,
  type CreateAuthCodeCommandOutput,
  CreateAuthCodeCommand,
} from "./commands/CreateAuthCodeCommand";
import {
  type CreateContactCommandInput,
  type CreateContactCommandOutput,
  CreateContactCommand,
} from "./commands/CreateContactCommand";
import {
  type CreateContactFlowAliasCommandInput,
  type CreateContactFlowAliasCommandOutput,
  CreateContactFlowAliasCommand,
} from "./commands/CreateContactFlowAliasCommand";
import {
  type CreateContactFlowCommandInput,
  type CreateContactFlowCommandOutput,
  CreateContactFlowCommand,
} from "./commands/CreateContactFlowCommand";
import {
  type CreateContactFlowModuleAliasCommandInput,
  type CreateContactFlowModuleAliasCommandOutput,
  CreateContactFlowModuleAliasCommand,
} from "./commands/CreateContactFlowModuleAliasCommand";
import {
  type CreateContactFlowModuleCommandInput,
  type CreateContactFlowModuleCommandOutput,
  CreateContactFlowModuleCommand,
} from "./commands/CreateContactFlowModuleCommand";
import {
  type CreateContactFlowModuleVersionCommandInput,
  type CreateContactFlowModuleVersionCommandOutput,
  CreateContactFlowModuleVersionCommand,
} from "./commands/CreateContactFlowModuleVersionCommand";
import {
  type CreateContactFlowVersionCommandInput,
  type CreateContactFlowVersionCommandOutput,
  CreateContactFlowVersionCommand,
} from "./commands/CreateContactFlowVersionCommand";
import {
  type CreateDataTableAttributeCommandInput,
  type CreateDataTableAttributeCommandOutput,
  CreateDataTableAttributeCommand,
} from "./commands/CreateDataTableAttributeCommand";
import {
  type CreateDataTableCommandInput,
  type CreateDataTableCommandOutput,
  CreateDataTableCommand,
} from "./commands/CreateDataTableCommand";
import {
  type CreateEmailAddressCommandInput,
  type CreateEmailAddressCommandOutput,
  CreateEmailAddressCommand,
} from "./commands/CreateEmailAddressCommand";
import {
  type CreateEvaluationFormCommandInput,
  type CreateEvaluationFormCommandOutput,
  CreateEvaluationFormCommand,
} from "./commands/CreateEvaluationFormCommand";
import {
  type CreateExtractionDefinitionCommandInput,
  type CreateExtractionDefinitionCommandOutput,
  CreateExtractionDefinitionCommand,
} from "./commands/CreateExtractionDefinitionCommand";
import {
  type CreateHoursOfOperationCommandInput,
  type CreateHoursOfOperationCommandOutput,
  CreateHoursOfOperationCommand,
} from "./commands/CreateHoursOfOperationCommand";
import {
  type CreateHoursOfOperationOverrideCommandInput,
  type CreateHoursOfOperationOverrideCommandOutput,
  CreateHoursOfOperationOverrideCommand,
} from "./commands/CreateHoursOfOperationOverrideCommand";
import {
  type CreateInstanceCommandInput,
  type CreateInstanceCommandOutput,
  CreateInstanceCommand,
} from "./commands/CreateInstanceCommand";
import {
  type CreateIntegrationAssociationCommandInput,
  type CreateIntegrationAssociationCommandOutput,
  CreateIntegrationAssociationCommand,
} from "./commands/CreateIntegrationAssociationCommand";
import {
  type CreateMetricCommandInput,
  type CreateMetricCommandOutput,
  CreateMetricCommand,
} from "./commands/CreateMetricCommand";
import {
  type CreateNotificationCommandInput,
  type CreateNotificationCommandOutput,
  CreateNotificationCommand,
} from "./commands/CreateNotificationCommand";
import {
  type CreateParticipantCommandInput,
  type CreateParticipantCommandOutput,
  CreateParticipantCommand,
} from "./commands/CreateParticipantCommand";
import {
  type CreatePersistentContactAssociationCommandInput,
  type CreatePersistentContactAssociationCommandOutput,
  CreatePersistentContactAssociationCommand,
} from "./commands/CreatePersistentContactAssociationCommand";
import {
  type CreatePredefinedAttributeCommandInput,
  type CreatePredefinedAttributeCommandOutput,
  CreatePredefinedAttributeCommand,
} from "./commands/CreatePredefinedAttributeCommand";
import {
  type CreatePromptCommandInput,
  type CreatePromptCommandOutput,
  CreatePromptCommand,
} from "./commands/CreatePromptCommand";
import {
  type CreatePushNotificationRegistrationCommandInput,
  type CreatePushNotificationRegistrationCommandOutput,
  CreatePushNotificationRegistrationCommand,
} from "./commands/CreatePushNotificationRegistrationCommand";
import {
  type CreateQueueCommandInput,
  type CreateQueueCommandOutput,
  CreateQueueCommand,
} from "./commands/CreateQueueCommand";
import {
  type CreateQuickConnectCommandInput,
  type CreateQuickConnectCommandOutput,
  CreateQuickConnectCommand,
} from "./commands/CreateQuickConnectCommand";
import {
  type CreateRoutingProfileCommandInput,
  type CreateRoutingProfileCommandOutput,
  CreateRoutingProfileCommand,
} from "./commands/CreateRoutingProfileCommand";
import {
  type CreateRuleCommandInput,
  type CreateRuleCommandOutput,
  CreateRuleCommand,
} from "./commands/CreateRuleCommand";
import {
  type CreateSecurityProfileCommandInput,
  type CreateSecurityProfileCommandOutput,
  CreateSecurityProfileCommand,
} from "./commands/CreateSecurityProfileCommand";
import {
  type CreateTaskTemplateCommandInput,
  type CreateTaskTemplateCommandOutput,
  CreateTaskTemplateCommand,
} from "./commands/CreateTaskTemplateCommand";
import {
  type CreateTestCaseCommandInput,
  type CreateTestCaseCommandOutput,
  CreateTestCaseCommand,
} from "./commands/CreateTestCaseCommand";
import {
  type CreateTrafficDistributionGroupCommandInput,
  type CreateTrafficDistributionGroupCommandOutput,
  CreateTrafficDistributionGroupCommand,
} from "./commands/CreateTrafficDistributionGroupCommand";
import {
  type CreateUseCaseCommandInput,
  type CreateUseCaseCommandOutput,
  CreateUseCaseCommand,
} from "./commands/CreateUseCaseCommand";
import {
  type CreateUserCommandInput,
  type CreateUserCommandOutput,
  CreateUserCommand,
} from "./commands/CreateUserCommand";
import {
  type CreateUserHierarchyGroupCommandInput,
  type CreateUserHierarchyGroupCommandOutput,
  CreateUserHierarchyGroupCommand,
} from "./commands/CreateUserHierarchyGroupCommand";
import {
  type CreateViewCommandInput,
  type CreateViewCommandOutput,
  CreateViewCommand,
} from "./commands/CreateViewCommand";
import {
  type CreateViewVersionCommandInput,
  type CreateViewVersionCommandOutput,
  CreateViewVersionCommand,
} from "./commands/CreateViewVersionCommand";
import {
  type CreateVocabularyCommandInput,
  type CreateVocabularyCommandOutput,
  CreateVocabularyCommand,
} from "./commands/CreateVocabularyCommand";
import {
  type CreateWorkspaceCommandInput,
  type CreateWorkspaceCommandOutput,
  CreateWorkspaceCommand,
} from "./commands/CreateWorkspaceCommand";
import {
  type CreateWorkspacePageCommandInput,
  type CreateWorkspacePageCommandOutput,
  CreateWorkspacePageCommand,
} from "./commands/CreateWorkspacePageCommand";
import {
  type DeactivateEvaluationFormCommandInput,
  type DeactivateEvaluationFormCommandOutput,
  DeactivateEvaluationFormCommand,
} from "./commands/DeactivateEvaluationFormCommand";
import {
  type DeleteAllEntitySessionsCommandInput,
  type DeleteAllEntitySessionsCommandOutput,
  DeleteAllEntitySessionsCommand,
} from "./commands/DeleteAllEntitySessionsCommand";
import {
  type DeleteAnalyticsDashboardCommandInput,
  type DeleteAnalyticsDashboardCommandOutput,
  DeleteAnalyticsDashboardCommand,
} from "./commands/DeleteAnalyticsDashboardCommand";
import {
  type DeleteAnalyticsWidgetCommandInput,
  type DeleteAnalyticsWidgetCommandOutput,
  DeleteAnalyticsWidgetCommand,
} from "./commands/DeleteAnalyticsWidgetCommand";
import {
  type DeleteAttachedFileCommandInput,
  type DeleteAttachedFileCommandOutput,
  DeleteAttachedFileCommand,
} from "./commands/DeleteAttachedFileCommand";
import {
  type DeleteContactDataCommandInput,
  type DeleteContactDataCommandOutput,
  DeleteContactDataCommand,
} from "./commands/DeleteContactDataCommand";
import {
  type DeleteContactEvaluationCommandInput,
  type DeleteContactEvaluationCommandOutput,
  DeleteContactEvaluationCommand,
} from "./commands/DeleteContactEvaluationCommand";
import {
  type DeleteContactFlowAliasCommandInput,
  type DeleteContactFlowAliasCommandOutput,
  DeleteContactFlowAliasCommand,
} from "./commands/DeleteContactFlowAliasCommand";
import {
  type DeleteContactFlowCommandInput,
  type DeleteContactFlowCommandOutput,
  DeleteContactFlowCommand,
} from "./commands/DeleteContactFlowCommand";
import {
  type DeleteContactFlowModuleAliasCommandInput,
  type DeleteContactFlowModuleAliasCommandOutput,
  DeleteContactFlowModuleAliasCommand,
} from "./commands/DeleteContactFlowModuleAliasCommand";
import {
  type DeleteContactFlowModuleCommandInput,
  type DeleteContactFlowModuleCommandOutput,
  DeleteContactFlowModuleCommand,
} from "./commands/DeleteContactFlowModuleCommand";
import {
  type DeleteContactFlowModuleVersionCommandInput,
  type DeleteContactFlowModuleVersionCommandOutput,
  DeleteContactFlowModuleVersionCommand,
} from "./commands/DeleteContactFlowModuleVersionCommand";
import {
  type DeleteContactFlowVersionCommandInput,
  type DeleteContactFlowVersionCommandOutput,
  DeleteContactFlowVersionCommand,
} from "./commands/DeleteContactFlowVersionCommand";
import {
  type DeleteDataTableAttributeCommandInput,
  type DeleteDataTableAttributeCommandOutput,
  DeleteDataTableAttributeCommand,
} from "./commands/DeleteDataTableAttributeCommand";
import {
  type DeleteDataTableCommandInput,
  type DeleteDataTableCommandOutput,
  DeleteDataTableCommand,
} from "./commands/DeleteDataTableCommand";
import {
  type DeleteEmailAddressCommandInput,
  type DeleteEmailAddressCommandOutput,
  DeleteEmailAddressCommand,
} from "./commands/DeleteEmailAddressCommand";
import {
  type DeleteEvaluationFormCommandInput,
  type DeleteEvaluationFormCommandOutput,
  DeleteEvaluationFormCommand,
} from "./commands/DeleteEvaluationFormCommand";
import {
  type DeleteExtractionDefinitionCommandInput,
  type DeleteExtractionDefinitionCommandOutput,
  DeleteExtractionDefinitionCommand,
} from "./commands/DeleteExtractionDefinitionCommand";
import {
  type DeleteHoursOfOperationCommandInput,
  type DeleteHoursOfOperationCommandOutput,
  DeleteHoursOfOperationCommand,
} from "./commands/DeleteHoursOfOperationCommand";
import {
  type DeleteHoursOfOperationOverrideCommandInput,
  type DeleteHoursOfOperationOverrideCommandOutput,
  DeleteHoursOfOperationOverrideCommand,
} from "./commands/DeleteHoursOfOperationOverrideCommand";
import {
  type DeleteInstanceCommandInput,
  type DeleteInstanceCommandOutput,
  DeleteInstanceCommand,
} from "./commands/DeleteInstanceCommand";
import {
  type DeleteIntegrationAssociationCommandInput,
  type DeleteIntegrationAssociationCommandOutput,
  DeleteIntegrationAssociationCommand,
} from "./commands/DeleteIntegrationAssociationCommand";
import {
  type DeleteMetricCommandInput,
  type DeleteMetricCommandOutput,
  DeleteMetricCommand,
} from "./commands/DeleteMetricCommand";
import {
  type DeleteNotificationCommandInput,
  type DeleteNotificationCommandOutput,
  DeleteNotificationCommand,
} from "./commands/DeleteNotificationCommand";
import {
  type DeletePredefinedAttributeCommandInput,
  type DeletePredefinedAttributeCommandOutput,
  DeletePredefinedAttributeCommand,
} from "./commands/DeletePredefinedAttributeCommand";
import {
  type DeletePromptCommandInput,
  type DeletePromptCommandOutput,
  DeletePromptCommand,
} from "./commands/DeletePromptCommand";
import {
  type DeletePushNotificationRegistrationCommandInput,
  type DeletePushNotificationRegistrationCommandOutput,
  DeletePushNotificationRegistrationCommand,
} from "./commands/DeletePushNotificationRegistrationCommand";
import {
  type DeleteQueueCommandInput,
  type DeleteQueueCommandOutput,
  DeleteQueueCommand,
} from "./commands/DeleteQueueCommand";
import {
  type DeleteQuickConnectCommandInput,
  type DeleteQuickConnectCommandOutput,
  DeleteQuickConnectCommand,
} from "./commands/DeleteQuickConnectCommand";
import {
  type DeleteRoutingProfileCommandInput,
  type DeleteRoutingProfileCommandOutput,
  DeleteRoutingProfileCommand,
} from "./commands/DeleteRoutingProfileCommand";
import {
  type DeleteRuleCommandInput,
  type DeleteRuleCommandOutput,
  DeleteRuleCommand,
} from "./commands/DeleteRuleCommand";
import {
  type DeleteSecurityProfileCommandInput,
  type DeleteSecurityProfileCommandOutput,
  DeleteSecurityProfileCommand,
} from "./commands/DeleteSecurityProfileCommand";
import {
  type DeleteSessionCommandInput,
  type DeleteSessionCommandOutput,
  DeleteSessionCommand,
} from "./commands/DeleteSessionCommand";
import {
  type DeleteTaskTemplateCommandInput,
  type DeleteTaskTemplateCommandOutput,
  DeleteTaskTemplateCommand,
} from "./commands/DeleteTaskTemplateCommand";
import {
  type DeleteTestCaseCommandInput,
  type DeleteTestCaseCommandOutput,
  DeleteTestCaseCommand,
} from "./commands/DeleteTestCaseCommand";
import {
  type DeleteTrafficDistributionGroupCommandInput,
  type DeleteTrafficDistributionGroupCommandOutput,
  DeleteTrafficDistributionGroupCommand,
} from "./commands/DeleteTrafficDistributionGroupCommand";
import {
  type DeleteUseCaseCommandInput,
  type DeleteUseCaseCommandOutput,
  DeleteUseCaseCommand,
} from "./commands/DeleteUseCaseCommand";
import {
  type DeleteUserCommandInput,
  type DeleteUserCommandOutput,
  DeleteUserCommand,
} from "./commands/DeleteUserCommand";
import {
  type DeleteUserHierarchyGroupCommandInput,
  type DeleteUserHierarchyGroupCommandOutput,
  DeleteUserHierarchyGroupCommand,
} from "./commands/DeleteUserHierarchyGroupCommand";
import {
  type DeleteViewCommandInput,
  type DeleteViewCommandOutput,
  DeleteViewCommand,
} from "./commands/DeleteViewCommand";
import {
  type DeleteViewVersionCommandInput,
  type DeleteViewVersionCommandOutput,
  DeleteViewVersionCommand,
} from "./commands/DeleteViewVersionCommand";
import {
  type DeleteVocabularyCommandInput,
  type DeleteVocabularyCommandOutput,
  DeleteVocabularyCommand,
} from "./commands/DeleteVocabularyCommand";
import {
  type DeleteWorkspaceCommandInput,
  type DeleteWorkspaceCommandOutput,
  DeleteWorkspaceCommand,
} from "./commands/DeleteWorkspaceCommand";
import {
  type DeleteWorkspaceMediaCommandInput,
  type DeleteWorkspaceMediaCommandOutput,
  DeleteWorkspaceMediaCommand,
} from "./commands/DeleteWorkspaceMediaCommand";
import {
  type DeleteWorkspacePageCommandInput,
  type DeleteWorkspacePageCommandOutput,
  DeleteWorkspacePageCommand,
} from "./commands/DeleteWorkspacePageCommand";
import {
  type DescribeAgentStatusCommandInput,
  type DescribeAgentStatusCommandOutput,
  DescribeAgentStatusCommand,
} from "./commands/DescribeAgentStatusCommand";
import {
  type DescribeAnalyticsDashboardCommandInput,
  type DescribeAnalyticsDashboardCommandOutput,
  DescribeAnalyticsDashboardCommand,
} from "./commands/DescribeAnalyticsDashboardCommand";
import {
  type DescribeAnalyticsWidgetCommandInput,
  type DescribeAnalyticsWidgetCommandOutput,
  DescribeAnalyticsWidgetCommand,
} from "./commands/DescribeAnalyticsWidgetCommand";
import {
  type DescribeAttachedFilesConfigurationCommandInput,
  type DescribeAttachedFilesConfigurationCommandOutput,
  DescribeAttachedFilesConfigurationCommand,
} from "./commands/DescribeAttachedFilesConfigurationCommand";
import {
  type DescribeAuthenticationProfileCommandInput,
  type DescribeAuthenticationProfileCommandOutput,
  DescribeAuthenticationProfileCommand,
} from "./commands/DescribeAuthenticationProfileCommand";
import {
  type DescribeContactCommandInput,
  type DescribeContactCommandOutput,
  DescribeContactCommand,
} from "./commands/DescribeContactCommand";
import {
  type DescribeContactEvaluationCommandInput,
  type DescribeContactEvaluationCommandOutput,
  DescribeContactEvaluationCommand,
} from "./commands/DescribeContactEvaluationCommand";
import {
  type DescribeContactFlowAliasCommandInput,
  type DescribeContactFlowAliasCommandOutput,
  DescribeContactFlowAliasCommand,
} from "./commands/DescribeContactFlowAliasCommand";
import {
  type DescribeContactFlowCommandInput,
  type DescribeContactFlowCommandOutput,
  DescribeContactFlowCommand,
} from "./commands/DescribeContactFlowCommand";
import {
  type DescribeContactFlowModuleAliasCommandInput,
  type DescribeContactFlowModuleAliasCommandOutput,
  DescribeContactFlowModuleAliasCommand,
} from "./commands/DescribeContactFlowModuleAliasCommand";
import {
  type DescribeContactFlowModuleCommandInput,
  type DescribeContactFlowModuleCommandOutput,
  DescribeContactFlowModuleCommand,
} from "./commands/DescribeContactFlowModuleCommand";
import {
  type DescribeDataTableAttributeCommandInput,
  type DescribeDataTableAttributeCommandOutput,
  DescribeDataTableAttributeCommand,
} from "./commands/DescribeDataTableAttributeCommand";
import {
  type DescribeDataTableCommandInput,
  type DescribeDataTableCommandOutput,
  DescribeDataTableCommand,
} from "./commands/DescribeDataTableCommand";
import {
  type DescribeEmailAddressCommandInput,
  type DescribeEmailAddressCommandOutput,
  DescribeEmailAddressCommand,
} from "./commands/DescribeEmailAddressCommand";
import {
  type DescribeEvaluationFormCommandInput,
  type DescribeEvaluationFormCommandOutput,
  DescribeEvaluationFormCommand,
} from "./commands/DescribeEvaluationFormCommand";
import {
  type DescribeExtractionDefinitionCommandInput,
  type DescribeExtractionDefinitionCommandOutput,
  DescribeExtractionDefinitionCommand,
} from "./commands/DescribeExtractionDefinitionCommand";
import {
  type DescribeHoursOfOperationCommandInput,
  type DescribeHoursOfOperationCommandOutput,
  DescribeHoursOfOperationCommand,
} from "./commands/DescribeHoursOfOperationCommand";
import {
  type DescribeHoursOfOperationOverrideCommandInput,
  type DescribeHoursOfOperationOverrideCommandOutput,
  DescribeHoursOfOperationOverrideCommand,
} from "./commands/DescribeHoursOfOperationOverrideCommand";
import {
  type DescribeInstanceAttributeCommandInput,
  type DescribeInstanceAttributeCommandOutput,
  DescribeInstanceAttributeCommand,
} from "./commands/DescribeInstanceAttributeCommand";
import {
  type DescribeInstanceCommandInput,
  type DescribeInstanceCommandOutput,
  DescribeInstanceCommand,
} from "./commands/DescribeInstanceCommand";
import {
  type DescribeInstanceStorageConfigCommandInput,
  type DescribeInstanceStorageConfigCommandOutput,
  DescribeInstanceStorageConfigCommand,
} from "./commands/DescribeInstanceStorageConfigCommand";
import {
  type DescribeMetricCommandInput,
  type DescribeMetricCommandOutput,
  DescribeMetricCommand,
} from "./commands/DescribeMetricCommand";
import {
  type DescribeNotificationCommandInput,
  type DescribeNotificationCommandOutput,
  DescribeNotificationCommand,
} from "./commands/DescribeNotificationCommand";
import {
  type DescribePhoneNumberCommandInput,
  type DescribePhoneNumberCommandOutput,
  DescribePhoneNumberCommand,
} from "./commands/DescribePhoneNumberCommand";
import {
  type DescribePredefinedAttributeCommandInput,
  type DescribePredefinedAttributeCommandOutput,
  DescribePredefinedAttributeCommand,
} from "./commands/DescribePredefinedAttributeCommand";
import {
  type DescribePromptCommandInput,
  type DescribePromptCommandOutput,
  DescribePromptCommand,
} from "./commands/DescribePromptCommand";
import {
  type DescribeQueueCommandInput,
  type DescribeQueueCommandOutput,
  DescribeQueueCommand,
} from "./commands/DescribeQueueCommand";
import {
  type DescribeQuickConnectCommandInput,
  type DescribeQuickConnectCommandOutput,
  DescribeQuickConnectCommand,
} from "./commands/DescribeQuickConnectCommand";
import {
  type DescribeRoutingProfileCommandInput,
  type DescribeRoutingProfileCommandOutput,
  DescribeRoutingProfileCommand,
} from "./commands/DescribeRoutingProfileCommand";
import {
  type DescribeRuleCommandInput,
  type DescribeRuleCommandOutput,
  DescribeRuleCommand,
} from "./commands/DescribeRuleCommand";
import {
  type DescribeSecurityProfileCommandInput,
  type DescribeSecurityProfileCommandOutput,
  DescribeSecurityProfileCommand,
} from "./commands/DescribeSecurityProfileCommand";
import {
  type DescribeTestCaseCommandInput,
  type DescribeTestCaseCommandOutput,
  DescribeTestCaseCommand,
} from "./commands/DescribeTestCaseCommand";
import {
  type DescribeTrafficDistributionGroupCommandInput,
  type DescribeTrafficDistributionGroupCommandOutput,
  DescribeTrafficDistributionGroupCommand,
} from "./commands/DescribeTrafficDistributionGroupCommand";
import {
  type DescribeUserCommandInput,
  type DescribeUserCommandOutput,
  DescribeUserCommand,
} from "./commands/DescribeUserCommand";
import {
  type DescribeUserHierarchyGroupCommandInput,
  type DescribeUserHierarchyGroupCommandOutput,
  DescribeUserHierarchyGroupCommand,
} from "./commands/DescribeUserHierarchyGroupCommand";
import {
  type DescribeUserHierarchyStructureCommandInput,
  type DescribeUserHierarchyStructureCommandOutput,
  DescribeUserHierarchyStructureCommand,
} from "./commands/DescribeUserHierarchyStructureCommand";
import {
  type DescribeViewCommandInput,
  type DescribeViewCommandOutput,
  DescribeViewCommand,
} from "./commands/DescribeViewCommand";
import {
  type DescribeVocabularyCommandInput,
  type DescribeVocabularyCommandOutput,
  DescribeVocabularyCommand,
} from "./commands/DescribeVocabularyCommand";
import {
  type DescribeWorkspaceCommandInput,
  type DescribeWorkspaceCommandOutput,
  DescribeWorkspaceCommand,
} from "./commands/DescribeWorkspaceCommand";
import {
  type DisassociateAnalyticsDataSetCommandInput,
  type DisassociateAnalyticsDataSetCommandOutput,
  DisassociateAnalyticsDataSetCommand,
} from "./commands/DisassociateAnalyticsDataSetCommand";
import {
  type DisassociateApprovedOriginCommandInput,
  type DisassociateApprovedOriginCommandOutput,
  DisassociateApprovedOriginCommand,
} from "./commands/DisassociateApprovedOriginCommand";
import {
  type DisassociateBotCommandInput,
  type DisassociateBotCommandOutput,
  DisassociateBotCommand,
} from "./commands/DisassociateBotCommand";
import {
  type DisassociateEmailAddressAliasCommandInput,
  type DisassociateEmailAddressAliasCommandOutput,
  DisassociateEmailAddressAliasCommand,
} from "./commands/DisassociateEmailAddressAliasCommand";
import {
  type DisassociateFlowCommandInput,
  type DisassociateFlowCommandOutput,
  DisassociateFlowCommand,
} from "./commands/DisassociateFlowCommand";
import {
  type DisassociateHoursOfOperationsCommandInput,
  type DisassociateHoursOfOperationsCommandOutput,
  DisassociateHoursOfOperationsCommand,
} from "./commands/DisassociateHoursOfOperationsCommand";
import {
  type DisassociateInstanceStorageConfigCommandInput,
  type DisassociateInstanceStorageConfigCommandOutput,
  DisassociateInstanceStorageConfigCommand,
} from "./commands/DisassociateInstanceStorageConfigCommand";
import {
  type DisassociateLambdaFunctionCommandInput,
  type DisassociateLambdaFunctionCommandOutput,
  DisassociateLambdaFunctionCommand,
} from "./commands/DisassociateLambdaFunctionCommand";
import {
  type DisassociateLexBotCommandInput,
  type DisassociateLexBotCommandOutput,
  DisassociateLexBotCommand,
} from "./commands/DisassociateLexBotCommand";
import {
  type DisassociatePhoneNumberContactFlowCommandInput,
  type DisassociatePhoneNumberContactFlowCommandOutput,
  DisassociatePhoneNumberContactFlowCommand,
} from "./commands/DisassociatePhoneNumberContactFlowCommand";
import {
  type DisassociateQueueEmailAddressesCommandInput,
  type DisassociateQueueEmailAddressesCommandOutput,
  DisassociateQueueEmailAddressesCommand,
} from "./commands/DisassociateQueueEmailAddressesCommand";
import {
  type DisassociateQueueQuickConnectsCommandInput,
  type DisassociateQueueQuickConnectsCommandOutput,
  DisassociateQueueQuickConnectsCommand,
} from "./commands/DisassociateQueueQuickConnectsCommand";
import {
  type DisassociateRoutingProfileQueuesCommandInput,
  type DisassociateRoutingProfileQueuesCommandOutput,
  DisassociateRoutingProfileQueuesCommand,
} from "./commands/DisassociateRoutingProfileQueuesCommand";
import {
  type DisassociateSecurityKeyCommandInput,
  type DisassociateSecurityKeyCommandOutput,
  DisassociateSecurityKeyCommand,
} from "./commands/DisassociateSecurityKeyCommand";
import {
  type DisassociateSecurityProfilesCommandInput,
  type DisassociateSecurityProfilesCommandOutput,
  DisassociateSecurityProfilesCommand,
} from "./commands/DisassociateSecurityProfilesCommand";
import {
  type DisassociateTrafficDistributionGroupUserCommandInput,
  type DisassociateTrafficDistributionGroupUserCommandOutput,
  DisassociateTrafficDistributionGroupUserCommand,
} from "./commands/DisassociateTrafficDistributionGroupUserCommand";
import {
  type DisassociateUserProficienciesCommandInput,
  type DisassociateUserProficienciesCommandOutput,
  DisassociateUserProficienciesCommand,
} from "./commands/DisassociateUserProficienciesCommand";
import {
  type DisassociateWorkspaceCommandInput,
  type DisassociateWorkspaceCommandOutput,
  DisassociateWorkspaceCommand,
} from "./commands/DisassociateWorkspaceCommand";
import {
  type DismissUserContactCommandInput,
  type DismissUserContactCommandOutput,
  DismissUserContactCommand,
} from "./commands/DismissUserContactCommand";
import {
  type EvaluateDataTableValuesCommandInput,
  type EvaluateDataTableValuesCommandOutput,
  EvaluateDataTableValuesCommand,
} from "./commands/EvaluateDataTableValuesCommand";
import {
  type GetAttachedFileCommandInput,
  type GetAttachedFileCommandOutput,
  GetAttachedFileCommand,
} from "./commands/GetAttachedFileCommand";
import {
  type GetContactAttributesCommandInput,
  type GetContactAttributesCommandOutput,
  GetContactAttributesCommand,
} from "./commands/GetContactAttributesCommand";
import {
  type GetContactMetricsCommandInput,
  type GetContactMetricsCommandOutput,
  GetContactMetricsCommand,
} from "./commands/GetContactMetricsCommand";
import {
  type GetCrossRegionRoutingCommandInput,
  type GetCrossRegionRoutingCommandOutput,
  GetCrossRegionRoutingCommand,
} from "./commands/GetCrossRegionRoutingCommand";
import {
  type GetCurrentMetricDataCommandInput,
  type GetCurrentMetricDataCommandOutput,
  GetCurrentMetricDataCommand,
} from "./commands/GetCurrentMetricDataCommand";
import {
  type GetCurrentUserDataCommandInput,
  type GetCurrentUserDataCommandOutput,
  GetCurrentUserDataCommand,
} from "./commands/GetCurrentUserDataCommand";
import {
  type GetEffectiveHoursOfOperationsCommandInput,
  type GetEffectiveHoursOfOperationsCommandOutput,
  GetEffectiveHoursOfOperationsCommand,
} from "./commands/GetEffectiveHoursOfOperationsCommand";
import {
  type GetEvaluationFormValidationCommandInput,
  type GetEvaluationFormValidationCommandOutput,
  GetEvaluationFormValidationCommand,
} from "./commands/GetEvaluationFormValidationCommand";
import {
  type GetFederationTokenCommandInput,
  type GetFederationTokenCommandOutput,
  GetFederationTokenCommand,
} from "./commands/GetFederationTokenCommand";
import {
  type GetFlowAssociationCommandInput,
  type GetFlowAssociationCommandOutput,
  GetFlowAssociationCommand,
} from "./commands/GetFlowAssociationCommand";
import {
  type GetMetricDataCommandInput,
  type GetMetricDataCommandOutput,
  GetMetricDataCommand,
} from "./commands/GetMetricDataCommand";
import {
  type GetMetricDataV2CommandInput,
  type GetMetricDataV2CommandOutput,
  GetMetricDataV2Command,
} from "./commands/GetMetricDataV2Command";
import {
  type GetPromptFileCommandInput,
  type GetPromptFileCommandOutput,
  GetPromptFileCommand,
} from "./commands/GetPromptFileCommand";
import {
  type GetTaskTemplateCommandInput,
  type GetTaskTemplateCommandOutput,
  GetTaskTemplateCommand,
} from "./commands/GetTaskTemplateCommand";
import {
  type GetTestCaseExecutionSummaryCommandInput,
  type GetTestCaseExecutionSummaryCommandOutput,
  GetTestCaseExecutionSummaryCommand,
} from "./commands/GetTestCaseExecutionSummaryCommand";
import {
  type GetTrafficDistributionCommandInput,
  type GetTrafficDistributionCommandOutput,
  GetTrafficDistributionCommand,
} from "./commands/GetTrafficDistributionCommand";
import {
  type ImportPhoneNumberCommandInput,
  type ImportPhoneNumberCommandOutput,
  ImportPhoneNumberCommand,
} from "./commands/ImportPhoneNumberCommand";
import {
  type ImportWorkspaceMediaCommandInput,
  type ImportWorkspaceMediaCommandOutput,
  ImportWorkspaceMediaCommand,
} from "./commands/ImportWorkspaceMediaCommand";
import {
  type ListAgentStatusesCommandInput,
  type ListAgentStatusesCommandOutput,
  ListAgentStatusesCommand,
} from "./commands/ListAgentStatusesCommand";
import {
  type ListAnalyticsDashboardsCommandInput,
  type ListAnalyticsDashboardsCommandOutput,
  ListAnalyticsDashboardsCommand,
} from "./commands/ListAnalyticsDashboardsCommand";
import {
  type ListAnalyticsDataAssociationsCommandInput,
  type ListAnalyticsDataAssociationsCommandOutput,
  ListAnalyticsDataAssociationsCommand,
} from "./commands/ListAnalyticsDataAssociationsCommand";
import {
  type ListAnalyticsDataLakeDataSetsCommandInput,
  type ListAnalyticsDataLakeDataSetsCommandOutput,
  ListAnalyticsDataLakeDataSetsCommand,
} from "./commands/ListAnalyticsDataLakeDataSetsCommand";
import {
  type ListAnalyticsWidgetsCommandInput,
  type ListAnalyticsWidgetsCommandOutput,
  ListAnalyticsWidgetsCommand,
} from "./commands/ListAnalyticsWidgetsCommand";
import {
  type ListApprovedOriginsCommandInput,
  type ListApprovedOriginsCommandOutput,
  ListApprovedOriginsCommand,
} from "./commands/ListApprovedOriginsCommand";
import {
  type ListAssociatedContactsCommandInput,
  type ListAssociatedContactsCommandOutput,
  ListAssociatedContactsCommand,
} from "./commands/ListAssociatedContactsCommand";
import {
  type ListAttachedFilesConfigurationsCommandInput,
  type ListAttachedFilesConfigurationsCommandOutput,
  ListAttachedFilesConfigurationsCommand,
} from "./commands/ListAttachedFilesConfigurationsCommand";
import {
  type ListAuthenticationProfilesCommandInput,
  type ListAuthenticationProfilesCommandOutput,
  ListAuthenticationProfilesCommand,
} from "./commands/ListAuthenticationProfilesCommand";
import { type ListBotsCommandInput, type ListBotsCommandOutput, ListBotsCommand } from "./commands/ListBotsCommand";
import {
  type ListChildHoursOfOperationsCommandInput,
  type ListChildHoursOfOperationsCommandOutput,
  ListChildHoursOfOperationsCommand,
} from "./commands/ListChildHoursOfOperationsCommand";
import {
  type ListContactEvaluationsCommandInput,
  type ListContactEvaluationsCommandOutput,
  ListContactEvaluationsCommand,
} from "./commands/ListContactEvaluationsCommand";
import {
  type ListContactFlowAliasesCommandInput,
  type ListContactFlowAliasesCommandOutput,
  ListContactFlowAliasesCommand,
} from "./commands/ListContactFlowAliasesCommand";
import {
  type ListContactFlowModuleAliasesCommandInput,
  type ListContactFlowModuleAliasesCommandOutput,
  ListContactFlowModuleAliasesCommand,
} from "./commands/ListContactFlowModuleAliasesCommand";
import {
  type ListContactFlowModulesCommandInput,
  type ListContactFlowModulesCommandOutput,
  ListContactFlowModulesCommand,
} from "./commands/ListContactFlowModulesCommand";
import {
  type ListContactFlowModuleVersionsCommandInput,
  type ListContactFlowModuleVersionsCommandOutput,
  ListContactFlowModuleVersionsCommand,
} from "./commands/ListContactFlowModuleVersionsCommand";
import {
  type ListContactFlowsCommandInput,
  type ListContactFlowsCommandOutput,
  ListContactFlowsCommand,
} from "./commands/ListContactFlowsCommand";
import {
  type ListContactFlowVersionsCommandInput,
  type ListContactFlowVersionsCommandOutput,
  ListContactFlowVersionsCommand,
} from "./commands/ListContactFlowVersionsCommand";
import {
  type ListContactReferencesCommandInput,
  type ListContactReferencesCommandOutput,
  ListContactReferencesCommand,
} from "./commands/ListContactReferencesCommand";
import {
  type ListDataTableAttributesCommandInput,
  type ListDataTableAttributesCommandOutput,
  ListDataTableAttributesCommand,
} from "./commands/ListDataTableAttributesCommand";
import {
  type ListDataTablePrimaryValuesCommandInput,
  type ListDataTablePrimaryValuesCommandOutput,
  ListDataTablePrimaryValuesCommand,
} from "./commands/ListDataTablePrimaryValuesCommand";
import {
  type ListDataTablesCommandInput,
  type ListDataTablesCommandOutput,
  ListDataTablesCommand,
} from "./commands/ListDataTablesCommand";
import {
  type ListDataTableValuesCommandInput,
  type ListDataTableValuesCommandOutput,
  ListDataTableValuesCommand,
} from "./commands/ListDataTableValuesCommand";
import {
  type ListDefaultVocabulariesCommandInput,
  type ListDefaultVocabulariesCommandOutput,
  ListDefaultVocabulariesCommand,
} from "./commands/ListDefaultVocabulariesCommand";
import {
  type ListEntitySecurityProfilesCommandInput,
  type ListEntitySecurityProfilesCommandOutput,
  ListEntitySecurityProfilesCommand,
} from "./commands/ListEntitySecurityProfilesCommand";
import {
  type ListEvaluationFormAIVersionsCommandInput,
  type ListEvaluationFormAIVersionsCommandOutput,
  ListEvaluationFormAIVersionsCommand,
} from "./commands/ListEvaluationFormAIVersionsCommand";
import {
  type ListEvaluationFormsCommandInput,
  type ListEvaluationFormsCommandOutput,
  ListEvaluationFormsCommand,
} from "./commands/ListEvaluationFormsCommand";
import {
  type ListEvaluationFormVersionsCommandInput,
  type ListEvaluationFormVersionsCommandOutput,
  ListEvaluationFormVersionsCommand,
} from "./commands/ListEvaluationFormVersionsCommand";
import {
  type ListExtractionDefinitionsCommandInput,
  type ListExtractionDefinitionsCommandOutput,
  ListExtractionDefinitionsCommand,
} from "./commands/ListExtractionDefinitionsCommand";
import {
  type ListFlowAssociationsCommandInput,
  type ListFlowAssociationsCommandOutput,
  ListFlowAssociationsCommand,
} from "./commands/ListFlowAssociationsCommand";
import {
  type ListHoursOfOperationOverridesCommandInput,
  type ListHoursOfOperationOverridesCommandOutput,
  ListHoursOfOperationOverridesCommand,
} from "./commands/ListHoursOfOperationOverridesCommand";
import {
  type ListHoursOfOperationsCommandInput,
  type ListHoursOfOperationsCommandOutput,
  ListHoursOfOperationsCommand,
} from "./commands/ListHoursOfOperationsCommand";
import {
  type ListInstanceAttributesCommandInput,
  type ListInstanceAttributesCommandOutput,
  ListInstanceAttributesCommand,
} from "./commands/ListInstanceAttributesCommand";
import {
  type ListInstancesCommandInput,
  type ListInstancesCommandOutput,
  ListInstancesCommand,
} from "./commands/ListInstancesCommand";
import {
  type ListInstanceStorageConfigsCommandInput,
  type ListInstanceStorageConfigsCommandOutput,
  ListInstanceStorageConfigsCommand,
} from "./commands/ListInstanceStorageConfigsCommand";
import {
  type ListIntegrationAssociationsCommandInput,
  type ListIntegrationAssociationsCommandOutput,
  ListIntegrationAssociationsCommand,
} from "./commands/ListIntegrationAssociationsCommand";
import {
  type ListLambdaFunctionsCommandInput,
  type ListLambdaFunctionsCommandOutput,
  ListLambdaFunctionsCommand,
} from "./commands/ListLambdaFunctionsCommand";
import {
  type ListLexBotsCommandInput,
  type ListLexBotsCommandOutput,
  ListLexBotsCommand,
} from "./commands/ListLexBotsCommand";
import {
  type ListMetricsCommandInput,
  type ListMetricsCommandOutput,
  ListMetricsCommand,
} from "./commands/ListMetricsCommand";
import {
  type ListNotificationsCommandInput,
  type ListNotificationsCommandOutput,
  ListNotificationsCommand,
} from "./commands/ListNotificationsCommand";
import {
  type ListPhoneNumbersCommandInput,
  type ListPhoneNumbersCommandOutput,
  ListPhoneNumbersCommand,
} from "./commands/ListPhoneNumbersCommand";
import {
  type ListPhoneNumbersV2CommandInput,
  type ListPhoneNumbersV2CommandOutput,
  ListPhoneNumbersV2Command,
} from "./commands/ListPhoneNumbersV2Command";
import {
  type ListPredefinedAttributesCommandInput,
  type ListPredefinedAttributesCommandOutput,
  ListPredefinedAttributesCommand,
} from "./commands/ListPredefinedAttributesCommand";
import {
  type ListPromptsCommandInput,
  type ListPromptsCommandOutput,
  ListPromptsCommand,
} from "./commands/ListPromptsCommand";
import {
  type ListQueueEmailAddressesCommandInput,
  type ListQueueEmailAddressesCommandOutput,
  ListQueueEmailAddressesCommand,
} from "./commands/ListQueueEmailAddressesCommand";
import {
  type ListQueueQuickConnectsCommandInput,
  type ListQueueQuickConnectsCommandOutput,
  ListQueueQuickConnectsCommand,
} from "./commands/ListQueueQuickConnectsCommand";
import {
  type ListQueuesCommandInput,
  type ListQueuesCommandOutput,
  ListQueuesCommand,
} from "./commands/ListQueuesCommand";
import {
  type ListQuickConnectsCommandInput,
  type ListQuickConnectsCommandOutput,
  ListQuickConnectsCommand,
} from "./commands/ListQuickConnectsCommand";
import {
  type ListRealtimeContactAnalysisSegmentsV2CommandInput,
  type ListRealtimeContactAnalysisSegmentsV2CommandOutput,
  ListRealtimeContactAnalysisSegmentsV2Command,
} from "./commands/ListRealtimeContactAnalysisSegmentsV2Command";
import {
  type ListReplicationFindingsCommandInput,
  type ListReplicationFindingsCommandOutput,
  ListReplicationFindingsCommand,
} from "./commands/ListReplicationFindingsCommand";
import {
  type ListRoutingProfileManualAssignmentQueuesCommandInput,
  type ListRoutingProfileManualAssignmentQueuesCommandOutput,
  ListRoutingProfileManualAssignmentQueuesCommand,
} from "./commands/ListRoutingProfileManualAssignmentQueuesCommand";
import {
  type ListRoutingProfileQueuesCommandInput,
  type ListRoutingProfileQueuesCommandOutput,
  ListRoutingProfileQueuesCommand,
} from "./commands/ListRoutingProfileQueuesCommand";
import {
  type ListRoutingProfilesCommandInput,
  type ListRoutingProfilesCommandOutput,
  ListRoutingProfilesCommand,
} from "./commands/ListRoutingProfilesCommand";
import { type ListRulesCommandInput, type ListRulesCommandOutput, ListRulesCommand } from "./commands/ListRulesCommand";
import {
  type ListSecurityKeysCommandInput,
  type ListSecurityKeysCommandOutput,
  ListSecurityKeysCommand,
} from "./commands/ListSecurityKeysCommand";
import {
  type ListSecurityProfileAIAgentsCommandInput,
  type ListSecurityProfileAIAgentsCommandOutput,
  ListSecurityProfileAIAgentsCommand,
} from "./commands/ListSecurityProfileAIAgentsCommand";
import {
  type ListSecurityProfileApplicationsCommandInput,
  type ListSecurityProfileApplicationsCommandOutput,
  ListSecurityProfileApplicationsCommand,
} from "./commands/ListSecurityProfileApplicationsCommand";
import {
  type ListSecurityProfileFlowModulesCommandInput,
  type ListSecurityProfileFlowModulesCommandOutput,
  ListSecurityProfileFlowModulesCommand,
} from "./commands/ListSecurityProfileFlowModulesCommand";
import {
  type ListSecurityProfilePermissionsCommandInput,
  type ListSecurityProfilePermissionsCommandOutput,
  ListSecurityProfilePermissionsCommand,
} from "./commands/ListSecurityProfilePermissionsCommand";
import {
  type ListSecurityProfilesCommandInput,
  type ListSecurityProfilesCommandOutput,
  ListSecurityProfilesCommand,
} from "./commands/ListSecurityProfilesCommand";
import {
  type ListTagsForResourceCommandInput,
  type ListTagsForResourceCommandOutput,
  ListTagsForResourceCommand,
} from "./commands/ListTagsForResourceCommand";
import {
  type ListTaskTemplatesCommandInput,
  type ListTaskTemplatesCommandOutput,
  ListTaskTemplatesCommand,
} from "./commands/ListTaskTemplatesCommand";
import {
  type ListTestCaseExecutionRecordsCommandInput,
  type ListTestCaseExecutionRecordsCommandOutput,
  ListTestCaseExecutionRecordsCommand,
} from "./commands/ListTestCaseExecutionRecordsCommand";
import {
  type ListTestCaseExecutionsCommandInput,
  type ListTestCaseExecutionsCommandOutput,
  ListTestCaseExecutionsCommand,
} from "./commands/ListTestCaseExecutionsCommand";
import {
  type ListTestCasesCommandInput,
  type ListTestCasesCommandOutput,
  ListTestCasesCommand,
} from "./commands/ListTestCasesCommand";
import {
  type ListTrafficDistributionGroupsCommandInput,
  type ListTrafficDistributionGroupsCommandOutput,
  ListTrafficDistributionGroupsCommand,
} from "./commands/ListTrafficDistributionGroupsCommand";
import {
  type ListTrafficDistributionGroupUsersCommandInput,
  type ListTrafficDistributionGroupUsersCommandOutput,
  ListTrafficDistributionGroupUsersCommand,
} from "./commands/ListTrafficDistributionGroupUsersCommand";
import {
  type ListUseCasesCommandInput,
  type ListUseCasesCommandOutput,
  ListUseCasesCommand,
} from "./commands/ListUseCasesCommand";
import {
  type ListUserHierarchyGroupsCommandInput,
  type ListUserHierarchyGroupsCommandOutput,
  ListUserHierarchyGroupsCommand,
} from "./commands/ListUserHierarchyGroupsCommand";
import {
  type ListUserNotificationsCommandInput,
  type ListUserNotificationsCommandOutput,
  ListUserNotificationsCommand,
} from "./commands/ListUserNotificationsCommand";
import {
  type ListUserProficienciesCommandInput,
  type ListUserProficienciesCommandOutput,
  ListUserProficienciesCommand,
} from "./commands/ListUserProficienciesCommand";
import { type ListUsersCommandInput, type ListUsersCommandOutput, ListUsersCommand } from "./commands/ListUsersCommand";
import { type ListViewsCommandInput, type ListViewsCommandOutput, ListViewsCommand } from "./commands/ListViewsCommand";
import {
  type ListViewVersionsCommandInput,
  type ListViewVersionsCommandOutput,
  ListViewVersionsCommand,
} from "./commands/ListViewVersionsCommand";
import {
  type ListWorkspaceMediaCommandInput,
  type ListWorkspaceMediaCommandOutput,
  ListWorkspaceMediaCommand,
} from "./commands/ListWorkspaceMediaCommand";
import {
  type ListWorkspacePagesCommandInput,
  type ListWorkspacePagesCommandOutput,
  ListWorkspacePagesCommand,
} from "./commands/ListWorkspacePagesCommand";
import {
  type ListWorkspacesCommandInput,
  type ListWorkspacesCommandOutput,
  ListWorkspacesCommand,
} from "./commands/ListWorkspacesCommand";
import {
  type MonitorContactCommandInput,
  type MonitorContactCommandOutput,
  MonitorContactCommand,
} from "./commands/MonitorContactCommand";
import {
  type PauseContactCommandInput,
  type PauseContactCommandOutput,
  PauseContactCommand,
} from "./commands/PauseContactCommand";
import {
  type PutUserStatusCommandInput,
  type PutUserStatusCommandOutput,
  PutUserStatusCommand,
} from "./commands/PutUserStatusCommand";
import {
  type ReleasePhoneNumberCommandInput,
  type ReleasePhoneNumberCommandOutput,
  ReleasePhoneNumberCommand,
} from "./commands/ReleasePhoneNumberCommand";
import {
  type ReplicateInstanceCommandInput,
  type ReplicateInstanceCommandOutput,
  ReplicateInstanceCommand,
} from "./commands/ReplicateInstanceCommand";
import {
  type ResumeContactCommandInput,
  type ResumeContactCommandOutput,
  ResumeContactCommand,
} from "./commands/ResumeContactCommand";
import {
  type ResumeContactRecordingCommandInput,
  type ResumeContactRecordingCommandOutput,
  ResumeContactRecordingCommand,
} from "./commands/ResumeContactRecordingCommand";
import {
  type SearchAgentStatusesCommandInput,
  type SearchAgentStatusesCommandOutput,
  SearchAgentStatusesCommand,
} from "./commands/SearchAgentStatusesCommand";
import {
  type SearchAnalyticsDashboardsCommandInput,
  type SearchAnalyticsDashboardsCommandOutput,
  SearchAnalyticsDashboardsCommand,
} from "./commands/SearchAnalyticsDashboardsCommand";
import {
  type SearchAnalyticsWidgetsCommandInput,
  type SearchAnalyticsWidgetsCommandOutput,
  SearchAnalyticsWidgetsCommand,
} from "./commands/SearchAnalyticsWidgetsCommand";
import {
  type SearchAvailablePhoneNumbersCommandInput,
  type SearchAvailablePhoneNumbersCommandOutput,
  SearchAvailablePhoneNumbersCommand,
} from "./commands/SearchAvailablePhoneNumbersCommand";
import {
  type SearchContactEvaluationsCommandInput,
  type SearchContactEvaluationsCommandOutput,
  SearchContactEvaluationsCommand,
} from "./commands/SearchContactEvaluationsCommand";
import {
  type SearchContactFlowModulesCommandInput,
  type SearchContactFlowModulesCommandOutput,
  SearchContactFlowModulesCommand,
} from "./commands/SearchContactFlowModulesCommand";
import {
  type SearchContactFlowsCommandInput,
  type SearchContactFlowsCommandOutput,
  SearchContactFlowsCommand,
} from "./commands/SearchContactFlowsCommand";
import {
  type SearchContactsCommandInput,
  type SearchContactsCommandOutput,
  SearchContactsCommand,
} from "./commands/SearchContactsCommand";
import {
  type SearchDataTablesCommandInput,
  type SearchDataTablesCommandOutput,
  SearchDataTablesCommand,
} from "./commands/SearchDataTablesCommand";
import {
  type SearchEmailAddressesCommandInput,
  type SearchEmailAddressesCommandOutput,
  SearchEmailAddressesCommand,
} from "./commands/SearchEmailAddressesCommand";
import {
  type SearchEvaluationFormsCommandInput,
  type SearchEvaluationFormsCommandOutput,
  SearchEvaluationFormsCommand,
} from "./commands/SearchEvaluationFormsCommand";
import {
  type SearchHoursOfOperationOverridesCommandInput,
  type SearchHoursOfOperationOverridesCommandOutput,
  SearchHoursOfOperationOverridesCommand,
} from "./commands/SearchHoursOfOperationOverridesCommand";
import {
  type SearchHoursOfOperationsCommandInput,
  type SearchHoursOfOperationsCommandOutput,
  SearchHoursOfOperationsCommand,
} from "./commands/SearchHoursOfOperationsCommand";
import {
  type SearchMetricsCommandInput,
  type SearchMetricsCommandOutput,
  SearchMetricsCommand,
} from "./commands/SearchMetricsCommand";
import {
  type SearchNotificationsCommandInput,
  type SearchNotificationsCommandOutput,
  SearchNotificationsCommand,
} from "./commands/SearchNotificationsCommand";
import {
  type SearchPredefinedAttributesCommandInput,
  type SearchPredefinedAttributesCommandOutput,
  SearchPredefinedAttributesCommand,
} from "./commands/SearchPredefinedAttributesCommand";
import {
  type SearchPromptsCommandInput,
  type SearchPromptsCommandOutput,
  SearchPromptsCommand,
} from "./commands/SearchPromptsCommand";
import {
  type SearchQueuesCommandInput,
  type SearchQueuesCommandOutput,
  SearchQueuesCommand,
} from "./commands/SearchQueuesCommand";
import {
  type SearchQuickConnectsCommandInput,
  type SearchQuickConnectsCommandOutput,
  SearchQuickConnectsCommand,
} from "./commands/SearchQuickConnectsCommand";
import {
  type SearchResourceTagsCommandInput,
  type SearchResourceTagsCommandOutput,
  SearchResourceTagsCommand,
} from "./commands/SearchResourceTagsCommand";
import {
  type SearchRoutingProfilesCommandInput,
  type SearchRoutingProfilesCommandOutput,
  SearchRoutingProfilesCommand,
} from "./commands/SearchRoutingProfilesCommand";
import {
  type SearchRulesCommandInput,
  type SearchRulesCommandOutput,
  SearchRulesCommand,
} from "./commands/SearchRulesCommand";
import {
  type SearchSecurityProfilesCommandInput,
  type SearchSecurityProfilesCommandOutput,
  SearchSecurityProfilesCommand,
} from "./commands/SearchSecurityProfilesCommand";
import {
  type SearchTaskTemplatesCommandInput,
  type SearchTaskTemplatesCommandOutput,
  SearchTaskTemplatesCommand,
} from "./commands/SearchTaskTemplatesCommand";
import {
  type SearchTestCasesCommandInput,
  type SearchTestCasesCommandOutput,
  SearchTestCasesCommand,
} from "./commands/SearchTestCasesCommand";
import {
  type SearchUserHierarchyGroupsCommandInput,
  type SearchUserHierarchyGroupsCommandOutput,
  SearchUserHierarchyGroupsCommand,
} from "./commands/SearchUserHierarchyGroupsCommand";
import {
  type SearchUsersCommandInput,
  type SearchUsersCommandOutput,
  SearchUsersCommand,
} from "./commands/SearchUsersCommand";
import {
  type SearchViewsCommandInput,
  type SearchViewsCommandOutput,
  SearchViewsCommand,
} from "./commands/SearchViewsCommand";
import {
  type SearchVocabulariesCommandInput,
  type SearchVocabulariesCommandOutput,
  SearchVocabulariesCommand,
} from "./commands/SearchVocabulariesCommand";
import {
  type SearchWorkspaceAssociationsCommandInput,
  type SearchWorkspaceAssociationsCommandOutput,
  SearchWorkspaceAssociationsCommand,
} from "./commands/SearchWorkspaceAssociationsCommand";
import {
  type SearchWorkspacesCommandInput,
  type SearchWorkspacesCommandOutput,
  SearchWorkspacesCommand,
} from "./commands/SearchWorkspacesCommand";
import {
  type SendChatIntegrationEventCommandInput,
  type SendChatIntegrationEventCommandOutput,
  SendChatIntegrationEventCommand,
} from "./commands/SendChatIntegrationEventCommand";
import {
  type SendOutboundEmailCommandInput,
  type SendOutboundEmailCommandOutput,
  SendOutboundEmailCommand,
} from "./commands/SendOutboundEmailCommand";
import {
  type SendOutboundWebNotificationCommandInput,
  type SendOutboundWebNotificationCommandOutput,
  SendOutboundWebNotificationCommand,
} from "./commands/SendOutboundWebNotificationCommand";
import {
  type StartAssistantContactCommandInput,
  type StartAssistantContactCommandOutput,
  StartAssistantContactCommand,
} from "./commands/StartAssistantContactCommand";
import {
  type StartAttachedFileUploadCommandInput,
  type StartAttachedFileUploadCommandOutput,
  StartAttachedFileUploadCommand,
} from "./commands/StartAttachedFileUploadCommand";
import {
  type StartChatContactCommandInput,
  type StartChatContactCommandOutput,
  StartChatContactCommand,
} from "./commands/StartChatContactCommand";
import {
  type StartContactConversationalAnalyticsJobCommandInput,
  type StartContactConversationalAnalyticsJobCommandOutput,
  StartContactConversationalAnalyticsJobCommand,
} from "./commands/StartContactConversationalAnalyticsJobCommand";
import {
  type StartContactEvaluationCommandInput,
  type StartContactEvaluationCommandOutput,
  StartContactEvaluationCommand,
} from "./commands/StartContactEvaluationCommand";
import {
  type StartContactMediaProcessingCommandInput,
  type StartContactMediaProcessingCommandOutput,
  StartContactMediaProcessingCommand,
} from "./commands/StartContactMediaProcessingCommand";
import {
  type StartContactRecordingCommandInput,
  type StartContactRecordingCommandOutput,
  StartContactRecordingCommand,
} from "./commands/StartContactRecordingCommand";
import {
  type StartContactStreamingCommandInput,
  type StartContactStreamingCommandOutput,
  StartContactStreamingCommand,
} from "./commands/StartContactStreamingCommand";
import {
  type StartEmailContactCommandInput,
  type StartEmailContactCommandOutput,
  StartEmailContactCommand,
} from "./commands/StartEmailContactCommand";
import {
  type StartEvaluationFormValidationCommandInput,
  type StartEvaluationFormValidationCommandOutput,
  StartEvaluationFormValidationCommand,
} from "./commands/StartEvaluationFormValidationCommand";
import {
  type StartOutboundChatContactCommandInput,
  type StartOutboundChatContactCommandOutput,
  StartOutboundChatContactCommand,
} from "./commands/StartOutboundChatContactCommand";
import {
  type StartOutboundEmailContactCommandInput,
  type StartOutboundEmailContactCommandOutput,
  StartOutboundEmailContactCommand,
} from "./commands/StartOutboundEmailContactCommand";
import {
  type StartOutboundVoiceContactCommandInput,
  type StartOutboundVoiceContactCommandOutput,
  StartOutboundVoiceContactCommand,
} from "./commands/StartOutboundVoiceContactCommand";
import {
  type StartScreenSharingCommandInput,
  type StartScreenSharingCommandOutput,
  StartScreenSharingCommand,
} from "./commands/StartScreenSharingCommand";
import {
  type StartTaskContactCommandInput,
  type StartTaskContactCommandOutput,
  StartTaskContactCommand,
} from "./commands/StartTaskContactCommand";
import {
  type StartTestCaseExecutionCommandInput,
  type StartTestCaseExecutionCommandOutput,
  StartTestCaseExecutionCommand,
} from "./commands/StartTestCaseExecutionCommand";
import {
  type StartWebRTCContactCommandInput,
  type StartWebRTCContactCommandOutput,
  StartWebRTCContactCommand,
} from "./commands/StartWebRTCContactCommand";
import {
  type StopContactCommandInput,
  type StopContactCommandOutput,
  StopContactCommand,
} from "./commands/StopContactCommand";
import {
  type StopContactMediaProcessingCommandInput,
  type StopContactMediaProcessingCommandOutput,
  StopContactMediaProcessingCommand,
} from "./commands/StopContactMediaProcessingCommand";
import {
  type StopContactRecordingCommandInput,
  type StopContactRecordingCommandOutput,
  StopContactRecordingCommand,
} from "./commands/StopContactRecordingCommand";
import {
  type StopContactStreamingCommandInput,
  type StopContactStreamingCommandOutput,
  StopContactStreamingCommand,
} from "./commands/StopContactStreamingCommand";
import {
  type StopTestCaseExecutionCommandInput,
  type StopTestCaseExecutionCommandOutput,
  StopTestCaseExecutionCommand,
} from "./commands/StopTestCaseExecutionCommand";
import {
  type SubmitContactEvaluationCommandInput,
  type SubmitContactEvaluationCommandOutput,
  SubmitContactEvaluationCommand,
} from "./commands/SubmitContactEvaluationCommand";
import {
  type SuspendContactRecordingCommandInput,
  type SuspendContactRecordingCommandOutput,
  SuspendContactRecordingCommand,
} from "./commands/SuspendContactRecordingCommand";
import {
  type TagContactCommandInput,
  type TagContactCommandOutput,
  TagContactCommand,
} from "./commands/TagContactCommand";
import {
  type TagResourceCommandInput,
  type TagResourceCommandOutput,
  TagResourceCommand,
} from "./commands/TagResourceCommand";
import {
  type TransferContactCommandInput,
  type TransferContactCommandOutput,
  TransferContactCommand,
} from "./commands/TransferContactCommand";
import {
  type UntagContactCommandInput,
  type UntagContactCommandOutput,
  UntagContactCommand,
} from "./commands/UntagContactCommand";
import {
  type UntagResourceCommandInput,
  type UntagResourceCommandOutput,
  UntagResourceCommand,
} from "./commands/UntagResourceCommand";
import {
  type UpdateAgentStatusCommandInput,
  type UpdateAgentStatusCommandOutput,
  UpdateAgentStatusCommand,
} from "./commands/UpdateAgentStatusCommand";
import {
  type UpdateAnalyticsDashboardContentCommandInput,
  type UpdateAnalyticsDashboardContentCommandOutput,
  UpdateAnalyticsDashboardContentCommand,
} from "./commands/UpdateAnalyticsDashboardContentCommand";
import {
  type UpdateAnalyticsDashboardMetadataCommandInput,
  type UpdateAnalyticsDashboardMetadataCommandOutput,
  UpdateAnalyticsDashboardMetadataCommand,
} from "./commands/UpdateAnalyticsDashboardMetadataCommand";
import {
  type UpdateAnalyticsWidgetContentCommandInput,
  type UpdateAnalyticsWidgetContentCommandOutput,
  UpdateAnalyticsWidgetContentCommand,
} from "./commands/UpdateAnalyticsWidgetContentCommand";
import {
  type UpdateAnalyticsWidgetMetadataCommandInput,
  type UpdateAnalyticsWidgetMetadataCommandOutput,
  UpdateAnalyticsWidgetMetadataCommand,
} from "./commands/UpdateAnalyticsWidgetMetadataCommand";
import {
  type UpdateAttachedFilesConfigurationCommandInput,
  type UpdateAttachedFilesConfigurationCommandOutput,
  UpdateAttachedFilesConfigurationCommand,
} from "./commands/UpdateAttachedFilesConfigurationCommand";
import {
  type UpdateAuthenticationProfileCommandInput,
  type UpdateAuthenticationProfileCommandOutput,
  UpdateAuthenticationProfileCommand,
} from "./commands/UpdateAuthenticationProfileCommand";
import {
  type UpdateContactAttributesCommandInput,
  type UpdateContactAttributesCommandOutput,
  UpdateContactAttributesCommand,
} from "./commands/UpdateContactAttributesCommand";
import {
  type UpdateContactCommandInput,
  type UpdateContactCommandOutput,
  UpdateContactCommand,
} from "./commands/UpdateContactCommand";
import {
  type UpdateContactEvaluationCommandInput,
  type UpdateContactEvaluationCommandOutput,
  UpdateContactEvaluationCommand,
} from "./commands/UpdateContactEvaluationCommand";
import {
  type UpdateContactFlowAliasCommandInput,
  type UpdateContactFlowAliasCommandOutput,
  UpdateContactFlowAliasCommand,
} from "./commands/UpdateContactFlowAliasCommand";
import {
  type UpdateContactFlowContentCommandInput,
  type UpdateContactFlowContentCommandOutput,
  UpdateContactFlowContentCommand,
} from "./commands/UpdateContactFlowContentCommand";
import {
  type UpdateContactFlowMetadataCommandInput,
  type UpdateContactFlowMetadataCommandOutput,
  UpdateContactFlowMetadataCommand,
} from "./commands/UpdateContactFlowMetadataCommand";
import {
  type UpdateContactFlowModuleAliasCommandInput,
  type UpdateContactFlowModuleAliasCommandOutput,
  UpdateContactFlowModuleAliasCommand,
} from "./commands/UpdateContactFlowModuleAliasCommand";
import {
  type UpdateContactFlowModuleContentCommandInput,
  type UpdateContactFlowModuleContentCommandOutput,
  UpdateContactFlowModuleContentCommand,
} from "./commands/UpdateContactFlowModuleContentCommand";
import {
  type UpdateContactFlowModuleMetadataCommandInput,
  type UpdateContactFlowModuleMetadataCommandOutput,
  UpdateContactFlowModuleMetadataCommand,
} from "./commands/UpdateContactFlowModuleMetadataCommand";
import {
  type UpdateContactFlowNameCommandInput,
  type UpdateContactFlowNameCommandOutput,
  UpdateContactFlowNameCommand,
} from "./commands/UpdateContactFlowNameCommand";
import {
  type UpdateContactRoutingDataCommandInput,
  type UpdateContactRoutingDataCommandOutput,
  UpdateContactRoutingDataCommand,
} from "./commands/UpdateContactRoutingDataCommand";
import {
  type UpdateContactScheduleCommandInput,
  type UpdateContactScheduleCommandOutput,
  UpdateContactScheduleCommand,
} from "./commands/UpdateContactScheduleCommand";
import {
  type UpdateContactTaskTemplateCommandInput,
  type UpdateContactTaskTemplateCommandOutput,
  UpdateContactTaskTemplateCommand,
} from "./commands/UpdateContactTaskTemplateCommand";
import {
  type UpdateCrossRegionRoutingCommandInput,
  type UpdateCrossRegionRoutingCommandOutput,
  UpdateCrossRegionRoutingCommand,
} from "./commands/UpdateCrossRegionRoutingCommand";
import {
  type UpdateDataTableAttributeCommandInput,
  type UpdateDataTableAttributeCommandOutput,
  UpdateDataTableAttributeCommand,
} from "./commands/UpdateDataTableAttributeCommand";
import {
  type UpdateDataTableMetadataCommandInput,
  type UpdateDataTableMetadataCommandOutput,
  UpdateDataTableMetadataCommand,
} from "./commands/UpdateDataTableMetadataCommand";
import {
  type UpdateDataTablePrimaryValuesCommandInput,
  type UpdateDataTablePrimaryValuesCommandOutput,
  UpdateDataTablePrimaryValuesCommand,
} from "./commands/UpdateDataTablePrimaryValuesCommand";
import {
  type UpdateEmailAddressMetadataCommandInput,
  type UpdateEmailAddressMetadataCommandOutput,
  UpdateEmailAddressMetadataCommand,
} from "./commands/UpdateEmailAddressMetadataCommand";
import {
  type UpdateEvaluationFormCommandInput,
  type UpdateEvaluationFormCommandOutput,
  UpdateEvaluationFormCommand,
} from "./commands/UpdateEvaluationFormCommand";
import {
  type UpdateExtractionDefinitionCommandInput,
  type UpdateExtractionDefinitionCommandOutput,
  UpdateExtractionDefinitionCommand,
} from "./commands/UpdateExtractionDefinitionCommand";
import {
  type UpdateHoursOfOperationCommandInput,
  type UpdateHoursOfOperationCommandOutput,
  UpdateHoursOfOperationCommand,
} from "./commands/UpdateHoursOfOperationCommand";
import {
  type UpdateHoursOfOperationOverrideCommandInput,
  type UpdateHoursOfOperationOverrideCommandOutput,
  UpdateHoursOfOperationOverrideCommand,
} from "./commands/UpdateHoursOfOperationOverrideCommand";
import {
  type UpdateInstanceAttributeCommandInput,
  type UpdateInstanceAttributeCommandOutput,
  UpdateInstanceAttributeCommand,
} from "./commands/UpdateInstanceAttributeCommand";
import {
  type UpdateInstanceStorageConfigCommandInput,
  type UpdateInstanceStorageConfigCommandOutput,
  UpdateInstanceStorageConfigCommand,
} from "./commands/UpdateInstanceStorageConfigCommand";
import {
  type UpdateMetricContentCommandInput,
  type UpdateMetricContentCommandOutput,
  UpdateMetricContentCommand,
} from "./commands/UpdateMetricContentCommand";
import {
  type UpdateMetricMetadataCommandInput,
  type UpdateMetricMetadataCommandOutput,
  UpdateMetricMetadataCommand,
} from "./commands/UpdateMetricMetadataCommand";
import {
  type UpdateNotificationContentCommandInput,
  type UpdateNotificationContentCommandOutput,
  UpdateNotificationContentCommand,
} from "./commands/UpdateNotificationContentCommand";
import {
  type UpdateOutboundEmailContactMessageCommandInput,
  type UpdateOutboundEmailContactMessageCommandOutput,
  UpdateOutboundEmailContactMessageCommand,
} from "./commands/UpdateOutboundEmailContactMessageCommand";
import {
  type UpdateParticipantAuthenticationCommandInput,
  type UpdateParticipantAuthenticationCommandOutput,
  UpdateParticipantAuthenticationCommand,
} from "./commands/UpdateParticipantAuthenticationCommand";
import {
  type UpdateParticipantRoleConfigCommandInput,
  type UpdateParticipantRoleConfigCommandOutput,
  UpdateParticipantRoleConfigCommand,
} from "./commands/UpdateParticipantRoleConfigCommand";
import {
  type UpdatePhoneNumberCommandInput,
  type UpdatePhoneNumberCommandOutput,
  UpdatePhoneNumberCommand,
} from "./commands/UpdatePhoneNumberCommand";
import {
  type UpdatePhoneNumberMetadataCommandInput,
  type UpdatePhoneNumberMetadataCommandOutput,
  UpdatePhoneNumberMetadataCommand,
} from "./commands/UpdatePhoneNumberMetadataCommand";
import {
  type UpdatePredefinedAttributeCommandInput,
  type UpdatePredefinedAttributeCommandOutput,
  UpdatePredefinedAttributeCommand,
} from "./commands/UpdatePredefinedAttributeCommand";
import {
  type UpdatePromptCommandInput,
  type UpdatePromptCommandOutput,
  UpdatePromptCommand,
} from "./commands/UpdatePromptCommand";
import {
  type UpdateQueueHoursOfOperationCommandInput,
  type UpdateQueueHoursOfOperationCommandOutput,
  UpdateQueueHoursOfOperationCommand,
} from "./commands/UpdateQueueHoursOfOperationCommand";
import {
  type UpdateQueueMaxContactsCommandInput,
  type UpdateQueueMaxContactsCommandOutput,
  UpdateQueueMaxContactsCommand,
} from "./commands/UpdateQueueMaxContactsCommand";
import {
  type UpdateQueueNameCommandInput,
  type UpdateQueueNameCommandOutput,
  UpdateQueueNameCommand,
} from "./commands/UpdateQueueNameCommand";
import {
  type UpdateQueueOutboundCallerConfigCommandInput,
  type UpdateQueueOutboundCallerConfigCommandOutput,
  UpdateQueueOutboundCallerConfigCommand,
} from "./commands/UpdateQueueOutboundCallerConfigCommand";
import {
  type UpdateQueueOutboundEmailConfigCommandInput,
  type UpdateQueueOutboundEmailConfigCommandOutput,
  UpdateQueueOutboundEmailConfigCommand,
} from "./commands/UpdateQueueOutboundEmailConfigCommand";
import {
  type UpdateQueueStatusCommandInput,
  type UpdateQueueStatusCommandOutput,
  UpdateQueueStatusCommand,
} from "./commands/UpdateQueueStatusCommand";
import {
  type UpdateQuickConnectConfigCommandInput,
  type UpdateQuickConnectConfigCommandOutput,
  UpdateQuickConnectConfigCommand,
} from "./commands/UpdateQuickConnectConfigCommand";
import {
  type UpdateQuickConnectNameCommandInput,
  type UpdateQuickConnectNameCommandOutput,
  UpdateQuickConnectNameCommand,
} from "./commands/UpdateQuickConnectNameCommand";
import {
  type UpdateRoutingProfileAgentAvailabilityTimerCommandInput,
  type UpdateRoutingProfileAgentAvailabilityTimerCommandOutput,
  UpdateRoutingProfileAgentAvailabilityTimerCommand,
} from "./commands/UpdateRoutingProfileAgentAvailabilityTimerCommand";
import {
  type UpdateRoutingProfileConcurrencyCommandInput,
  type UpdateRoutingProfileConcurrencyCommandOutput,
  UpdateRoutingProfileConcurrencyCommand,
} from "./commands/UpdateRoutingProfileConcurrencyCommand";
import {
  type UpdateRoutingProfileDefaultOutboundQueueCommandInput,
  type UpdateRoutingProfileDefaultOutboundQueueCommandOutput,
  UpdateRoutingProfileDefaultOutboundQueueCommand,
} from "./commands/UpdateRoutingProfileDefaultOutboundQueueCommand";
import {
  type UpdateRoutingProfileNameCommandInput,
  type UpdateRoutingProfileNameCommandOutput,
  UpdateRoutingProfileNameCommand,
} from "./commands/UpdateRoutingProfileNameCommand";
import {
  type UpdateRoutingProfileQueuesCommandInput,
  type UpdateRoutingProfileQueuesCommandOutput,
  UpdateRoutingProfileQueuesCommand,
} from "./commands/UpdateRoutingProfileQueuesCommand";
import {
  type UpdateRuleCommandInput,
  type UpdateRuleCommandOutput,
  UpdateRuleCommand,
} from "./commands/UpdateRuleCommand";
import {
  type UpdateSecurityProfileCommandInput,
  type UpdateSecurityProfileCommandOutput,
  UpdateSecurityProfileCommand,
} from "./commands/UpdateSecurityProfileCommand";
import {
  type UpdateTaskTemplateCommandInput,
  type UpdateTaskTemplateCommandOutput,
  UpdateTaskTemplateCommand,
} from "./commands/UpdateTaskTemplateCommand";
import {
  type UpdateTestCaseCommandInput,
  type UpdateTestCaseCommandOutput,
  UpdateTestCaseCommand,
} from "./commands/UpdateTestCaseCommand";
import {
  type UpdateTrafficDistributionCommandInput,
  type UpdateTrafficDistributionCommandOutput,
  UpdateTrafficDistributionCommand,
} from "./commands/UpdateTrafficDistributionCommand";
import {
  type UpdateUserConfigCommandInput,
  type UpdateUserConfigCommandOutput,
  UpdateUserConfigCommand,
} from "./commands/UpdateUserConfigCommand";
import {
  type UpdateUserHierarchyCommandInput,
  type UpdateUserHierarchyCommandOutput,
  UpdateUserHierarchyCommand,
} from "./commands/UpdateUserHierarchyCommand";
import {
  type UpdateUserHierarchyGroupNameCommandInput,
  type UpdateUserHierarchyGroupNameCommandOutput,
  UpdateUserHierarchyGroupNameCommand,
} from "./commands/UpdateUserHierarchyGroupNameCommand";
import {
  type UpdateUserHierarchyStructureCommandInput,
  type UpdateUserHierarchyStructureCommandOutput,
  UpdateUserHierarchyStructureCommand,
} from "./commands/UpdateUserHierarchyStructureCommand";
import {
  type UpdateUserIdentityInfoCommandInput,
  type UpdateUserIdentityInfoCommandOutput,
  UpdateUserIdentityInfoCommand,
} from "./commands/UpdateUserIdentityInfoCommand";
import {
  type UpdateUserNotificationStatusCommandInput,
  type UpdateUserNotificationStatusCommandOutput,
  UpdateUserNotificationStatusCommand,
} from "./commands/UpdateUserNotificationStatusCommand";
import {
  type UpdateUserPhoneConfigCommandInput,
  type UpdateUserPhoneConfigCommandOutput,
  UpdateUserPhoneConfigCommand,
} from "./commands/UpdateUserPhoneConfigCommand";
import {
  type UpdateUserProficienciesCommandInput,
  type UpdateUserProficienciesCommandOutput,
  UpdateUserProficienciesCommand,
} from "./commands/UpdateUserProficienciesCommand";
import {
  type UpdateUserRoutingProfileCommandInput,
  type UpdateUserRoutingProfileCommandOutput,
  UpdateUserRoutingProfileCommand,
} from "./commands/UpdateUserRoutingProfileCommand";
import {
  type UpdateUserSecurityProfilesCommandInput,
  type UpdateUserSecurityProfilesCommandOutput,
  UpdateUserSecurityProfilesCommand,
} from "./commands/UpdateUserSecurityProfilesCommand";
import {
  type UpdateViewContentCommandInput,
  type UpdateViewContentCommandOutput,
  UpdateViewContentCommand,
} from "./commands/UpdateViewContentCommand";
import {
  type UpdateViewMetadataCommandInput,
  type UpdateViewMetadataCommandOutput,
  UpdateViewMetadataCommand,
} from "./commands/UpdateViewMetadataCommand";
import {
  type UpdateWorkspaceMetadataCommandInput,
  type UpdateWorkspaceMetadataCommandOutput,
  UpdateWorkspaceMetadataCommand,
} from "./commands/UpdateWorkspaceMetadataCommand";
import {
  type UpdateWorkspacePageCommandInput,
  type UpdateWorkspacePageCommandOutput,
  UpdateWorkspacePageCommand,
} from "./commands/UpdateWorkspacePageCommand";
import {
  type UpdateWorkspaceThemeCommandInput,
  type UpdateWorkspaceThemeCommandOutput,
  UpdateWorkspaceThemeCommand,
} from "./commands/UpdateWorkspaceThemeCommand";
import {
  type UpdateWorkspaceVisibilityCommandInput,
  type UpdateWorkspaceVisibilityCommandOutput,
  UpdateWorkspaceVisibilityCommand,
} from "./commands/UpdateWorkspaceVisibilityCommand";
import { ConnectClient } from "./ConnectClient";
import { paginateEvaluateDataTableValues } from "./pagination/EvaluateDataTableValuesPaginator";
import { paginateGetCurrentMetricData } from "./pagination/GetCurrentMetricDataPaginator";
import { paginateGetCurrentUserData } from "./pagination/GetCurrentUserDataPaginator";
import { paginateGetMetricData } from "./pagination/GetMetricDataPaginator";
import { paginateGetMetricDataV2 } from "./pagination/GetMetricDataV2Paginator";
import { paginateListAgentStatuses } from "./pagination/ListAgentStatusesPaginator";
import { paginateListAnalyticsDashboards } from "./pagination/ListAnalyticsDashboardsPaginator";
import { paginateListAnalyticsWidgets } from "./pagination/ListAnalyticsWidgetsPaginator";
import { paginateListApprovedOrigins } from "./pagination/ListApprovedOriginsPaginator";
import { paginateListAttachedFilesConfigurations } from "./pagination/ListAttachedFilesConfigurationsPaginator";
import { paginateListAuthenticationProfiles } from "./pagination/ListAuthenticationProfilesPaginator";
import { paginateListBots } from "./pagination/ListBotsPaginator";
import { paginateListChildHoursOfOperations } from "./pagination/ListChildHoursOfOperationsPaginator";
import { paginateListContactEvaluations } from "./pagination/ListContactEvaluationsPaginator";
import { paginateListContactFlowAliases } from "./pagination/ListContactFlowAliasesPaginator";
import { paginateListContactFlowModuleAliases } from "./pagination/ListContactFlowModuleAliasesPaginator";
import { paginateListContactFlowModules } from "./pagination/ListContactFlowModulesPaginator";
import { paginateListContactFlowModuleVersions } from "./pagination/ListContactFlowModuleVersionsPaginator";
import { paginateListContactFlows } from "./pagination/ListContactFlowsPaginator";
import { paginateListContactFlowVersions } from "./pagination/ListContactFlowVersionsPaginator";
import { paginateListContactReferences } from "./pagination/ListContactReferencesPaginator";
import { paginateListDataTableAttributes } from "./pagination/ListDataTableAttributesPaginator";
import { paginateListDataTablePrimaryValues } from "./pagination/ListDataTablePrimaryValuesPaginator";
import { paginateListDataTables } from "./pagination/ListDataTablesPaginator";
import { paginateListDataTableValues } from "./pagination/ListDataTableValuesPaginator";
import { paginateListDefaultVocabularies } from "./pagination/ListDefaultVocabulariesPaginator";
import { paginateListEntitySecurityProfiles } from "./pagination/ListEntitySecurityProfilesPaginator";
import { paginateListEvaluationFormAIVersions } from "./pagination/ListEvaluationFormAIVersionsPaginator";
import { paginateListEvaluationForms } from "./pagination/ListEvaluationFormsPaginator";
import { paginateListEvaluationFormVersions } from "./pagination/ListEvaluationFormVersionsPaginator";
import { paginateListExtractionDefinitions } from "./pagination/ListExtractionDefinitionsPaginator";
import { paginateListFlowAssociations } from "./pagination/ListFlowAssociationsPaginator";
import { paginateListHoursOfOperationOverrides } from "./pagination/ListHoursOfOperationOverridesPaginator";
import { paginateListHoursOfOperations } from "./pagination/ListHoursOfOperationsPaginator";
import { paginateListInstanceAttributes } from "./pagination/ListInstanceAttributesPaginator";
import { paginateListInstances } from "./pagination/ListInstancesPaginator";
import { paginateListInstanceStorageConfigs } from "./pagination/ListInstanceStorageConfigsPaginator";
import { paginateListIntegrationAssociations } from "./pagination/ListIntegrationAssociationsPaginator";
import { paginateListLambdaFunctions } from "./pagination/ListLambdaFunctionsPaginator";
import { paginateListLexBots } from "./pagination/ListLexBotsPaginator";
import { paginateListMetrics } from "./pagination/ListMetricsPaginator";
import { paginateListPhoneNumbers } from "./pagination/ListPhoneNumbersPaginator";
import { paginateListPhoneNumbersV2 } from "./pagination/ListPhoneNumbersV2Paginator";
import { paginateListPredefinedAttributes } from "./pagination/ListPredefinedAttributesPaginator";
import { paginateListPrompts } from "./pagination/ListPromptsPaginator";
import { paginateListQueueQuickConnects } from "./pagination/ListQueueQuickConnectsPaginator";
import { paginateListQueues } from "./pagination/ListQueuesPaginator";
import { paginateListQuickConnects } from "./pagination/ListQuickConnectsPaginator";
import {
  paginateListRealtimeContactAnalysisSegmentsV2,
} from "./pagination/ListRealtimeContactAnalysisSegmentsV2Paginator";
import { paginateListReplicationFindings } from "./pagination/ListReplicationFindingsPaginator";
import {
  paginateListRoutingProfileManualAssignmentQueues,
} from "./pagination/ListRoutingProfileManualAssignmentQueuesPaginator";
import { paginateListRoutingProfileQueues } from "./pagination/ListRoutingProfileQueuesPaginator";
import { paginateListRoutingProfiles } from "./pagination/ListRoutingProfilesPaginator";
import { paginateListRules } from "./pagination/ListRulesPaginator";
import { paginateListSecurityKeys } from "./pagination/ListSecurityKeysPaginator";
import { paginateListSecurityProfileAIAgents } from "./pagination/ListSecurityProfileAIAgentsPaginator";
import { paginateListSecurityProfileApplications } from "./pagination/ListSecurityProfileApplicationsPaginator";
import { paginateListSecurityProfileFlowModules } from "./pagination/ListSecurityProfileFlowModulesPaginator";
import { paginateListSecurityProfilePermissions } from "./pagination/ListSecurityProfilePermissionsPaginator";
import { paginateListSecurityProfiles } from "./pagination/ListSecurityProfilesPaginator";
import { paginateListTaskTemplates } from "./pagination/ListTaskTemplatesPaginator";
import { paginateListTestCases } from "./pagination/ListTestCasesPaginator";
import { paginateListTrafficDistributionGroups } from "./pagination/ListTrafficDistributionGroupsPaginator";
import { paginateListTrafficDistributionGroupUsers } from "./pagination/ListTrafficDistributionGroupUsersPaginator";
import { paginateListUseCases } from "./pagination/ListUseCasesPaginator";
import { paginateListUserHierarchyGroups } from "./pagination/ListUserHierarchyGroupsPaginator";
import { paginateListUserProficiencies } from "./pagination/ListUserProficienciesPaginator";
import { paginateListUsers } from "./pagination/ListUsersPaginator";
import { paginateListViews } from "./pagination/ListViewsPaginator";
import { paginateListViewVersions } from "./pagination/ListViewVersionsPaginator";
import { paginateListWorkspacePages } from "./pagination/ListWorkspacePagesPaginator";
import { paginateListWorkspaces } from "./pagination/ListWorkspacesPaginator";
import { paginateSearchAgentStatuses } from "./pagination/SearchAgentStatusesPaginator";
import { paginateSearchAnalyticsDashboards } from "./pagination/SearchAnalyticsDashboardsPaginator";
import { paginateSearchAnalyticsWidgets } from "./pagination/SearchAnalyticsWidgetsPaginator";
import { paginateSearchAvailablePhoneNumbers } from "./pagination/SearchAvailablePhoneNumbersPaginator";
import { paginateSearchContactFlowModules } from "./pagination/SearchContactFlowModulesPaginator";
import { paginateSearchContactFlows } from "./pagination/SearchContactFlowsPaginator";
import { paginateSearchContacts } from "./pagination/SearchContactsPaginator";
import { paginateSearchDataTables } from "./pagination/SearchDataTablesPaginator";
import { paginateSearchHoursOfOperationOverrides } from "./pagination/SearchHoursOfOperationOverridesPaginator";
import { paginateSearchHoursOfOperations } from "./pagination/SearchHoursOfOperationsPaginator";
import { paginateSearchMetrics } from "./pagination/SearchMetricsPaginator";
import { paginateSearchPredefinedAttributes } from "./pagination/SearchPredefinedAttributesPaginator";
import { paginateSearchPrompts } from "./pagination/SearchPromptsPaginator";
import { paginateSearchQueues } from "./pagination/SearchQueuesPaginator";
import { paginateSearchQuickConnects } from "./pagination/SearchQuickConnectsPaginator";
import { paginateSearchResourceTags } from "./pagination/SearchResourceTagsPaginator";
import { paginateSearchRoutingProfiles } from "./pagination/SearchRoutingProfilesPaginator";
import { paginateSearchRules } from "./pagination/SearchRulesPaginator";
import { paginateSearchSecurityProfiles } from "./pagination/SearchSecurityProfilesPaginator";
import { paginateSearchTaskTemplates } from "./pagination/SearchTaskTemplatesPaginator";
import { paginateSearchTestCases } from "./pagination/SearchTestCasesPaginator";
import { paginateSearchUserHierarchyGroups } from "./pagination/SearchUserHierarchyGroupsPaginator";
import { paginateSearchUsers } from "./pagination/SearchUsersPaginator";
import { paginateSearchViews } from "./pagination/SearchViewsPaginator";
import { paginateSearchVocabularies } from "./pagination/SearchVocabulariesPaginator";
import { paginateSearchWorkspaceAssociations } from "./pagination/SearchWorkspaceAssociationsPaginator";
import { paginateSearchWorkspaces } from "./pagination/SearchWorkspacesPaginator";

const commands = {
  ActivateEvaluationFormCommand,
  AssociateAnalyticsDataSetCommand,
  AssociateApprovedOriginCommand,
  AssociateBotCommand,
  AssociateContactWithUserCommand,
  AssociateDefaultVocabularyCommand,
  AssociateEmailAddressAliasCommand,
  AssociateFlowCommand,
  AssociateHoursOfOperationsCommand,
  AssociateInstanceStorageConfigCommand,
  AssociateLambdaFunctionCommand,
  AssociateLexBotCommand,
  AssociatePhoneNumberContactFlowCommand,
  AssociateQueueEmailAddressesCommand,
  AssociateQueueQuickConnectsCommand,
  AssociateRoutingProfileQueuesCommand,
  AssociateSecurityKeyCommand,
  AssociateSecurityProfilesCommand,
  AssociateTrafficDistributionGroupUserCommand,
  AssociateUserProficienciesCommand,
  AssociateWorkspaceCommand,
  BatchAssociateAnalyticsDataSetCommand,
  BatchCreateDataTableValueCommand,
  BatchDeleteDataTableValueCommand,
  BatchDescribeDataTableValueCommand,
  BatchDisassociateAnalyticsDataSetCommand,
  BatchGetAttachedFileMetadataCommand,
  BatchGetFlowAssociationCommand,
  BatchPutContactCommand,
  BatchUpdateDataTableValueCommand,
  ClaimPhoneNumberCommand,
  CompleteAttachedFileUploadCommand,
  CreateAgentStatusCommand,
  CreateAnalyticsDashboardCommand,
  CreateAnalyticsWidgetCommand,
  CreateAttachedFileCommand,
  CreateAuthCodeCommand,
  CreateContactCommand,
  CreateContactFlowCommand,
  CreateContactFlowAliasCommand,
  CreateContactFlowModuleCommand,
  CreateContactFlowModuleAliasCommand,
  CreateContactFlowModuleVersionCommand,
  CreateContactFlowVersionCommand,
  CreateDataTableCommand,
  CreateDataTableAttributeCommand,
  CreateEmailAddressCommand,
  CreateEvaluationFormCommand,
  CreateExtractionDefinitionCommand,
  CreateHoursOfOperationCommand,
  CreateHoursOfOperationOverrideCommand,
  CreateInstanceCommand,
  CreateIntegrationAssociationCommand,
  CreateMetricCommand,
  CreateNotificationCommand,
  CreateParticipantCommand,
  CreatePersistentContactAssociationCommand,
  CreatePredefinedAttributeCommand,
  CreatePromptCommand,
  CreatePushNotificationRegistrationCommand,
  CreateQueueCommand,
  CreateQuickConnectCommand,
  CreateRoutingProfileCommand,
  CreateRuleCommand,
  CreateSecurityProfileCommand,
  CreateTaskTemplateCommand,
  CreateTestCaseCommand,
  CreateTrafficDistributionGroupCommand,
  CreateUseCaseCommand,
  CreateUserCommand,
  CreateUserHierarchyGroupCommand,
  CreateViewCommand,
  CreateViewVersionCommand,
  CreateVocabularyCommand,
  CreateWorkspaceCommand,
  CreateWorkspacePageCommand,
  DeactivateEvaluationFormCommand,
  DeleteAllEntitySessionsCommand,
  DeleteAnalyticsDashboardCommand,
  DeleteAnalyticsWidgetCommand,
  DeleteAttachedFileCommand,
  DeleteContactDataCommand,
  DeleteContactEvaluationCommand,
  DeleteContactFlowCommand,
  DeleteContactFlowAliasCommand,
  DeleteContactFlowModuleCommand,
  DeleteContactFlowModuleAliasCommand,
  DeleteContactFlowModuleVersionCommand,
  DeleteContactFlowVersionCommand,
  DeleteDataTableCommand,
  DeleteDataTableAttributeCommand,
  DeleteEmailAddressCommand,
  DeleteEvaluationFormCommand,
  DeleteExtractionDefinitionCommand,
  DeleteHoursOfOperationCommand,
  DeleteHoursOfOperationOverrideCommand,
  DeleteInstanceCommand,
  DeleteIntegrationAssociationCommand,
  DeleteMetricCommand,
  DeleteNotificationCommand,
  DeletePredefinedAttributeCommand,
  DeletePromptCommand,
  DeletePushNotificationRegistrationCommand,
  DeleteQueueCommand,
  DeleteQuickConnectCommand,
  DeleteRoutingProfileCommand,
  DeleteRuleCommand,
  DeleteSecurityProfileCommand,
  DeleteSessionCommand,
  DeleteTaskTemplateCommand,
  DeleteTestCaseCommand,
  DeleteTrafficDistributionGroupCommand,
  DeleteUseCaseCommand,
  DeleteUserCommand,
  DeleteUserHierarchyGroupCommand,
  DeleteViewCommand,
  DeleteViewVersionCommand,
  DeleteVocabularyCommand,
  DeleteWorkspaceCommand,
  DeleteWorkspaceMediaCommand,
  DeleteWorkspacePageCommand,
  DescribeAgentStatusCommand,
  DescribeAnalyticsDashboardCommand,
  DescribeAnalyticsWidgetCommand,
  DescribeAttachedFilesConfigurationCommand,
  DescribeAuthenticationProfileCommand,
  DescribeContactCommand,
  DescribeContactEvaluationCommand,
  DescribeContactFlowCommand,
  DescribeContactFlowAliasCommand,
  DescribeContactFlowModuleCommand,
  DescribeContactFlowModuleAliasCommand,
  DescribeDataTableCommand,
  DescribeDataTableAttributeCommand,
  DescribeEmailAddressCommand,
  DescribeEvaluationFormCommand,
  DescribeExtractionDefinitionCommand,
  DescribeHoursOfOperationCommand,
  DescribeHoursOfOperationOverrideCommand,
  DescribeInstanceCommand,
  DescribeInstanceAttributeCommand,
  DescribeInstanceStorageConfigCommand,
  DescribeMetricCommand,
  DescribeNotificationCommand,
  DescribePhoneNumberCommand,
  DescribePredefinedAttributeCommand,
  DescribePromptCommand,
  DescribeQueueCommand,
  DescribeQuickConnectCommand,
  DescribeRoutingProfileCommand,
  DescribeRuleCommand,
  DescribeSecurityProfileCommand,
  DescribeTestCaseCommand,
  DescribeTrafficDistributionGroupCommand,
  DescribeUserCommand,
  DescribeUserHierarchyGroupCommand,
  DescribeUserHierarchyStructureCommand,
  DescribeViewCommand,
  DescribeVocabularyCommand,
  DescribeWorkspaceCommand,
  DisassociateAnalyticsDataSetCommand,
  DisassociateApprovedOriginCommand,
  DisassociateBotCommand,
  DisassociateEmailAddressAliasCommand,
  DisassociateFlowCommand,
  DisassociateHoursOfOperationsCommand,
  DisassociateInstanceStorageConfigCommand,
  DisassociateLambdaFunctionCommand,
  DisassociateLexBotCommand,
  DisassociatePhoneNumberContactFlowCommand,
  DisassociateQueueEmailAddressesCommand,
  DisassociateQueueQuickConnectsCommand,
  DisassociateRoutingProfileQueuesCommand,
  DisassociateSecurityKeyCommand,
  DisassociateSecurityProfilesCommand,
  DisassociateTrafficDistributionGroupUserCommand,
  DisassociateUserProficienciesCommand,
  DisassociateWorkspaceCommand,
  DismissUserContactCommand,
  EvaluateDataTableValuesCommand,
  GetAttachedFileCommand,
  GetContactAttributesCommand,
  GetContactMetricsCommand,
  GetCrossRegionRoutingCommand,
  GetCurrentMetricDataCommand,
  GetCurrentUserDataCommand,
  GetEffectiveHoursOfOperationsCommand,
  GetEvaluationFormValidationCommand,
  GetFederationTokenCommand,
  GetFlowAssociationCommand,
  GetMetricDataCommand,
  GetMetricDataV2Command,
  GetPromptFileCommand,
  GetTaskTemplateCommand,
  GetTestCaseExecutionSummaryCommand,
  GetTrafficDistributionCommand,
  ImportPhoneNumberCommand,
  ImportWorkspaceMediaCommand,
  ListAgentStatusesCommand,
  ListAnalyticsDashboardsCommand,
  ListAnalyticsDataAssociationsCommand,
  ListAnalyticsDataLakeDataSetsCommand,
  ListAnalyticsWidgetsCommand,
  ListApprovedOriginsCommand,
  ListAssociatedContactsCommand,
  ListAttachedFilesConfigurationsCommand,
  ListAuthenticationProfilesCommand,
  ListBotsCommand,
  ListChildHoursOfOperationsCommand,
  ListContactEvaluationsCommand,
  ListContactFlowAliasesCommand,
  ListContactFlowModuleAliasesCommand,
  ListContactFlowModulesCommand,
  ListContactFlowModuleVersionsCommand,
  ListContactFlowsCommand,
  ListContactFlowVersionsCommand,
  ListContactReferencesCommand,
  ListDataTableAttributesCommand,
  ListDataTablePrimaryValuesCommand,
  ListDataTablesCommand,
  ListDataTableValuesCommand,
  ListDefaultVocabulariesCommand,
  ListEntitySecurityProfilesCommand,
  ListEvaluationFormAIVersionsCommand,
  ListEvaluationFormsCommand,
  ListEvaluationFormVersionsCommand,
  ListExtractionDefinitionsCommand,
  ListFlowAssociationsCommand,
  ListHoursOfOperationOverridesCommand,
  ListHoursOfOperationsCommand,
  ListInstanceAttributesCommand,
  ListInstancesCommand,
  ListInstanceStorageConfigsCommand,
  ListIntegrationAssociationsCommand,
  ListLambdaFunctionsCommand,
  ListLexBotsCommand,
  ListMetricsCommand,
  ListNotificationsCommand,
  ListPhoneNumbersCommand,
  ListPhoneNumbersV2Command,
  ListPredefinedAttributesCommand,
  ListPromptsCommand,
  ListQueueEmailAddressesCommand,
  ListQueueQuickConnectsCommand,
  ListQueuesCommand,
  ListQuickConnectsCommand,
  ListRealtimeContactAnalysisSegmentsV2Command,
  ListReplicationFindingsCommand,
  ListRoutingProfileManualAssignmentQueuesCommand,
  ListRoutingProfileQueuesCommand,
  ListRoutingProfilesCommand,
  ListRulesCommand,
  ListSecurityKeysCommand,
  ListSecurityProfileAIAgentsCommand,
  ListSecurityProfileApplicationsCommand,
  ListSecurityProfileFlowModulesCommand,
  ListSecurityProfilePermissionsCommand,
  ListSecurityProfilesCommand,
  ListTagsForResourceCommand,
  ListTaskTemplatesCommand,
  ListTestCaseExecutionRecordsCommand,
  ListTestCaseExecutionsCommand,
  ListTestCasesCommand,
  ListTrafficDistributionGroupsCommand,
  ListTrafficDistributionGroupUsersCommand,
  ListUseCasesCommand,
  ListUserHierarchyGroupsCommand,
  ListUserNotificationsCommand,
  ListUserProficienciesCommand,
  ListUsersCommand,
  ListViewsCommand,
  ListViewVersionsCommand,
  ListWorkspaceMediaCommand,
  ListWorkspacePagesCommand,
  ListWorkspacesCommand,
  MonitorContactCommand,
  PauseContactCommand,
  PutUserStatusCommand,
  ReleasePhoneNumberCommand,
  ReplicateInstanceCommand,
  ResumeContactCommand,
  ResumeContactRecordingCommand,
  SearchAgentStatusesCommand,
  SearchAnalyticsDashboardsCommand,
  SearchAnalyticsWidgetsCommand,
  SearchAvailablePhoneNumbersCommand,
  SearchContactEvaluationsCommand,
  SearchContactFlowModulesCommand,
  SearchContactFlowsCommand,
  SearchContactsCommand,
  SearchDataTablesCommand,
  SearchEmailAddressesCommand,
  SearchEvaluationFormsCommand,
  SearchHoursOfOperationOverridesCommand,
  SearchHoursOfOperationsCommand,
  SearchMetricsCommand,
  SearchNotificationsCommand,
  SearchPredefinedAttributesCommand,
  SearchPromptsCommand,
  SearchQueuesCommand,
  SearchQuickConnectsCommand,
  SearchResourceTagsCommand,
  SearchRoutingProfilesCommand,
  SearchRulesCommand,
  SearchSecurityProfilesCommand,
  SearchTaskTemplatesCommand,
  SearchTestCasesCommand,
  SearchUserHierarchyGroupsCommand,
  SearchUsersCommand,
  SearchViewsCommand,
  SearchVocabulariesCommand,
  SearchWorkspaceAssociationsCommand,
  SearchWorkspacesCommand,
  SendChatIntegrationEventCommand,
  SendOutboundEmailCommand,
  SendOutboundWebNotificationCommand,
  StartAssistantContactCommand,
  StartAttachedFileUploadCommand,
  StartChatContactCommand,
  StartContactConversationalAnalyticsJobCommand,
  StartContactEvaluationCommand,
  StartContactMediaProcessingCommand,
  StartContactRecordingCommand,
  StartContactStreamingCommand,
  StartEmailContactCommand,
  StartEvaluationFormValidationCommand,
  StartOutboundChatContactCommand,
  StartOutboundEmailContactCommand,
  StartOutboundVoiceContactCommand,
  StartScreenSharingCommand,
  StartTaskContactCommand,
  StartTestCaseExecutionCommand,
  StartWebRTCContactCommand,
  StopContactCommand,
  StopContactMediaProcessingCommand,
  StopContactRecordingCommand,
  StopContactStreamingCommand,
  StopTestCaseExecutionCommand,
  SubmitContactEvaluationCommand,
  SuspendContactRecordingCommand,
  TagContactCommand,
  TagResourceCommand,
  TransferContactCommand,
  UntagContactCommand,
  UntagResourceCommand,
  UpdateAgentStatusCommand,
  UpdateAnalyticsDashboardContentCommand,
  UpdateAnalyticsDashboardMetadataCommand,
  UpdateAnalyticsWidgetContentCommand,
  UpdateAnalyticsWidgetMetadataCommand,
  UpdateAttachedFilesConfigurationCommand,
  UpdateAuthenticationProfileCommand,
  UpdateContactCommand,
  UpdateContactAttributesCommand,
  UpdateContactEvaluationCommand,
  UpdateContactFlowAliasCommand,
  UpdateContactFlowContentCommand,
  UpdateContactFlowMetadataCommand,
  UpdateContactFlowModuleAliasCommand,
  UpdateContactFlowModuleContentCommand,
  UpdateContactFlowModuleMetadataCommand,
  UpdateContactFlowNameCommand,
  UpdateContactRoutingDataCommand,
  UpdateContactScheduleCommand,
  UpdateContactTaskTemplateCommand,
  UpdateCrossRegionRoutingCommand,
  UpdateDataTableAttributeCommand,
  UpdateDataTableMetadataCommand,
  UpdateDataTablePrimaryValuesCommand,
  UpdateEmailAddressMetadataCommand,
  UpdateEvaluationFormCommand,
  UpdateExtractionDefinitionCommand,
  UpdateHoursOfOperationCommand,
  UpdateHoursOfOperationOverrideCommand,
  UpdateInstanceAttributeCommand,
  UpdateInstanceStorageConfigCommand,
  UpdateMetricContentCommand,
  UpdateMetricMetadataCommand,
  UpdateNotificationContentCommand,
  UpdateOutboundEmailContactMessageCommand,
  UpdateParticipantAuthenticationCommand,
  UpdateParticipantRoleConfigCommand,
  UpdatePhoneNumberCommand,
  UpdatePhoneNumberMetadataCommand,
  UpdatePredefinedAttributeCommand,
  UpdatePromptCommand,
  UpdateQueueHoursOfOperationCommand,
  UpdateQueueMaxContactsCommand,
  UpdateQueueNameCommand,
  UpdateQueueOutboundCallerConfigCommand,
  UpdateQueueOutboundEmailConfigCommand,
  UpdateQueueStatusCommand,
  UpdateQuickConnectConfigCommand,
  UpdateQuickConnectNameCommand,
  UpdateRoutingProfileAgentAvailabilityTimerCommand,
  UpdateRoutingProfileConcurrencyCommand,
  UpdateRoutingProfileDefaultOutboundQueueCommand,
  UpdateRoutingProfileNameCommand,
  UpdateRoutingProfileQueuesCommand,
  UpdateRuleCommand,
  UpdateSecurityProfileCommand,
  UpdateTaskTemplateCommand,
  UpdateTestCaseCommand,
  UpdateTrafficDistributionCommand,
  UpdateUserConfigCommand,
  UpdateUserHierarchyCommand,
  UpdateUserHierarchyGroupNameCommand,
  UpdateUserHierarchyStructureCommand,
  UpdateUserIdentityInfoCommand,
  UpdateUserNotificationStatusCommand,
  UpdateUserPhoneConfigCommand,
  UpdateUserProficienciesCommand,
  UpdateUserRoutingProfileCommand,
  UpdateUserSecurityProfilesCommand,
  UpdateViewContentCommand,
  UpdateViewMetadataCommand,
  UpdateWorkspaceMetadataCommand,
  UpdateWorkspacePageCommand,
  UpdateWorkspaceThemeCommand,
  UpdateWorkspaceVisibilityCommand,
};
const paginators = {
  paginateEvaluateDataTableValues,
  paginateGetCurrentMetricData,
  paginateGetCurrentUserData,
  paginateGetMetricData,
  paginateGetMetricDataV2,
  paginateListAgentStatuses,
  paginateListAnalyticsDashboards,
  paginateListAnalyticsWidgets,
  paginateListApprovedOrigins,
  paginateListAttachedFilesConfigurations,
  paginateListAuthenticationProfiles,
  paginateListBots,
  paginateListChildHoursOfOperations,
  paginateListContactEvaluations,
  paginateListContactFlowAliases,
  paginateListContactFlowModuleAliases,
  paginateListContactFlowModules,
  paginateListContactFlowModuleVersions,
  paginateListContactFlows,
  paginateListContactFlowVersions,
  paginateListContactReferences,
  paginateListDataTableAttributes,
  paginateListDataTablePrimaryValues,
  paginateListDataTables,
  paginateListDataTableValues,
  paginateListDefaultVocabularies,
  paginateListEntitySecurityProfiles,
  paginateListEvaluationFormAIVersions,
  paginateListEvaluationForms,
  paginateListEvaluationFormVersions,
  paginateListExtractionDefinitions,
  paginateListFlowAssociations,
  paginateListHoursOfOperationOverrides,
  paginateListHoursOfOperations,
  paginateListInstanceAttributes,
  paginateListInstances,
  paginateListInstanceStorageConfigs,
  paginateListIntegrationAssociations,
  paginateListLambdaFunctions,
  paginateListLexBots,
  paginateListMetrics,
  paginateListPhoneNumbers,
  paginateListPhoneNumbersV2,
  paginateListPredefinedAttributes,
  paginateListPrompts,
  paginateListQueueQuickConnects,
  paginateListQueues,
  paginateListQuickConnects,
  paginateListRealtimeContactAnalysisSegmentsV2,
  paginateListReplicationFindings,
  paginateListRoutingProfileManualAssignmentQueues,
  paginateListRoutingProfileQueues,
  paginateListRoutingProfiles,
  paginateListRules,
  paginateListSecurityKeys,
  paginateListSecurityProfileAIAgents,
  paginateListSecurityProfileApplications,
  paginateListSecurityProfileFlowModules,
  paginateListSecurityProfilePermissions,
  paginateListSecurityProfiles,
  paginateListTaskTemplates,
  paginateListTestCases,
  paginateListTrafficDistributionGroups,
  paginateListTrafficDistributionGroupUsers,
  paginateListUseCases,
  paginateListUserHierarchyGroups,
  paginateListUserProficiencies,
  paginateListUsers,
  paginateListViews,
  paginateListViewVersions,
  paginateListWorkspacePages,
  paginateListWorkspaces,
  paginateSearchAgentStatuses,
  paginateSearchAnalyticsDashboards,
  paginateSearchAnalyticsWidgets,
  paginateSearchAvailablePhoneNumbers,
  paginateSearchContactFlowModules,
  paginateSearchContactFlows,
  paginateSearchContacts,
  paginateSearchDataTables,
  paginateSearchHoursOfOperationOverrides,
  paginateSearchHoursOfOperations,
  paginateSearchMetrics,
  paginateSearchPredefinedAttributes,
  paginateSearchPrompts,
  paginateSearchQueues,
  paginateSearchQuickConnects,
  paginateSearchResourceTags,
  paginateSearchRoutingProfiles,
  paginateSearchRules,
  paginateSearchSecurityProfiles,
  paginateSearchTaskTemplates,
  paginateSearchTestCases,
  paginateSearchUserHierarchyGroups,
  paginateSearchUsers,
  paginateSearchViews,
  paginateSearchVocabularies,
  paginateSearchWorkspaceAssociations,
  paginateSearchWorkspaces,
};

/**
 * @public
 */
export interface ConnectRequestOptions extends __HttpHandlerOptions {
  metricsRecorder?: __MetricsRecorder<unknown>;
}

export interface Connect {
  /**
   * @see {@link ActivateEvaluationFormCommand}
   */
  activateEvaluationForm(
    args: ActivateEvaluationFormCommandInput,
    options?: ConnectRequestOptions
  ): Promise<ActivateEvaluationFormCommandOutput>;
  activateEvaluationForm(
    args: ActivateEvaluationFormCommandInput,
    cb: (err: any, data?: ActivateEvaluationFormCommandOutput) => void
  ): void;
  activateEvaluationForm(
    args: ActivateEvaluationFormCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: ActivateEvaluationFormCommandOutput) => void
  ): void;

  /**
   * @see {@link AssociateAnalyticsDataSetCommand}
   */
  associateAnalyticsDataSet(
    args: AssociateAnalyticsDataSetCommandInput,
    options?: ConnectRequestOptions
  ): Promise<AssociateAnalyticsDataSetCommandOutput>;
  associateAnalyticsDataSet(
    args: AssociateAnalyticsDataSetCommandInput,
    cb: (err: any, data?: AssociateAnalyticsDataSetCommandOutput) => void
  ): void;
  associateAnalyticsDataSet(
    args: AssociateAnalyticsDataSetCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: AssociateAnalyticsDataSetCommandOutput) => void
  ): void;

  /**
   * @see {@link AssociateApprovedOriginCommand}
   */
  associateApprovedOrigin(
    args: AssociateApprovedOriginCommandInput,
    options?: ConnectRequestOptions
  ): Promise<AssociateApprovedOriginCommandOutput>;
  associateApprovedOrigin(
    args: AssociateApprovedOriginCommandInput,
    cb: (err: any, data?: AssociateApprovedOriginCommandOutput) => void
  ): void;
  associateApprovedOrigin(
    args: AssociateApprovedOriginCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: AssociateApprovedOriginCommandOutput) => void
  ): void;

  /**
   * @see {@link AssociateBotCommand}
   */
  associateBot(
    args: AssociateBotCommandInput,
    options?: ConnectRequestOptions
  ): Promise<AssociateBotCommandOutput>;
  associateBot(
    args: AssociateBotCommandInput,
    cb: (err: any, data?: AssociateBotCommandOutput) => void
  ): void;
  associateBot(
    args: AssociateBotCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: AssociateBotCommandOutput) => void
  ): void;

  /**
   * @see {@link AssociateContactWithUserCommand}
   */
  associateContactWithUser(
    args: AssociateContactWithUserCommandInput,
    options?: ConnectRequestOptions
  ): Promise<AssociateContactWithUserCommandOutput>;
  associateContactWithUser(
    args: AssociateContactWithUserCommandInput,
    cb: (err: any, data?: AssociateContactWithUserCommandOutput) => void
  ): void;
  associateContactWithUser(
    args: AssociateContactWithUserCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: AssociateContactWithUserCommandOutput) => void
  ): void;

  /**
   * @see {@link AssociateDefaultVocabularyCommand}
   */
  associateDefaultVocabulary(
    args: AssociateDefaultVocabularyCommandInput,
    options?: ConnectRequestOptions
  ): Promise<AssociateDefaultVocabularyCommandOutput>;
  associateDefaultVocabulary(
    args: AssociateDefaultVocabularyCommandInput,
    cb: (err: any, data?: AssociateDefaultVocabularyCommandOutput) => void
  ): void;
  associateDefaultVocabulary(
    args: AssociateDefaultVocabularyCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: AssociateDefaultVocabularyCommandOutput) => void
  ): void;

  /**
   * @see {@link AssociateEmailAddressAliasCommand}
   */
  associateEmailAddressAlias(
    args: AssociateEmailAddressAliasCommandInput,
    options?: ConnectRequestOptions
  ): Promise<AssociateEmailAddressAliasCommandOutput>;
  associateEmailAddressAlias(
    args: AssociateEmailAddressAliasCommandInput,
    cb: (err: any, data?: AssociateEmailAddressAliasCommandOutput) => void
  ): void;
  associateEmailAddressAlias(
    args: AssociateEmailAddressAliasCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: AssociateEmailAddressAliasCommandOutput) => void
  ): void;

  /**
   * @see {@link AssociateFlowCommand}
   */
  associateFlow(
    args: AssociateFlowCommandInput,
    options?: ConnectRequestOptions
  ): Promise<AssociateFlowCommandOutput>;
  associateFlow(
    args: AssociateFlowCommandInput,
    cb: (err: any, data?: AssociateFlowCommandOutput) => void
  ): void;
  associateFlow(
    args: AssociateFlowCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: AssociateFlowCommandOutput) => void
  ): void;

  /**
   * @see {@link AssociateHoursOfOperationsCommand}
   */
  associateHoursOfOperations(
    args: AssociateHoursOfOperationsCommandInput,
    options?: ConnectRequestOptions
  ): Promise<AssociateHoursOfOperationsCommandOutput>;
  associateHoursOfOperations(
    args: AssociateHoursOfOperationsCommandInput,
    cb: (err: any, data?: AssociateHoursOfOperationsCommandOutput) => void
  ): void;
  associateHoursOfOperations(
    args: AssociateHoursOfOperationsCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: AssociateHoursOfOperationsCommandOutput) => void
  ): void;

  /**
   * @see {@link AssociateInstanceStorageConfigCommand}
   */
  associateInstanceStorageConfig(
    args: AssociateInstanceStorageConfigCommandInput,
    options?: ConnectRequestOptions
  ): Promise<AssociateInstanceStorageConfigCommandOutput>;
  associateInstanceStorageConfig(
    args: AssociateInstanceStorageConfigCommandInput,
    cb: (err: any, data?: AssociateInstanceStorageConfigCommandOutput) => void
  ): void;
  associateInstanceStorageConfig(
    args: AssociateInstanceStorageConfigCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: AssociateInstanceStorageConfigCommandOutput) => void
  ): void;

  /**
   * @see {@link AssociateLambdaFunctionCommand}
   */
  associateLambdaFunction(
    args: AssociateLambdaFunctionCommandInput,
    options?: ConnectRequestOptions
  ): Promise<AssociateLambdaFunctionCommandOutput>;
  associateLambdaFunction(
    args: AssociateLambdaFunctionCommandInput,
    cb: (err: any, data?: AssociateLambdaFunctionCommandOutput) => void
  ): void;
  associateLambdaFunction(
    args: AssociateLambdaFunctionCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: AssociateLambdaFunctionCommandOutput) => void
  ): void;

  /**
   * @see {@link AssociateLexBotCommand}
   */
  associateLexBot(
    args: AssociateLexBotCommandInput,
    options?: ConnectRequestOptions
  ): Promise<AssociateLexBotCommandOutput>;
  associateLexBot(
    args: AssociateLexBotCommandInput,
    cb: (err: any, data?: AssociateLexBotCommandOutput) => void
  ): void;
  associateLexBot(
    args: AssociateLexBotCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: AssociateLexBotCommandOutput) => void
  ): void;

  /**
   * @see {@link AssociatePhoneNumberContactFlowCommand}
   */
  associatePhoneNumberContactFlow(
    args: AssociatePhoneNumberContactFlowCommandInput,
    options?: ConnectRequestOptions
  ): Promise<AssociatePhoneNumberContactFlowCommandOutput>;
  associatePhoneNumberContactFlow(
    args: AssociatePhoneNumberContactFlowCommandInput,
    cb: (err: any, data?: AssociatePhoneNumberContactFlowCommandOutput) => void
  ): void;
  associatePhoneNumberContactFlow(
    args: AssociatePhoneNumberContactFlowCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: AssociatePhoneNumberContactFlowCommandOutput) => void
  ): void;

  /**
   * @see {@link AssociateQueueEmailAddressesCommand}
   */
  associateQueueEmailAddresses(
    args: AssociateQueueEmailAddressesCommandInput,
    options?: ConnectRequestOptions
  ): Promise<AssociateQueueEmailAddressesCommandOutput>;
  associateQueueEmailAddresses(
    args: AssociateQueueEmailAddressesCommandInput,
    cb: (err: any, data?: AssociateQueueEmailAddressesCommandOutput) => void
  ): void;
  associateQueueEmailAddresses(
    args: AssociateQueueEmailAddressesCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: AssociateQueueEmailAddressesCommandOutput) => void
  ): void;

  /**
   * @see {@link AssociateQueueQuickConnectsCommand}
   */
  associateQueueQuickConnects(
    args: AssociateQueueQuickConnectsCommandInput,
    options?: ConnectRequestOptions
  ): Promise<AssociateQueueQuickConnectsCommandOutput>;
  associateQueueQuickConnects(
    args: AssociateQueueQuickConnectsCommandInput,
    cb: (err: any, data?: AssociateQueueQuickConnectsCommandOutput) => void
  ): void;
  associateQueueQuickConnects(
    args: AssociateQueueQuickConnectsCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: AssociateQueueQuickConnectsCommandOutput) => void
  ): void;

  /**
   * @see {@link AssociateRoutingProfileQueuesCommand}
   */
  associateRoutingProfileQueues(
    args: AssociateRoutingProfileQueuesCommandInput,
    options?: ConnectRequestOptions
  ): Promise<AssociateRoutingProfileQueuesCommandOutput>;
  associateRoutingProfileQueues(
    args: AssociateRoutingProfileQueuesCommandInput,
    cb: (err: any, data?: AssociateRoutingProfileQueuesCommandOutput) => void
  ): void;
  associateRoutingProfileQueues(
    args: AssociateRoutingProfileQueuesCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: AssociateRoutingProfileQueuesCommandOutput) => void
  ): void;

  /**
   * @see {@link AssociateSecurityKeyCommand}
   */
  associateSecurityKey(
    args: AssociateSecurityKeyCommandInput,
    options?: ConnectRequestOptions
  ): Promise<AssociateSecurityKeyCommandOutput>;
  associateSecurityKey(
    args: AssociateSecurityKeyCommandInput,
    cb: (err: any, data?: AssociateSecurityKeyCommandOutput) => void
  ): void;
  associateSecurityKey(
    args: AssociateSecurityKeyCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: AssociateSecurityKeyCommandOutput) => void
  ): void;

  /**
   * @see {@link AssociateSecurityProfilesCommand}
   */
  associateSecurityProfiles(
    args: AssociateSecurityProfilesCommandInput,
    options?: ConnectRequestOptions
  ): Promise<AssociateSecurityProfilesCommandOutput>;
  associateSecurityProfiles(
    args: AssociateSecurityProfilesCommandInput,
    cb: (err: any, data?: AssociateSecurityProfilesCommandOutput) => void
  ): void;
  associateSecurityProfiles(
    args: AssociateSecurityProfilesCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: AssociateSecurityProfilesCommandOutput) => void
  ): void;

  /**
   * @see {@link AssociateTrafficDistributionGroupUserCommand}
   */
  associateTrafficDistributionGroupUser(
    args: AssociateTrafficDistributionGroupUserCommandInput,
    options?: ConnectRequestOptions
  ): Promise<AssociateTrafficDistributionGroupUserCommandOutput>;
  associateTrafficDistributionGroupUser(
    args: AssociateTrafficDistributionGroupUserCommandInput,
    cb: (err: any, data?: AssociateTrafficDistributionGroupUserCommandOutput) => void
  ): void;
  associateTrafficDistributionGroupUser(
    args: AssociateTrafficDistributionGroupUserCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: AssociateTrafficDistributionGroupUserCommandOutput) => void
  ): void;

  /**
   * @see {@link AssociateUserProficienciesCommand}
   */
  associateUserProficiencies(
    args: AssociateUserProficienciesCommandInput,
    options?: ConnectRequestOptions
  ): Promise<AssociateUserProficienciesCommandOutput>;
  associateUserProficiencies(
    args: AssociateUserProficienciesCommandInput,
    cb: (err: any, data?: AssociateUserProficienciesCommandOutput) => void
  ): void;
  associateUserProficiencies(
    args: AssociateUserProficienciesCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: AssociateUserProficienciesCommandOutput) => void
  ): void;

  /**
   * @see {@link AssociateWorkspaceCommand}
   */
  associateWorkspace(
    args: AssociateWorkspaceCommandInput,
    options?: ConnectRequestOptions
  ): Promise<AssociateWorkspaceCommandOutput>;
  associateWorkspace(
    args: AssociateWorkspaceCommandInput,
    cb: (err: any, data?: AssociateWorkspaceCommandOutput) => void
  ): void;
  associateWorkspace(
    args: AssociateWorkspaceCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: AssociateWorkspaceCommandOutput) => void
  ): void;

  /**
   * @see {@link BatchAssociateAnalyticsDataSetCommand}
   */
  batchAssociateAnalyticsDataSet(
    args: BatchAssociateAnalyticsDataSetCommandInput,
    options?: ConnectRequestOptions
  ): Promise<BatchAssociateAnalyticsDataSetCommandOutput>;
  batchAssociateAnalyticsDataSet(
    args: BatchAssociateAnalyticsDataSetCommandInput,
    cb: (err: any, data?: BatchAssociateAnalyticsDataSetCommandOutput) => void
  ): void;
  batchAssociateAnalyticsDataSet(
    args: BatchAssociateAnalyticsDataSetCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: BatchAssociateAnalyticsDataSetCommandOutput) => void
  ): void;

  /**
   * @see {@link BatchCreateDataTableValueCommand}
   */
  batchCreateDataTableValue(
    args: BatchCreateDataTableValueCommandInput,
    options?: ConnectRequestOptions
  ): Promise<BatchCreateDataTableValueCommandOutput>;
  batchCreateDataTableValue(
    args: BatchCreateDataTableValueCommandInput,
    cb: (err: any, data?: BatchCreateDataTableValueCommandOutput) => void
  ): void;
  batchCreateDataTableValue(
    args: BatchCreateDataTableValueCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: BatchCreateDataTableValueCommandOutput) => void
  ): void;

  /**
   * @see {@link BatchDeleteDataTableValueCommand}
   */
  batchDeleteDataTableValue(
    args: BatchDeleteDataTableValueCommandInput,
    options?: ConnectRequestOptions
  ): Promise<BatchDeleteDataTableValueCommandOutput>;
  batchDeleteDataTableValue(
    args: BatchDeleteDataTableValueCommandInput,
    cb: (err: any, data?: BatchDeleteDataTableValueCommandOutput) => void
  ): void;
  batchDeleteDataTableValue(
    args: BatchDeleteDataTableValueCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: BatchDeleteDataTableValueCommandOutput) => void
  ): void;

  /**
   * @see {@link BatchDescribeDataTableValueCommand}
   */
  batchDescribeDataTableValue(
    args: BatchDescribeDataTableValueCommandInput,
    options?: ConnectRequestOptions
  ): Promise<BatchDescribeDataTableValueCommandOutput>;
  batchDescribeDataTableValue(
    args: BatchDescribeDataTableValueCommandInput,
    cb: (err: any, data?: BatchDescribeDataTableValueCommandOutput) => void
  ): void;
  batchDescribeDataTableValue(
    args: BatchDescribeDataTableValueCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: BatchDescribeDataTableValueCommandOutput) => void
  ): void;

  /**
   * @see {@link BatchDisassociateAnalyticsDataSetCommand}
   */
  batchDisassociateAnalyticsDataSet(
    args: BatchDisassociateAnalyticsDataSetCommandInput,
    options?: ConnectRequestOptions
  ): Promise<BatchDisassociateAnalyticsDataSetCommandOutput>;
  batchDisassociateAnalyticsDataSet(
    args: BatchDisassociateAnalyticsDataSetCommandInput,
    cb: (err: any, data?: BatchDisassociateAnalyticsDataSetCommandOutput) => void
  ): void;
  batchDisassociateAnalyticsDataSet(
    args: BatchDisassociateAnalyticsDataSetCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: BatchDisassociateAnalyticsDataSetCommandOutput) => void
  ): void;

  /**
   * @see {@link BatchGetAttachedFileMetadataCommand}
   */
  batchGetAttachedFileMetadata(
    args: BatchGetAttachedFileMetadataCommandInput,
    options?: ConnectRequestOptions
  ): Promise<BatchGetAttachedFileMetadataCommandOutput>;
  batchGetAttachedFileMetadata(
    args: BatchGetAttachedFileMetadataCommandInput,
    cb: (err: any, data?: BatchGetAttachedFileMetadataCommandOutput) => void
  ): void;
  batchGetAttachedFileMetadata(
    args: BatchGetAttachedFileMetadataCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: BatchGetAttachedFileMetadataCommandOutput) => void
  ): void;

  /**
   * @see {@link BatchGetFlowAssociationCommand}
   */
  batchGetFlowAssociation(
    args: BatchGetFlowAssociationCommandInput,
    options?: ConnectRequestOptions
  ): Promise<BatchGetFlowAssociationCommandOutput>;
  batchGetFlowAssociation(
    args: BatchGetFlowAssociationCommandInput,
    cb: (err: any, data?: BatchGetFlowAssociationCommandOutput) => void
  ): void;
  batchGetFlowAssociation(
    args: BatchGetFlowAssociationCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: BatchGetFlowAssociationCommandOutput) => void
  ): void;

  /**
   * @see {@link BatchPutContactCommand}
   */
  batchPutContact(
    args: BatchPutContactCommandInput,
    options?: ConnectRequestOptions
  ): Promise<BatchPutContactCommandOutput>;
  batchPutContact(
    args: BatchPutContactCommandInput,
    cb: (err: any, data?: BatchPutContactCommandOutput) => void
  ): void;
  batchPutContact(
    args: BatchPutContactCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: BatchPutContactCommandOutput) => void
  ): void;

  /**
   * @see {@link BatchUpdateDataTableValueCommand}
   */
  batchUpdateDataTableValue(
    args: BatchUpdateDataTableValueCommandInput,
    options?: ConnectRequestOptions
  ): Promise<BatchUpdateDataTableValueCommandOutput>;
  batchUpdateDataTableValue(
    args: BatchUpdateDataTableValueCommandInput,
    cb: (err: any, data?: BatchUpdateDataTableValueCommandOutput) => void
  ): void;
  batchUpdateDataTableValue(
    args: BatchUpdateDataTableValueCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: BatchUpdateDataTableValueCommandOutput) => void
  ): void;

  /**
   * @see {@link ClaimPhoneNumberCommand}
   */
  claimPhoneNumber(
    args: ClaimPhoneNumberCommandInput,
    options?: ConnectRequestOptions
  ): Promise<ClaimPhoneNumberCommandOutput>;
  claimPhoneNumber(
    args: ClaimPhoneNumberCommandInput,
    cb: (err: any, data?: ClaimPhoneNumberCommandOutput) => void
  ): void;
  claimPhoneNumber(
    args: ClaimPhoneNumberCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: ClaimPhoneNumberCommandOutput) => void
  ): void;

  /**
   * @see {@link CompleteAttachedFileUploadCommand}
   */
  completeAttachedFileUpload(
    args: CompleteAttachedFileUploadCommandInput,
    options?: ConnectRequestOptions
  ): Promise<CompleteAttachedFileUploadCommandOutput>;
  completeAttachedFileUpload(
    args: CompleteAttachedFileUploadCommandInput,
    cb: (err: any, data?: CompleteAttachedFileUploadCommandOutput) => void
  ): void;
  completeAttachedFileUpload(
    args: CompleteAttachedFileUploadCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: CompleteAttachedFileUploadCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateAgentStatusCommand}
   */
  createAgentStatus(
    args: CreateAgentStatusCommandInput,
    options?: ConnectRequestOptions
  ): Promise<CreateAgentStatusCommandOutput>;
  createAgentStatus(
    args: CreateAgentStatusCommandInput,
    cb: (err: any, data?: CreateAgentStatusCommandOutput) => void
  ): void;
  createAgentStatus(
    args: CreateAgentStatusCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: CreateAgentStatusCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateAnalyticsDashboardCommand}
   */
  createAnalyticsDashboard(
    args: CreateAnalyticsDashboardCommandInput,
    options?: ConnectRequestOptions
  ): Promise<CreateAnalyticsDashboardCommandOutput>;
  createAnalyticsDashboard(
    args: CreateAnalyticsDashboardCommandInput,
    cb: (err: any, data?: CreateAnalyticsDashboardCommandOutput) => void
  ): void;
  createAnalyticsDashboard(
    args: CreateAnalyticsDashboardCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: CreateAnalyticsDashboardCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateAnalyticsWidgetCommand}
   */
  createAnalyticsWidget(
    args: CreateAnalyticsWidgetCommandInput,
    options?: ConnectRequestOptions
  ): Promise<CreateAnalyticsWidgetCommandOutput>;
  createAnalyticsWidget(
    args: CreateAnalyticsWidgetCommandInput,
    cb: (err: any, data?: CreateAnalyticsWidgetCommandOutput) => void
  ): void;
  createAnalyticsWidget(
    args: CreateAnalyticsWidgetCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: CreateAnalyticsWidgetCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateAttachedFileCommand}
   */
  createAttachedFile(
    args: CreateAttachedFileCommandInput,
    options?: ConnectRequestOptions
  ): Promise<CreateAttachedFileCommandOutput>;
  createAttachedFile(
    args: CreateAttachedFileCommandInput,
    cb: (err: any, data?: CreateAttachedFileCommandOutput) => void
  ): void;
  createAttachedFile(
    args: CreateAttachedFileCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: CreateAttachedFileCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateAuthCodeCommand}
   */
  createAuthCode(
    args: CreateAuthCodeCommandInput,
    options?: ConnectRequestOptions
  ): Promise<CreateAuthCodeCommandOutput>;
  createAuthCode(
    args: CreateAuthCodeCommandInput,
    cb: (err: any, data?: CreateAuthCodeCommandOutput) => void
  ): void;
  createAuthCode(
    args: CreateAuthCodeCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: CreateAuthCodeCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateContactCommand}
   */
  createContact(
    args: CreateContactCommandInput,
    options?: ConnectRequestOptions
  ): Promise<CreateContactCommandOutput>;
  createContact(
    args: CreateContactCommandInput,
    cb: (err: any, data?: CreateContactCommandOutput) => void
  ): void;
  createContact(
    args: CreateContactCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: CreateContactCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateContactFlowCommand}
   */
  createContactFlow(
    args: CreateContactFlowCommandInput,
    options?: ConnectRequestOptions
  ): Promise<CreateContactFlowCommandOutput>;
  createContactFlow(
    args: CreateContactFlowCommandInput,
    cb: (err: any, data?: CreateContactFlowCommandOutput) => void
  ): void;
  createContactFlow(
    args: CreateContactFlowCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: CreateContactFlowCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateContactFlowAliasCommand}
   */
  createContactFlowAlias(
    args: CreateContactFlowAliasCommandInput,
    options?: ConnectRequestOptions
  ): Promise<CreateContactFlowAliasCommandOutput>;
  createContactFlowAlias(
    args: CreateContactFlowAliasCommandInput,
    cb: (err: any, data?: CreateContactFlowAliasCommandOutput) => void
  ): void;
  createContactFlowAlias(
    args: CreateContactFlowAliasCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: CreateContactFlowAliasCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateContactFlowModuleCommand}
   */
  createContactFlowModule(
    args: CreateContactFlowModuleCommandInput,
    options?: ConnectRequestOptions
  ): Promise<CreateContactFlowModuleCommandOutput>;
  createContactFlowModule(
    args: CreateContactFlowModuleCommandInput,
    cb: (err: any, data?: CreateContactFlowModuleCommandOutput) => void
  ): void;
  createContactFlowModule(
    args: CreateContactFlowModuleCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: CreateContactFlowModuleCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateContactFlowModuleAliasCommand}
   */
  createContactFlowModuleAlias(
    args: CreateContactFlowModuleAliasCommandInput,
    options?: ConnectRequestOptions
  ): Promise<CreateContactFlowModuleAliasCommandOutput>;
  createContactFlowModuleAlias(
    args: CreateContactFlowModuleAliasCommandInput,
    cb: (err: any, data?: CreateContactFlowModuleAliasCommandOutput) => void
  ): void;
  createContactFlowModuleAlias(
    args: CreateContactFlowModuleAliasCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: CreateContactFlowModuleAliasCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateContactFlowModuleVersionCommand}
   */
  createContactFlowModuleVersion(
    args: CreateContactFlowModuleVersionCommandInput,
    options?: ConnectRequestOptions
  ): Promise<CreateContactFlowModuleVersionCommandOutput>;
  createContactFlowModuleVersion(
    args: CreateContactFlowModuleVersionCommandInput,
    cb: (err: any, data?: CreateContactFlowModuleVersionCommandOutput) => void
  ): void;
  createContactFlowModuleVersion(
    args: CreateContactFlowModuleVersionCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: CreateContactFlowModuleVersionCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateContactFlowVersionCommand}
   */
  createContactFlowVersion(
    args: CreateContactFlowVersionCommandInput,
    options?: ConnectRequestOptions
  ): Promise<CreateContactFlowVersionCommandOutput>;
  createContactFlowVersion(
    args: CreateContactFlowVersionCommandInput,
    cb: (err: any, data?: CreateContactFlowVersionCommandOutput) => void
  ): void;
  createContactFlowVersion(
    args: CreateContactFlowVersionCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: CreateContactFlowVersionCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateDataTableCommand}
   */
  createDataTable(
    args: CreateDataTableCommandInput,
    options?: ConnectRequestOptions
  ): Promise<CreateDataTableCommandOutput>;
  createDataTable(
    args: CreateDataTableCommandInput,
    cb: (err: any, data?: CreateDataTableCommandOutput) => void
  ): void;
  createDataTable(
    args: CreateDataTableCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: CreateDataTableCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateDataTableAttributeCommand}
   */
  createDataTableAttribute(
    args: CreateDataTableAttributeCommandInput,
    options?: ConnectRequestOptions
  ): Promise<CreateDataTableAttributeCommandOutput>;
  createDataTableAttribute(
    args: CreateDataTableAttributeCommandInput,
    cb: (err: any, data?: CreateDataTableAttributeCommandOutput) => void
  ): void;
  createDataTableAttribute(
    args: CreateDataTableAttributeCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: CreateDataTableAttributeCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateEmailAddressCommand}
   */
  createEmailAddress(
    args: CreateEmailAddressCommandInput,
    options?: ConnectRequestOptions
  ): Promise<CreateEmailAddressCommandOutput>;
  createEmailAddress(
    args: CreateEmailAddressCommandInput,
    cb: (err: any, data?: CreateEmailAddressCommandOutput) => void
  ): void;
  createEmailAddress(
    args: CreateEmailAddressCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: CreateEmailAddressCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateEvaluationFormCommand}
   */
  createEvaluationForm(
    args: CreateEvaluationFormCommandInput,
    options?: ConnectRequestOptions
  ): Promise<CreateEvaluationFormCommandOutput>;
  createEvaluationForm(
    args: CreateEvaluationFormCommandInput,
    cb: (err: any, data?: CreateEvaluationFormCommandOutput) => void
  ): void;
  createEvaluationForm(
    args: CreateEvaluationFormCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: CreateEvaluationFormCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateExtractionDefinitionCommand}
   */
  createExtractionDefinition(
    args: CreateExtractionDefinitionCommandInput,
    options?: ConnectRequestOptions
  ): Promise<CreateExtractionDefinitionCommandOutput>;
  createExtractionDefinition(
    args: CreateExtractionDefinitionCommandInput,
    cb: (err: any, data?: CreateExtractionDefinitionCommandOutput) => void
  ): void;
  createExtractionDefinition(
    args: CreateExtractionDefinitionCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: CreateExtractionDefinitionCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateHoursOfOperationCommand}
   */
  createHoursOfOperation(
    args: CreateHoursOfOperationCommandInput,
    options?: ConnectRequestOptions
  ): Promise<CreateHoursOfOperationCommandOutput>;
  createHoursOfOperation(
    args: CreateHoursOfOperationCommandInput,
    cb: (err: any, data?: CreateHoursOfOperationCommandOutput) => void
  ): void;
  createHoursOfOperation(
    args: CreateHoursOfOperationCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: CreateHoursOfOperationCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateHoursOfOperationOverrideCommand}
   */
  createHoursOfOperationOverride(
    args: CreateHoursOfOperationOverrideCommandInput,
    options?: ConnectRequestOptions
  ): Promise<CreateHoursOfOperationOverrideCommandOutput>;
  createHoursOfOperationOverride(
    args: CreateHoursOfOperationOverrideCommandInput,
    cb: (err: any, data?: CreateHoursOfOperationOverrideCommandOutput) => void
  ): void;
  createHoursOfOperationOverride(
    args: CreateHoursOfOperationOverrideCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: CreateHoursOfOperationOverrideCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateInstanceCommand}
   */
  createInstance(
    args: CreateInstanceCommandInput,
    options?: ConnectRequestOptions
  ): Promise<CreateInstanceCommandOutput>;
  createInstance(
    args: CreateInstanceCommandInput,
    cb: (err: any, data?: CreateInstanceCommandOutput) => void
  ): void;
  createInstance(
    args: CreateInstanceCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: CreateInstanceCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateIntegrationAssociationCommand}
   */
  createIntegrationAssociation(
    args: CreateIntegrationAssociationCommandInput,
    options?: ConnectRequestOptions
  ): Promise<CreateIntegrationAssociationCommandOutput>;
  createIntegrationAssociation(
    args: CreateIntegrationAssociationCommandInput,
    cb: (err: any, data?: CreateIntegrationAssociationCommandOutput) => void
  ): void;
  createIntegrationAssociation(
    args: CreateIntegrationAssociationCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: CreateIntegrationAssociationCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateMetricCommand}
   */
  createMetric(
    args: CreateMetricCommandInput,
    options?: ConnectRequestOptions
  ): Promise<CreateMetricCommandOutput>;
  createMetric(
    args: CreateMetricCommandInput,
    cb: (err: any, data?: CreateMetricCommandOutput) => void
  ): void;
  createMetric(
    args: CreateMetricCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: CreateMetricCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateNotificationCommand}
   */
  createNotification(
    args: CreateNotificationCommandInput,
    options?: ConnectRequestOptions
  ): Promise<CreateNotificationCommandOutput>;
  createNotification(
    args: CreateNotificationCommandInput,
    cb: (err: any, data?: CreateNotificationCommandOutput) => void
  ): void;
  createNotification(
    args: CreateNotificationCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: CreateNotificationCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateParticipantCommand}
   */
  createParticipant(
    args: CreateParticipantCommandInput,
    options?: ConnectRequestOptions
  ): Promise<CreateParticipantCommandOutput>;
  createParticipant(
    args: CreateParticipantCommandInput,
    cb: (err: any, data?: CreateParticipantCommandOutput) => void
  ): void;
  createParticipant(
    args: CreateParticipantCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: CreateParticipantCommandOutput) => void
  ): void;

  /**
   * @see {@link CreatePersistentContactAssociationCommand}
   */
  createPersistentContactAssociation(
    args: CreatePersistentContactAssociationCommandInput,
    options?: ConnectRequestOptions
  ): Promise<CreatePersistentContactAssociationCommandOutput>;
  createPersistentContactAssociation(
    args: CreatePersistentContactAssociationCommandInput,
    cb: (err: any, data?: CreatePersistentContactAssociationCommandOutput) => void
  ): void;
  createPersistentContactAssociation(
    args: CreatePersistentContactAssociationCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: CreatePersistentContactAssociationCommandOutput) => void
  ): void;

  /**
   * @see {@link CreatePredefinedAttributeCommand}
   */
  createPredefinedAttribute(
    args: CreatePredefinedAttributeCommandInput,
    options?: ConnectRequestOptions
  ): Promise<CreatePredefinedAttributeCommandOutput>;
  createPredefinedAttribute(
    args: CreatePredefinedAttributeCommandInput,
    cb: (err: any, data?: CreatePredefinedAttributeCommandOutput) => void
  ): void;
  createPredefinedAttribute(
    args: CreatePredefinedAttributeCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: CreatePredefinedAttributeCommandOutput) => void
  ): void;

  /**
   * @see {@link CreatePromptCommand}
   */
  createPrompt(
    args: CreatePromptCommandInput,
    options?: ConnectRequestOptions
  ): Promise<CreatePromptCommandOutput>;
  createPrompt(
    args: CreatePromptCommandInput,
    cb: (err: any, data?: CreatePromptCommandOutput) => void
  ): void;
  createPrompt(
    args: CreatePromptCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: CreatePromptCommandOutput) => void
  ): void;

  /**
   * @see {@link CreatePushNotificationRegistrationCommand}
   */
  createPushNotificationRegistration(
    args: CreatePushNotificationRegistrationCommandInput,
    options?: ConnectRequestOptions
  ): Promise<CreatePushNotificationRegistrationCommandOutput>;
  createPushNotificationRegistration(
    args: CreatePushNotificationRegistrationCommandInput,
    cb: (err: any, data?: CreatePushNotificationRegistrationCommandOutput) => void
  ): void;
  createPushNotificationRegistration(
    args: CreatePushNotificationRegistrationCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: CreatePushNotificationRegistrationCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateQueueCommand}
   */
  createQueue(
    args: CreateQueueCommandInput,
    options?: ConnectRequestOptions
  ): Promise<CreateQueueCommandOutput>;
  createQueue(
    args: CreateQueueCommandInput,
    cb: (err: any, data?: CreateQueueCommandOutput) => void
  ): void;
  createQueue(
    args: CreateQueueCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: CreateQueueCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateQuickConnectCommand}
   */
  createQuickConnect(
    args: CreateQuickConnectCommandInput,
    options?: ConnectRequestOptions
  ): Promise<CreateQuickConnectCommandOutput>;
  createQuickConnect(
    args: CreateQuickConnectCommandInput,
    cb: (err: any, data?: CreateQuickConnectCommandOutput) => void
  ): void;
  createQuickConnect(
    args: CreateQuickConnectCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: CreateQuickConnectCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateRoutingProfileCommand}
   */
  createRoutingProfile(
    args: CreateRoutingProfileCommandInput,
    options?: ConnectRequestOptions
  ): Promise<CreateRoutingProfileCommandOutput>;
  createRoutingProfile(
    args: CreateRoutingProfileCommandInput,
    cb: (err: any, data?: CreateRoutingProfileCommandOutput) => void
  ): void;
  createRoutingProfile(
    args: CreateRoutingProfileCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: CreateRoutingProfileCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateRuleCommand}
   */
  createRule(
    args: CreateRuleCommandInput,
    options?: ConnectRequestOptions
  ): Promise<CreateRuleCommandOutput>;
  createRule(
    args: CreateRuleCommandInput,
    cb: (err: any, data?: CreateRuleCommandOutput) => void
  ): void;
  createRule(
    args: CreateRuleCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: CreateRuleCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateSecurityProfileCommand}
   */
  createSecurityProfile(
    args: CreateSecurityProfileCommandInput,
    options?: ConnectRequestOptions
  ): Promise<CreateSecurityProfileCommandOutput>;
  createSecurityProfile(
    args: CreateSecurityProfileCommandInput,
    cb: (err: any, data?: CreateSecurityProfileCommandOutput) => void
  ): void;
  createSecurityProfile(
    args: CreateSecurityProfileCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: CreateSecurityProfileCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateTaskTemplateCommand}
   */
  createTaskTemplate(
    args: CreateTaskTemplateCommandInput,
    options?: ConnectRequestOptions
  ): Promise<CreateTaskTemplateCommandOutput>;
  createTaskTemplate(
    args: CreateTaskTemplateCommandInput,
    cb: (err: any, data?: CreateTaskTemplateCommandOutput) => void
  ): void;
  createTaskTemplate(
    args: CreateTaskTemplateCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: CreateTaskTemplateCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateTestCaseCommand}
   */
  createTestCase(
    args: CreateTestCaseCommandInput,
    options?: ConnectRequestOptions
  ): Promise<CreateTestCaseCommandOutput>;
  createTestCase(
    args: CreateTestCaseCommandInput,
    cb: (err: any, data?: CreateTestCaseCommandOutput) => void
  ): void;
  createTestCase(
    args: CreateTestCaseCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: CreateTestCaseCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateTrafficDistributionGroupCommand}
   */
  createTrafficDistributionGroup(
    args: CreateTrafficDistributionGroupCommandInput,
    options?: ConnectRequestOptions
  ): Promise<CreateTrafficDistributionGroupCommandOutput>;
  createTrafficDistributionGroup(
    args: CreateTrafficDistributionGroupCommandInput,
    cb: (err: any, data?: CreateTrafficDistributionGroupCommandOutput) => void
  ): void;
  createTrafficDistributionGroup(
    args: CreateTrafficDistributionGroupCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: CreateTrafficDistributionGroupCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateUseCaseCommand}
   */
  createUseCase(
    args: CreateUseCaseCommandInput,
    options?: ConnectRequestOptions
  ): Promise<CreateUseCaseCommandOutput>;
  createUseCase(
    args: CreateUseCaseCommandInput,
    cb: (err: any, data?: CreateUseCaseCommandOutput) => void
  ): void;
  createUseCase(
    args: CreateUseCaseCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: CreateUseCaseCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateUserCommand}
   */
  createUser(
    args: CreateUserCommandInput,
    options?: ConnectRequestOptions
  ): Promise<CreateUserCommandOutput>;
  createUser(
    args: CreateUserCommandInput,
    cb: (err: any, data?: CreateUserCommandOutput) => void
  ): void;
  createUser(
    args: CreateUserCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: CreateUserCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateUserHierarchyGroupCommand}
   */
  createUserHierarchyGroup(
    args: CreateUserHierarchyGroupCommandInput,
    options?: ConnectRequestOptions
  ): Promise<CreateUserHierarchyGroupCommandOutput>;
  createUserHierarchyGroup(
    args: CreateUserHierarchyGroupCommandInput,
    cb: (err: any, data?: CreateUserHierarchyGroupCommandOutput) => void
  ): void;
  createUserHierarchyGroup(
    args: CreateUserHierarchyGroupCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: CreateUserHierarchyGroupCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateViewCommand}
   */
  createView(
    args: CreateViewCommandInput,
    options?: ConnectRequestOptions
  ): Promise<CreateViewCommandOutput>;
  createView(
    args: CreateViewCommandInput,
    cb: (err: any, data?: CreateViewCommandOutput) => void
  ): void;
  createView(
    args: CreateViewCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: CreateViewCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateViewVersionCommand}
   */
  createViewVersion(
    args: CreateViewVersionCommandInput,
    options?: ConnectRequestOptions
  ): Promise<CreateViewVersionCommandOutput>;
  createViewVersion(
    args: CreateViewVersionCommandInput,
    cb: (err: any, data?: CreateViewVersionCommandOutput) => void
  ): void;
  createViewVersion(
    args: CreateViewVersionCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: CreateViewVersionCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateVocabularyCommand}
   */
  createVocabulary(
    args: CreateVocabularyCommandInput,
    options?: ConnectRequestOptions
  ): Promise<CreateVocabularyCommandOutput>;
  createVocabulary(
    args: CreateVocabularyCommandInput,
    cb: (err: any, data?: CreateVocabularyCommandOutput) => void
  ): void;
  createVocabulary(
    args: CreateVocabularyCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: CreateVocabularyCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateWorkspaceCommand}
   */
  createWorkspace(
    args: CreateWorkspaceCommandInput,
    options?: ConnectRequestOptions
  ): Promise<CreateWorkspaceCommandOutput>;
  createWorkspace(
    args: CreateWorkspaceCommandInput,
    cb: (err: any, data?: CreateWorkspaceCommandOutput) => void
  ): void;
  createWorkspace(
    args: CreateWorkspaceCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: CreateWorkspaceCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateWorkspacePageCommand}
   */
  createWorkspacePage(
    args: CreateWorkspacePageCommandInput,
    options?: ConnectRequestOptions
  ): Promise<CreateWorkspacePageCommandOutput>;
  createWorkspacePage(
    args: CreateWorkspacePageCommandInput,
    cb: (err: any, data?: CreateWorkspacePageCommandOutput) => void
  ): void;
  createWorkspacePage(
    args: CreateWorkspacePageCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: CreateWorkspacePageCommandOutput) => void
  ): void;

  /**
   * @see {@link DeactivateEvaluationFormCommand}
   */
  deactivateEvaluationForm(
    args: DeactivateEvaluationFormCommandInput,
    options?: ConnectRequestOptions
  ): Promise<DeactivateEvaluationFormCommandOutput>;
  deactivateEvaluationForm(
    args: DeactivateEvaluationFormCommandInput,
    cb: (err: any, data?: DeactivateEvaluationFormCommandOutput) => void
  ): void;
  deactivateEvaluationForm(
    args: DeactivateEvaluationFormCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: DeactivateEvaluationFormCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteAllEntitySessionsCommand}
   */
  deleteAllEntitySessions(
    args: DeleteAllEntitySessionsCommandInput,
    options?: ConnectRequestOptions
  ): Promise<DeleteAllEntitySessionsCommandOutput>;
  deleteAllEntitySessions(
    args: DeleteAllEntitySessionsCommandInput,
    cb: (err: any, data?: DeleteAllEntitySessionsCommandOutput) => void
  ): void;
  deleteAllEntitySessions(
    args: DeleteAllEntitySessionsCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: DeleteAllEntitySessionsCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteAnalyticsDashboardCommand}
   */
  deleteAnalyticsDashboard(
    args: DeleteAnalyticsDashboardCommandInput,
    options?: ConnectRequestOptions
  ): Promise<DeleteAnalyticsDashboardCommandOutput>;
  deleteAnalyticsDashboard(
    args: DeleteAnalyticsDashboardCommandInput,
    cb: (err: any, data?: DeleteAnalyticsDashboardCommandOutput) => void
  ): void;
  deleteAnalyticsDashboard(
    args: DeleteAnalyticsDashboardCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: DeleteAnalyticsDashboardCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteAnalyticsWidgetCommand}
   */
  deleteAnalyticsWidget(
    args: DeleteAnalyticsWidgetCommandInput,
    options?: ConnectRequestOptions
  ): Promise<DeleteAnalyticsWidgetCommandOutput>;
  deleteAnalyticsWidget(
    args: DeleteAnalyticsWidgetCommandInput,
    cb: (err: any, data?: DeleteAnalyticsWidgetCommandOutput) => void
  ): void;
  deleteAnalyticsWidget(
    args: DeleteAnalyticsWidgetCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: DeleteAnalyticsWidgetCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteAttachedFileCommand}
   */
  deleteAttachedFile(
    args: DeleteAttachedFileCommandInput,
    options?: ConnectRequestOptions
  ): Promise<DeleteAttachedFileCommandOutput>;
  deleteAttachedFile(
    args: DeleteAttachedFileCommandInput,
    cb: (err: any, data?: DeleteAttachedFileCommandOutput) => void
  ): void;
  deleteAttachedFile(
    args: DeleteAttachedFileCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: DeleteAttachedFileCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteContactDataCommand}
   */
  deleteContactData(
    args: DeleteContactDataCommandInput,
    options?: ConnectRequestOptions
  ): Promise<DeleteContactDataCommandOutput>;
  deleteContactData(
    args: DeleteContactDataCommandInput,
    cb: (err: any, data?: DeleteContactDataCommandOutput) => void
  ): void;
  deleteContactData(
    args: DeleteContactDataCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: DeleteContactDataCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteContactEvaluationCommand}
   */
  deleteContactEvaluation(
    args: DeleteContactEvaluationCommandInput,
    options?: ConnectRequestOptions
  ): Promise<DeleteContactEvaluationCommandOutput>;
  deleteContactEvaluation(
    args: DeleteContactEvaluationCommandInput,
    cb: (err: any, data?: DeleteContactEvaluationCommandOutput) => void
  ): void;
  deleteContactEvaluation(
    args: DeleteContactEvaluationCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: DeleteContactEvaluationCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteContactFlowCommand}
   */
  deleteContactFlow(
    args: DeleteContactFlowCommandInput,
    options?: ConnectRequestOptions
  ): Promise<DeleteContactFlowCommandOutput>;
  deleteContactFlow(
    args: DeleteContactFlowCommandInput,
    cb: (err: any, data?: DeleteContactFlowCommandOutput) => void
  ): void;
  deleteContactFlow(
    args: DeleteContactFlowCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: DeleteContactFlowCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteContactFlowAliasCommand}
   */
  deleteContactFlowAlias(
    args: DeleteContactFlowAliasCommandInput,
    options?: ConnectRequestOptions
  ): Promise<DeleteContactFlowAliasCommandOutput>;
  deleteContactFlowAlias(
    args: DeleteContactFlowAliasCommandInput,
    cb: (err: any, data?: DeleteContactFlowAliasCommandOutput) => void
  ): void;
  deleteContactFlowAlias(
    args: DeleteContactFlowAliasCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: DeleteContactFlowAliasCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteContactFlowModuleCommand}
   */
  deleteContactFlowModule(
    args: DeleteContactFlowModuleCommandInput,
    options?: ConnectRequestOptions
  ): Promise<DeleteContactFlowModuleCommandOutput>;
  deleteContactFlowModule(
    args: DeleteContactFlowModuleCommandInput,
    cb: (err: any, data?: DeleteContactFlowModuleCommandOutput) => void
  ): void;
  deleteContactFlowModule(
    args: DeleteContactFlowModuleCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: DeleteContactFlowModuleCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteContactFlowModuleAliasCommand}
   */
  deleteContactFlowModuleAlias(
    args: DeleteContactFlowModuleAliasCommandInput,
    options?: ConnectRequestOptions
  ): Promise<DeleteContactFlowModuleAliasCommandOutput>;
  deleteContactFlowModuleAlias(
    args: DeleteContactFlowModuleAliasCommandInput,
    cb: (err: any, data?: DeleteContactFlowModuleAliasCommandOutput) => void
  ): void;
  deleteContactFlowModuleAlias(
    args: DeleteContactFlowModuleAliasCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: DeleteContactFlowModuleAliasCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteContactFlowModuleVersionCommand}
   */
  deleteContactFlowModuleVersion(
    args: DeleteContactFlowModuleVersionCommandInput,
    options?: ConnectRequestOptions
  ): Promise<DeleteContactFlowModuleVersionCommandOutput>;
  deleteContactFlowModuleVersion(
    args: DeleteContactFlowModuleVersionCommandInput,
    cb: (err: any, data?: DeleteContactFlowModuleVersionCommandOutput) => void
  ): void;
  deleteContactFlowModuleVersion(
    args: DeleteContactFlowModuleVersionCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: DeleteContactFlowModuleVersionCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteContactFlowVersionCommand}
   */
  deleteContactFlowVersion(
    args: DeleteContactFlowVersionCommandInput,
    options?: ConnectRequestOptions
  ): Promise<DeleteContactFlowVersionCommandOutput>;
  deleteContactFlowVersion(
    args: DeleteContactFlowVersionCommandInput,
    cb: (err: any, data?: DeleteContactFlowVersionCommandOutput) => void
  ): void;
  deleteContactFlowVersion(
    args: DeleteContactFlowVersionCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: DeleteContactFlowVersionCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteDataTableCommand}
   */
  deleteDataTable(
    args: DeleteDataTableCommandInput,
    options?: ConnectRequestOptions
  ): Promise<DeleteDataTableCommandOutput>;
  deleteDataTable(
    args: DeleteDataTableCommandInput,
    cb: (err: any, data?: DeleteDataTableCommandOutput) => void
  ): void;
  deleteDataTable(
    args: DeleteDataTableCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: DeleteDataTableCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteDataTableAttributeCommand}
   */
  deleteDataTableAttribute(
    args: DeleteDataTableAttributeCommandInput,
    options?: ConnectRequestOptions
  ): Promise<DeleteDataTableAttributeCommandOutput>;
  deleteDataTableAttribute(
    args: DeleteDataTableAttributeCommandInput,
    cb: (err: any, data?: DeleteDataTableAttributeCommandOutput) => void
  ): void;
  deleteDataTableAttribute(
    args: DeleteDataTableAttributeCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: DeleteDataTableAttributeCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteEmailAddressCommand}
   */
  deleteEmailAddress(
    args: DeleteEmailAddressCommandInput,
    options?: ConnectRequestOptions
  ): Promise<DeleteEmailAddressCommandOutput>;
  deleteEmailAddress(
    args: DeleteEmailAddressCommandInput,
    cb: (err: any, data?: DeleteEmailAddressCommandOutput) => void
  ): void;
  deleteEmailAddress(
    args: DeleteEmailAddressCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: DeleteEmailAddressCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteEvaluationFormCommand}
   */
  deleteEvaluationForm(
    args: DeleteEvaluationFormCommandInput,
    options?: ConnectRequestOptions
  ): Promise<DeleteEvaluationFormCommandOutput>;
  deleteEvaluationForm(
    args: DeleteEvaluationFormCommandInput,
    cb: (err: any, data?: DeleteEvaluationFormCommandOutput) => void
  ): void;
  deleteEvaluationForm(
    args: DeleteEvaluationFormCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: DeleteEvaluationFormCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteExtractionDefinitionCommand}
   */
  deleteExtractionDefinition(
    args: DeleteExtractionDefinitionCommandInput,
    options?: ConnectRequestOptions
  ): Promise<DeleteExtractionDefinitionCommandOutput>;
  deleteExtractionDefinition(
    args: DeleteExtractionDefinitionCommandInput,
    cb: (err: any, data?: DeleteExtractionDefinitionCommandOutput) => void
  ): void;
  deleteExtractionDefinition(
    args: DeleteExtractionDefinitionCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: DeleteExtractionDefinitionCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteHoursOfOperationCommand}
   */
  deleteHoursOfOperation(
    args: DeleteHoursOfOperationCommandInput,
    options?: ConnectRequestOptions
  ): Promise<DeleteHoursOfOperationCommandOutput>;
  deleteHoursOfOperation(
    args: DeleteHoursOfOperationCommandInput,
    cb: (err: any, data?: DeleteHoursOfOperationCommandOutput) => void
  ): void;
  deleteHoursOfOperation(
    args: DeleteHoursOfOperationCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: DeleteHoursOfOperationCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteHoursOfOperationOverrideCommand}
   */
  deleteHoursOfOperationOverride(
    args: DeleteHoursOfOperationOverrideCommandInput,
    options?: ConnectRequestOptions
  ): Promise<DeleteHoursOfOperationOverrideCommandOutput>;
  deleteHoursOfOperationOverride(
    args: DeleteHoursOfOperationOverrideCommandInput,
    cb: (err: any, data?: DeleteHoursOfOperationOverrideCommandOutput) => void
  ): void;
  deleteHoursOfOperationOverride(
    args: DeleteHoursOfOperationOverrideCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: DeleteHoursOfOperationOverrideCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteInstanceCommand}
   */
  deleteInstance(
    args: DeleteInstanceCommandInput,
    options?: ConnectRequestOptions
  ): Promise<DeleteInstanceCommandOutput>;
  deleteInstance(
    args: DeleteInstanceCommandInput,
    cb: (err: any, data?: DeleteInstanceCommandOutput) => void
  ): void;
  deleteInstance(
    args: DeleteInstanceCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: DeleteInstanceCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteIntegrationAssociationCommand}
   */
  deleteIntegrationAssociation(
    args: DeleteIntegrationAssociationCommandInput,
    options?: ConnectRequestOptions
  ): Promise<DeleteIntegrationAssociationCommandOutput>;
  deleteIntegrationAssociation(
    args: DeleteIntegrationAssociationCommandInput,
    cb: (err: any, data?: DeleteIntegrationAssociationCommandOutput) => void
  ): void;
  deleteIntegrationAssociation(
    args: DeleteIntegrationAssociationCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: DeleteIntegrationAssociationCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteMetricCommand}
   */
  deleteMetric(
    args: DeleteMetricCommandInput,
    options?: ConnectRequestOptions
  ): Promise<DeleteMetricCommandOutput>;
  deleteMetric(
    args: DeleteMetricCommandInput,
    cb: (err: any, data?: DeleteMetricCommandOutput) => void
  ): void;
  deleteMetric(
    args: DeleteMetricCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: DeleteMetricCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteNotificationCommand}
   */
  deleteNotification(
    args: DeleteNotificationCommandInput,
    options?: ConnectRequestOptions
  ): Promise<DeleteNotificationCommandOutput>;
  deleteNotification(
    args: DeleteNotificationCommandInput,
    cb: (err: any, data?: DeleteNotificationCommandOutput) => void
  ): void;
  deleteNotification(
    args: DeleteNotificationCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: DeleteNotificationCommandOutput) => void
  ): void;

  /**
   * @see {@link DeletePredefinedAttributeCommand}
   */
  deletePredefinedAttribute(
    args: DeletePredefinedAttributeCommandInput,
    options?: ConnectRequestOptions
  ): Promise<DeletePredefinedAttributeCommandOutput>;
  deletePredefinedAttribute(
    args: DeletePredefinedAttributeCommandInput,
    cb: (err: any, data?: DeletePredefinedAttributeCommandOutput) => void
  ): void;
  deletePredefinedAttribute(
    args: DeletePredefinedAttributeCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: DeletePredefinedAttributeCommandOutput) => void
  ): void;

  /**
   * @see {@link DeletePromptCommand}
   */
  deletePrompt(
    args: DeletePromptCommandInput,
    options?: ConnectRequestOptions
  ): Promise<DeletePromptCommandOutput>;
  deletePrompt(
    args: DeletePromptCommandInput,
    cb: (err: any, data?: DeletePromptCommandOutput) => void
  ): void;
  deletePrompt(
    args: DeletePromptCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: DeletePromptCommandOutput) => void
  ): void;

  /**
   * @see {@link DeletePushNotificationRegistrationCommand}
   */
  deletePushNotificationRegistration(
    args: DeletePushNotificationRegistrationCommandInput,
    options?: ConnectRequestOptions
  ): Promise<DeletePushNotificationRegistrationCommandOutput>;
  deletePushNotificationRegistration(
    args: DeletePushNotificationRegistrationCommandInput,
    cb: (err: any, data?: DeletePushNotificationRegistrationCommandOutput) => void
  ): void;
  deletePushNotificationRegistration(
    args: DeletePushNotificationRegistrationCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: DeletePushNotificationRegistrationCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteQueueCommand}
   */
  deleteQueue(
    args: DeleteQueueCommandInput,
    options?: ConnectRequestOptions
  ): Promise<DeleteQueueCommandOutput>;
  deleteQueue(
    args: DeleteQueueCommandInput,
    cb: (err: any, data?: DeleteQueueCommandOutput) => void
  ): void;
  deleteQueue(
    args: DeleteQueueCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: DeleteQueueCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteQuickConnectCommand}
   */
  deleteQuickConnect(
    args: DeleteQuickConnectCommandInput,
    options?: ConnectRequestOptions
  ): Promise<DeleteQuickConnectCommandOutput>;
  deleteQuickConnect(
    args: DeleteQuickConnectCommandInput,
    cb: (err: any, data?: DeleteQuickConnectCommandOutput) => void
  ): void;
  deleteQuickConnect(
    args: DeleteQuickConnectCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: DeleteQuickConnectCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteRoutingProfileCommand}
   */
  deleteRoutingProfile(
    args: DeleteRoutingProfileCommandInput,
    options?: ConnectRequestOptions
  ): Promise<DeleteRoutingProfileCommandOutput>;
  deleteRoutingProfile(
    args: DeleteRoutingProfileCommandInput,
    cb: (err: any, data?: DeleteRoutingProfileCommandOutput) => void
  ): void;
  deleteRoutingProfile(
    args: DeleteRoutingProfileCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: DeleteRoutingProfileCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteRuleCommand}
   */
  deleteRule(
    args: DeleteRuleCommandInput,
    options?: ConnectRequestOptions
  ): Promise<DeleteRuleCommandOutput>;
  deleteRule(
    args: DeleteRuleCommandInput,
    cb: (err: any, data?: DeleteRuleCommandOutput) => void
  ): void;
  deleteRule(
    args: DeleteRuleCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: DeleteRuleCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteSecurityProfileCommand}
   */
  deleteSecurityProfile(
    args: DeleteSecurityProfileCommandInput,
    options?: ConnectRequestOptions
  ): Promise<DeleteSecurityProfileCommandOutput>;
  deleteSecurityProfile(
    args: DeleteSecurityProfileCommandInput,
    cb: (err: any, data?: DeleteSecurityProfileCommandOutput) => void
  ): void;
  deleteSecurityProfile(
    args: DeleteSecurityProfileCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: DeleteSecurityProfileCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteSessionCommand}
   */
  deleteSession(
    args: DeleteSessionCommandInput,
    options?: ConnectRequestOptions
  ): Promise<DeleteSessionCommandOutput>;
  deleteSession(
    args: DeleteSessionCommandInput,
    cb: (err: any, data?: DeleteSessionCommandOutput) => void
  ): void;
  deleteSession(
    args: DeleteSessionCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: DeleteSessionCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteTaskTemplateCommand}
   */
  deleteTaskTemplate(
    args: DeleteTaskTemplateCommandInput,
    options?: ConnectRequestOptions
  ): Promise<DeleteTaskTemplateCommandOutput>;
  deleteTaskTemplate(
    args: DeleteTaskTemplateCommandInput,
    cb: (err: any, data?: DeleteTaskTemplateCommandOutput) => void
  ): void;
  deleteTaskTemplate(
    args: DeleteTaskTemplateCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: DeleteTaskTemplateCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteTestCaseCommand}
   */
  deleteTestCase(
    args: DeleteTestCaseCommandInput,
    options?: ConnectRequestOptions
  ): Promise<DeleteTestCaseCommandOutput>;
  deleteTestCase(
    args: DeleteTestCaseCommandInput,
    cb: (err: any, data?: DeleteTestCaseCommandOutput) => void
  ): void;
  deleteTestCase(
    args: DeleteTestCaseCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: DeleteTestCaseCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteTrafficDistributionGroupCommand}
   */
  deleteTrafficDistributionGroup(
    args: DeleteTrafficDistributionGroupCommandInput,
    options?: ConnectRequestOptions
  ): Promise<DeleteTrafficDistributionGroupCommandOutput>;
  deleteTrafficDistributionGroup(
    args: DeleteTrafficDistributionGroupCommandInput,
    cb: (err: any, data?: DeleteTrafficDistributionGroupCommandOutput) => void
  ): void;
  deleteTrafficDistributionGroup(
    args: DeleteTrafficDistributionGroupCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: DeleteTrafficDistributionGroupCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteUseCaseCommand}
   */
  deleteUseCase(
    args: DeleteUseCaseCommandInput,
    options?: ConnectRequestOptions
  ): Promise<DeleteUseCaseCommandOutput>;
  deleteUseCase(
    args: DeleteUseCaseCommandInput,
    cb: (err: any, data?: DeleteUseCaseCommandOutput) => void
  ): void;
  deleteUseCase(
    args: DeleteUseCaseCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: DeleteUseCaseCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteUserCommand}
   */
  deleteUser(
    args: DeleteUserCommandInput,
    options?: ConnectRequestOptions
  ): Promise<DeleteUserCommandOutput>;
  deleteUser(
    args: DeleteUserCommandInput,
    cb: (err: any, data?: DeleteUserCommandOutput) => void
  ): void;
  deleteUser(
    args: DeleteUserCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: DeleteUserCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteUserHierarchyGroupCommand}
   */
  deleteUserHierarchyGroup(
    args: DeleteUserHierarchyGroupCommandInput,
    options?: ConnectRequestOptions
  ): Promise<DeleteUserHierarchyGroupCommandOutput>;
  deleteUserHierarchyGroup(
    args: DeleteUserHierarchyGroupCommandInput,
    cb: (err: any, data?: DeleteUserHierarchyGroupCommandOutput) => void
  ): void;
  deleteUserHierarchyGroup(
    args: DeleteUserHierarchyGroupCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: DeleteUserHierarchyGroupCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteViewCommand}
   */
  deleteView(
    args: DeleteViewCommandInput,
    options?: ConnectRequestOptions
  ): Promise<DeleteViewCommandOutput>;
  deleteView(
    args: DeleteViewCommandInput,
    cb: (err: any, data?: DeleteViewCommandOutput) => void
  ): void;
  deleteView(
    args: DeleteViewCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: DeleteViewCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteViewVersionCommand}
   */
  deleteViewVersion(
    args: DeleteViewVersionCommandInput,
    options?: ConnectRequestOptions
  ): Promise<DeleteViewVersionCommandOutput>;
  deleteViewVersion(
    args: DeleteViewVersionCommandInput,
    cb: (err: any, data?: DeleteViewVersionCommandOutput) => void
  ): void;
  deleteViewVersion(
    args: DeleteViewVersionCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: DeleteViewVersionCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteVocabularyCommand}
   */
  deleteVocabulary(
    args: DeleteVocabularyCommandInput,
    options?: ConnectRequestOptions
  ): Promise<DeleteVocabularyCommandOutput>;
  deleteVocabulary(
    args: DeleteVocabularyCommandInput,
    cb: (err: any, data?: DeleteVocabularyCommandOutput) => void
  ): void;
  deleteVocabulary(
    args: DeleteVocabularyCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: DeleteVocabularyCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteWorkspaceCommand}
   */
  deleteWorkspace(
    args: DeleteWorkspaceCommandInput,
    options?: ConnectRequestOptions
  ): Promise<DeleteWorkspaceCommandOutput>;
  deleteWorkspace(
    args: DeleteWorkspaceCommandInput,
    cb: (err: any, data?: DeleteWorkspaceCommandOutput) => void
  ): void;
  deleteWorkspace(
    args: DeleteWorkspaceCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: DeleteWorkspaceCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteWorkspaceMediaCommand}
   */
  deleteWorkspaceMedia(
    args: DeleteWorkspaceMediaCommandInput,
    options?: ConnectRequestOptions
  ): Promise<DeleteWorkspaceMediaCommandOutput>;
  deleteWorkspaceMedia(
    args: DeleteWorkspaceMediaCommandInput,
    cb: (err: any, data?: DeleteWorkspaceMediaCommandOutput) => void
  ): void;
  deleteWorkspaceMedia(
    args: DeleteWorkspaceMediaCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: DeleteWorkspaceMediaCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteWorkspacePageCommand}
   */
  deleteWorkspacePage(
    args: DeleteWorkspacePageCommandInput,
    options?: ConnectRequestOptions
  ): Promise<DeleteWorkspacePageCommandOutput>;
  deleteWorkspacePage(
    args: DeleteWorkspacePageCommandInput,
    cb: (err: any, data?: DeleteWorkspacePageCommandOutput) => void
  ): void;
  deleteWorkspacePage(
    args: DeleteWorkspacePageCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: DeleteWorkspacePageCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeAgentStatusCommand}
   */
  describeAgentStatus(
    args: DescribeAgentStatusCommandInput,
    options?: ConnectRequestOptions
  ): Promise<DescribeAgentStatusCommandOutput>;
  describeAgentStatus(
    args: DescribeAgentStatusCommandInput,
    cb: (err: any, data?: DescribeAgentStatusCommandOutput) => void
  ): void;
  describeAgentStatus(
    args: DescribeAgentStatusCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: DescribeAgentStatusCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeAnalyticsDashboardCommand}
   */
  describeAnalyticsDashboard(
    args: DescribeAnalyticsDashboardCommandInput,
    options?: ConnectRequestOptions
  ): Promise<DescribeAnalyticsDashboardCommandOutput>;
  describeAnalyticsDashboard(
    args: DescribeAnalyticsDashboardCommandInput,
    cb: (err: any, data?: DescribeAnalyticsDashboardCommandOutput) => void
  ): void;
  describeAnalyticsDashboard(
    args: DescribeAnalyticsDashboardCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: DescribeAnalyticsDashboardCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeAnalyticsWidgetCommand}
   */
  describeAnalyticsWidget(
    args: DescribeAnalyticsWidgetCommandInput,
    options?: ConnectRequestOptions
  ): Promise<DescribeAnalyticsWidgetCommandOutput>;
  describeAnalyticsWidget(
    args: DescribeAnalyticsWidgetCommandInput,
    cb: (err: any, data?: DescribeAnalyticsWidgetCommandOutput) => void
  ): void;
  describeAnalyticsWidget(
    args: DescribeAnalyticsWidgetCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: DescribeAnalyticsWidgetCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeAttachedFilesConfigurationCommand}
   */
  describeAttachedFilesConfiguration(
    args: DescribeAttachedFilesConfigurationCommandInput,
    options?: ConnectRequestOptions
  ): Promise<DescribeAttachedFilesConfigurationCommandOutput>;
  describeAttachedFilesConfiguration(
    args: DescribeAttachedFilesConfigurationCommandInput,
    cb: (err: any, data?: DescribeAttachedFilesConfigurationCommandOutput) => void
  ): void;
  describeAttachedFilesConfiguration(
    args: DescribeAttachedFilesConfigurationCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: DescribeAttachedFilesConfigurationCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeAuthenticationProfileCommand}
   */
  describeAuthenticationProfile(
    args: DescribeAuthenticationProfileCommandInput,
    options?: ConnectRequestOptions
  ): Promise<DescribeAuthenticationProfileCommandOutput>;
  describeAuthenticationProfile(
    args: DescribeAuthenticationProfileCommandInput,
    cb: (err: any, data?: DescribeAuthenticationProfileCommandOutput) => void
  ): void;
  describeAuthenticationProfile(
    args: DescribeAuthenticationProfileCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: DescribeAuthenticationProfileCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeContactCommand}
   */
  describeContact(
    args: DescribeContactCommandInput,
    options?: ConnectRequestOptions
  ): Promise<DescribeContactCommandOutput>;
  describeContact(
    args: DescribeContactCommandInput,
    cb: (err: any, data?: DescribeContactCommandOutput) => void
  ): void;
  describeContact(
    args: DescribeContactCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: DescribeContactCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeContactEvaluationCommand}
   */
  describeContactEvaluation(
    args: DescribeContactEvaluationCommandInput,
    options?: ConnectRequestOptions
  ): Promise<DescribeContactEvaluationCommandOutput>;
  describeContactEvaluation(
    args: DescribeContactEvaluationCommandInput,
    cb: (err: any, data?: DescribeContactEvaluationCommandOutput) => void
  ): void;
  describeContactEvaluation(
    args: DescribeContactEvaluationCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: DescribeContactEvaluationCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeContactFlowCommand}
   */
  describeContactFlow(
    args: DescribeContactFlowCommandInput,
    options?: ConnectRequestOptions
  ): Promise<DescribeContactFlowCommandOutput>;
  describeContactFlow(
    args: DescribeContactFlowCommandInput,
    cb: (err: any, data?: DescribeContactFlowCommandOutput) => void
  ): void;
  describeContactFlow(
    args: DescribeContactFlowCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: DescribeContactFlowCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeContactFlowAliasCommand}
   */
  describeContactFlowAlias(
    args: DescribeContactFlowAliasCommandInput,
    options?: ConnectRequestOptions
  ): Promise<DescribeContactFlowAliasCommandOutput>;
  describeContactFlowAlias(
    args: DescribeContactFlowAliasCommandInput,
    cb: (err: any, data?: DescribeContactFlowAliasCommandOutput) => void
  ): void;
  describeContactFlowAlias(
    args: DescribeContactFlowAliasCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: DescribeContactFlowAliasCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeContactFlowModuleCommand}
   */
  describeContactFlowModule(
    args: DescribeContactFlowModuleCommandInput,
    options?: ConnectRequestOptions
  ): Promise<DescribeContactFlowModuleCommandOutput>;
  describeContactFlowModule(
    args: DescribeContactFlowModuleCommandInput,
    cb: (err: any, data?: DescribeContactFlowModuleCommandOutput) => void
  ): void;
  describeContactFlowModule(
    args: DescribeContactFlowModuleCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: DescribeContactFlowModuleCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeContactFlowModuleAliasCommand}
   */
  describeContactFlowModuleAlias(
    args: DescribeContactFlowModuleAliasCommandInput,
    options?: ConnectRequestOptions
  ): Promise<DescribeContactFlowModuleAliasCommandOutput>;
  describeContactFlowModuleAlias(
    args: DescribeContactFlowModuleAliasCommandInput,
    cb: (err: any, data?: DescribeContactFlowModuleAliasCommandOutput) => void
  ): void;
  describeContactFlowModuleAlias(
    args: DescribeContactFlowModuleAliasCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: DescribeContactFlowModuleAliasCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeDataTableCommand}
   */
  describeDataTable(
    args: DescribeDataTableCommandInput,
    options?: ConnectRequestOptions
  ): Promise<DescribeDataTableCommandOutput>;
  describeDataTable(
    args: DescribeDataTableCommandInput,
    cb: (err: any, data?: DescribeDataTableCommandOutput) => void
  ): void;
  describeDataTable(
    args: DescribeDataTableCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: DescribeDataTableCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeDataTableAttributeCommand}
   */
  describeDataTableAttribute(
    args: DescribeDataTableAttributeCommandInput,
    options?: ConnectRequestOptions
  ): Promise<DescribeDataTableAttributeCommandOutput>;
  describeDataTableAttribute(
    args: DescribeDataTableAttributeCommandInput,
    cb: (err: any, data?: DescribeDataTableAttributeCommandOutput) => void
  ): void;
  describeDataTableAttribute(
    args: DescribeDataTableAttributeCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: DescribeDataTableAttributeCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeEmailAddressCommand}
   */
  describeEmailAddress(
    args: DescribeEmailAddressCommandInput,
    options?: ConnectRequestOptions
  ): Promise<DescribeEmailAddressCommandOutput>;
  describeEmailAddress(
    args: DescribeEmailAddressCommandInput,
    cb: (err: any, data?: DescribeEmailAddressCommandOutput) => void
  ): void;
  describeEmailAddress(
    args: DescribeEmailAddressCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: DescribeEmailAddressCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeEvaluationFormCommand}
   */
  describeEvaluationForm(
    args: DescribeEvaluationFormCommandInput,
    options?: ConnectRequestOptions
  ): Promise<DescribeEvaluationFormCommandOutput>;
  describeEvaluationForm(
    args: DescribeEvaluationFormCommandInput,
    cb: (err: any, data?: DescribeEvaluationFormCommandOutput) => void
  ): void;
  describeEvaluationForm(
    args: DescribeEvaluationFormCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: DescribeEvaluationFormCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeExtractionDefinitionCommand}
   */
  describeExtractionDefinition(
    args: DescribeExtractionDefinitionCommandInput,
    options?: ConnectRequestOptions
  ): Promise<DescribeExtractionDefinitionCommandOutput>;
  describeExtractionDefinition(
    args: DescribeExtractionDefinitionCommandInput,
    cb: (err: any, data?: DescribeExtractionDefinitionCommandOutput) => void
  ): void;
  describeExtractionDefinition(
    args: DescribeExtractionDefinitionCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: DescribeExtractionDefinitionCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeHoursOfOperationCommand}
   */
  describeHoursOfOperation(
    args: DescribeHoursOfOperationCommandInput,
    options?: ConnectRequestOptions
  ): Promise<DescribeHoursOfOperationCommandOutput>;
  describeHoursOfOperation(
    args: DescribeHoursOfOperationCommandInput,
    cb: (err: any, data?: DescribeHoursOfOperationCommandOutput) => void
  ): void;
  describeHoursOfOperation(
    args: DescribeHoursOfOperationCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: DescribeHoursOfOperationCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeHoursOfOperationOverrideCommand}
   */
  describeHoursOfOperationOverride(
    args: DescribeHoursOfOperationOverrideCommandInput,
    options?: ConnectRequestOptions
  ): Promise<DescribeHoursOfOperationOverrideCommandOutput>;
  describeHoursOfOperationOverride(
    args: DescribeHoursOfOperationOverrideCommandInput,
    cb: (err: any, data?: DescribeHoursOfOperationOverrideCommandOutput) => void
  ): void;
  describeHoursOfOperationOverride(
    args: DescribeHoursOfOperationOverrideCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: DescribeHoursOfOperationOverrideCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeInstanceCommand}
   */
  describeInstance(
    args: DescribeInstanceCommandInput,
    options?: ConnectRequestOptions
  ): Promise<DescribeInstanceCommandOutput>;
  describeInstance(
    args: DescribeInstanceCommandInput,
    cb: (err: any, data?: DescribeInstanceCommandOutput) => void
  ): void;
  describeInstance(
    args: DescribeInstanceCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: DescribeInstanceCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeInstanceAttributeCommand}
   */
  describeInstanceAttribute(
    args: DescribeInstanceAttributeCommandInput,
    options?: ConnectRequestOptions
  ): Promise<DescribeInstanceAttributeCommandOutput>;
  describeInstanceAttribute(
    args: DescribeInstanceAttributeCommandInput,
    cb: (err: any, data?: DescribeInstanceAttributeCommandOutput) => void
  ): void;
  describeInstanceAttribute(
    args: DescribeInstanceAttributeCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: DescribeInstanceAttributeCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeInstanceStorageConfigCommand}
   */
  describeInstanceStorageConfig(
    args: DescribeInstanceStorageConfigCommandInput,
    options?: ConnectRequestOptions
  ): Promise<DescribeInstanceStorageConfigCommandOutput>;
  describeInstanceStorageConfig(
    args: DescribeInstanceStorageConfigCommandInput,
    cb: (err: any, data?: DescribeInstanceStorageConfigCommandOutput) => void
  ): void;
  describeInstanceStorageConfig(
    args: DescribeInstanceStorageConfigCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: DescribeInstanceStorageConfigCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeMetricCommand}
   */
  describeMetric(
    args: DescribeMetricCommandInput,
    options?: ConnectRequestOptions
  ): Promise<DescribeMetricCommandOutput>;
  describeMetric(
    args: DescribeMetricCommandInput,
    cb: (err: any, data?: DescribeMetricCommandOutput) => void
  ): void;
  describeMetric(
    args: DescribeMetricCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: DescribeMetricCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeNotificationCommand}
   */
  describeNotification(
    args: DescribeNotificationCommandInput,
    options?: ConnectRequestOptions
  ): Promise<DescribeNotificationCommandOutput>;
  describeNotification(
    args: DescribeNotificationCommandInput,
    cb: (err: any, data?: DescribeNotificationCommandOutput) => void
  ): void;
  describeNotification(
    args: DescribeNotificationCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: DescribeNotificationCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribePhoneNumberCommand}
   */
  describePhoneNumber(
    args: DescribePhoneNumberCommandInput,
    options?: ConnectRequestOptions
  ): Promise<DescribePhoneNumberCommandOutput>;
  describePhoneNumber(
    args: DescribePhoneNumberCommandInput,
    cb: (err: any, data?: DescribePhoneNumberCommandOutput) => void
  ): void;
  describePhoneNumber(
    args: DescribePhoneNumberCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: DescribePhoneNumberCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribePredefinedAttributeCommand}
   */
  describePredefinedAttribute(
    args: DescribePredefinedAttributeCommandInput,
    options?: ConnectRequestOptions
  ): Promise<DescribePredefinedAttributeCommandOutput>;
  describePredefinedAttribute(
    args: DescribePredefinedAttributeCommandInput,
    cb: (err: any, data?: DescribePredefinedAttributeCommandOutput) => void
  ): void;
  describePredefinedAttribute(
    args: DescribePredefinedAttributeCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: DescribePredefinedAttributeCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribePromptCommand}
   */
  describePrompt(
    args: DescribePromptCommandInput,
    options?: ConnectRequestOptions
  ): Promise<DescribePromptCommandOutput>;
  describePrompt(
    args: DescribePromptCommandInput,
    cb: (err: any, data?: DescribePromptCommandOutput) => void
  ): void;
  describePrompt(
    args: DescribePromptCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: DescribePromptCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeQueueCommand}
   */
  describeQueue(
    args: DescribeQueueCommandInput,
    options?: ConnectRequestOptions
  ): Promise<DescribeQueueCommandOutput>;
  describeQueue(
    args: DescribeQueueCommandInput,
    cb: (err: any, data?: DescribeQueueCommandOutput) => void
  ): void;
  describeQueue(
    args: DescribeQueueCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: DescribeQueueCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeQuickConnectCommand}
   */
  describeQuickConnect(
    args: DescribeQuickConnectCommandInput,
    options?: ConnectRequestOptions
  ): Promise<DescribeQuickConnectCommandOutput>;
  describeQuickConnect(
    args: DescribeQuickConnectCommandInput,
    cb: (err: any, data?: DescribeQuickConnectCommandOutput) => void
  ): void;
  describeQuickConnect(
    args: DescribeQuickConnectCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: DescribeQuickConnectCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeRoutingProfileCommand}
   */
  describeRoutingProfile(
    args: DescribeRoutingProfileCommandInput,
    options?: ConnectRequestOptions
  ): Promise<DescribeRoutingProfileCommandOutput>;
  describeRoutingProfile(
    args: DescribeRoutingProfileCommandInput,
    cb: (err: any, data?: DescribeRoutingProfileCommandOutput) => void
  ): void;
  describeRoutingProfile(
    args: DescribeRoutingProfileCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: DescribeRoutingProfileCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeRuleCommand}
   */
  describeRule(
    args: DescribeRuleCommandInput,
    options?: ConnectRequestOptions
  ): Promise<DescribeRuleCommandOutput>;
  describeRule(
    args: DescribeRuleCommandInput,
    cb: (err: any, data?: DescribeRuleCommandOutput) => void
  ): void;
  describeRule(
    args: DescribeRuleCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: DescribeRuleCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeSecurityProfileCommand}
   */
  describeSecurityProfile(
    args: DescribeSecurityProfileCommandInput,
    options?: ConnectRequestOptions
  ): Promise<DescribeSecurityProfileCommandOutput>;
  describeSecurityProfile(
    args: DescribeSecurityProfileCommandInput,
    cb: (err: any, data?: DescribeSecurityProfileCommandOutput) => void
  ): void;
  describeSecurityProfile(
    args: DescribeSecurityProfileCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: DescribeSecurityProfileCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeTestCaseCommand}
   */
  describeTestCase(
    args: DescribeTestCaseCommandInput,
    options?: ConnectRequestOptions
  ): Promise<DescribeTestCaseCommandOutput>;
  describeTestCase(
    args: DescribeTestCaseCommandInput,
    cb: (err: any, data?: DescribeTestCaseCommandOutput) => void
  ): void;
  describeTestCase(
    args: DescribeTestCaseCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: DescribeTestCaseCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeTrafficDistributionGroupCommand}
   */
  describeTrafficDistributionGroup(
    args: DescribeTrafficDistributionGroupCommandInput,
    options?: ConnectRequestOptions
  ): Promise<DescribeTrafficDistributionGroupCommandOutput>;
  describeTrafficDistributionGroup(
    args: DescribeTrafficDistributionGroupCommandInput,
    cb: (err: any, data?: DescribeTrafficDistributionGroupCommandOutput) => void
  ): void;
  describeTrafficDistributionGroup(
    args: DescribeTrafficDistributionGroupCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: DescribeTrafficDistributionGroupCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeUserCommand}
   */
  describeUser(
    args: DescribeUserCommandInput,
    options?: ConnectRequestOptions
  ): Promise<DescribeUserCommandOutput>;
  describeUser(
    args: DescribeUserCommandInput,
    cb: (err: any, data?: DescribeUserCommandOutput) => void
  ): void;
  describeUser(
    args: DescribeUserCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: DescribeUserCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeUserHierarchyGroupCommand}
   */
  describeUserHierarchyGroup(
    args: DescribeUserHierarchyGroupCommandInput,
    options?: ConnectRequestOptions
  ): Promise<DescribeUserHierarchyGroupCommandOutput>;
  describeUserHierarchyGroup(
    args: DescribeUserHierarchyGroupCommandInput,
    cb: (err: any, data?: DescribeUserHierarchyGroupCommandOutput) => void
  ): void;
  describeUserHierarchyGroup(
    args: DescribeUserHierarchyGroupCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: DescribeUserHierarchyGroupCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeUserHierarchyStructureCommand}
   */
  describeUserHierarchyStructure(
    args: DescribeUserHierarchyStructureCommandInput,
    options?: ConnectRequestOptions
  ): Promise<DescribeUserHierarchyStructureCommandOutput>;
  describeUserHierarchyStructure(
    args: DescribeUserHierarchyStructureCommandInput,
    cb: (err: any, data?: DescribeUserHierarchyStructureCommandOutput) => void
  ): void;
  describeUserHierarchyStructure(
    args: DescribeUserHierarchyStructureCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: DescribeUserHierarchyStructureCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeViewCommand}
   */
  describeView(
    args: DescribeViewCommandInput,
    options?: ConnectRequestOptions
  ): Promise<DescribeViewCommandOutput>;
  describeView(
    args: DescribeViewCommandInput,
    cb: (err: any, data?: DescribeViewCommandOutput) => void
  ): void;
  describeView(
    args: DescribeViewCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: DescribeViewCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeVocabularyCommand}
   */
  describeVocabulary(
    args: DescribeVocabularyCommandInput,
    options?: ConnectRequestOptions
  ): Promise<DescribeVocabularyCommandOutput>;
  describeVocabulary(
    args: DescribeVocabularyCommandInput,
    cb: (err: any, data?: DescribeVocabularyCommandOutput) => void
  ): void;
  describeVocabulary(
    args: DescribeVocabularyCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: DescribeVocabularyCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeWorkspaceCommand}
   */
  describeWorkspace(
    args: DescribeWorkspaceCommandInput,
    options?: ConnectRequestOptions
  ): Promise<DescribeWorkspaceCommandOutput>;
  describeWorkspace(
    args: DescribeWorkspaceCommandInput,
    cb: (err: any, data?: DescribeWorkspaceCommandOutput) => void
  ): void;
  describeWorkspace(
    args: DescribeWorkspaceCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: DescribeWorkspaceCommandOutput) => void
  ): void;

  /**
   * @see {@link DisassociateAnalyticsDataSetCommand}
   */
  disassociateAnalyticsDataSet(
    args: DisassociateAnalyticsDataSetCommandInput,
    options?: ConnectRequestOptions
  ): Promise<DisassociateAnalyticsDataSetCommandOutput>;
  disassociateAnalyticsDataSet(
    args: DisassociateAnalyticsDataSetCommandInput,
    cb: (err: any, data?: DisassociateAnalyticsDataSetCommandOutput) => void
  ): void;
  disassociateAnalyticsDataSet(
    args: DisassociateAnalyticsDataSetCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: DisassociateAnalyticsDataSetCommandOutput) => void
  ): void;

  /**
   * @see {@link DisassociateApprovedOriginCommand}
   */
  disassociateApprovedOrigin(
    args: DisassociateApprovedOriginCommandInput,
    options?: ConnectRequestOptions
  ): Promise<DisassociateApprovedOriginCommandOutput>;
  disassociateApprovedOrigin(
    args: DisassociateApprovedOriginCommandInput,
    cb: (err: any, data?: DisassociateApprovedOriginCommandOutput) => void
  ): void;
  disassociateApprovedOrigin(
    args: DisassociateApprovedOriginCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: DisassociateApprovedOriginCommandOutput) => void
  ): void;

  /**
   * @see {@link DisassociateBotCommand}
   */
  disassociateBot(
    args: DisassociateBotCommandInput,
    options?: ConnectRequestOptions
  ): Promise<DisassociateBotCommandOutput>;
  disassociateBot(
    args: DisassociateBotCommandInput,
    cb: (err: any, data?: DisassociateBotCommandOutput) => void
  ): void;
  disassociateBot(
    args: DisassociateBotCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: DisassociateBotCommandOutput) => void
  ): void;

  /**
   * @see {@link DisassociateEmailAddressAliasCommand}
   */
  disassociateEmailAddressAlias(
    args: DisassociateEmailAddressAliasCommandInput,
    options?: ConnectRequestOptions
  ): Promise<DisassociateEmailAddressAliasCommandOutput>;
  disassociateEmailAddressAlias(
    args: DisassociateEmailAddressAliasCommandInput,
    cb: (err: any, data?: DisassociateEmailAddressAliasCommandOutput) => void
  ): void;
  disassociateEmailAddressAlias(
    args: DisassociateEmailAddressAliasCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: DisassociateEmailAddressAliasCommandOutput) => void
  ): void;

  /**
   * @see {@link DisassociateFlowCommand}
   */
  disassociateFlow(
    args: DisassociateFlowCommandInput,
    options?: ConnectRequestOptions
  ): Promise<DisassociateFlowCommandOutput>;
  disassociateFlow(
    args: DisassociateFlowCommandInput,
    cb: (err: any, data?: DisassociateFlowCommandOutput) => void
  ): void;
  disassociateFlow(
    args: DisassociateFlowCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: DisassociateFlowCommandOutput) => void
  ): void;

  /**
   * @see {@link DisassociateHoursOfOperationsCommand}
   */
  disassociateHoursOfOperations(
    args: DisassociateHoursOfOperationsCommandInput,
    options?: ConnectRequestOptions
  ): Promise<DisassociateHoursOfOperationsCommandOutput>;
  disassociateHoursOfOperations(
    args: DisassociateHoursOfOperationsCommandInput,
    cb: (err: any, data?: DisassociateHoursOfOperationsCommandOutput) => void
  ): void;
  disassociateHoursOfOperations(
    args: DisassociateHoursOfOperationsCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: DisassociateHoursOfOperationsCommandOutput) => void
  ): void;

  /**
   * @see {@link DisassociateInstanceStorageConfigCommand}
   */
  disassociateInstanceStorageConfig(
    args: DisassociateInstanceStorageConfigCommandInput,
    options?: ConnectRequestOptions
  ): Promise<DisassociateInstanceStorageConfigCommandOutput>;
  disassociateInstanceStorageConfig(
    args: DisassociateInstanceStorageConfigCommandInput,
    cb: (err: any, data?: DisassociateInstanceStorageConfigCommandOutput) => void
  ): void;
  disassociateInstanceStorageConfig(
    args: DisassociateInstanceStorageConfigCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: DisassociateInstanceStorageConfigCommandOutput) => void
  ): void;

  /**
   * @see {@link DisassociateLambdaFunctionCommand}
   */
  disassociateLambdaFunction(
    args: DisassociateLambdaFunctionCommandInput,
    options?: ConnectRequestOptions
  ): Promise<DisassociateLambdaFunctionCommandOutput>;
  disassociateLambdaFunction(
    args: DisassociateLambdaFunctionCommandInput,
    cb: (err: any, data?: DisassociateLambdaFunctionCommandOutput) => void
  ): void;
  disassociateLambdaFunction(
    args: DisassociateLambdaFunctionCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: DisassociateLambdaFunctionCommandOutput) => void
  ): void;

  /**
   * @see {@link DisassociateLexBotCommand}
   */
  disassociateLexBot(
    args: DisassociateLexBotCommandInput,
    options?: ConnectRequestOptions
  ): Promise<DisassociateLexBotCommandOutput>;
  disassociateLexBot(
    args: DisassociateLexBotCommandInput,
    cb: (err: any, data?: DisassociateLexBotCommandOutput) => void
  ): void;
  disassociateLexBot(
    args: DisassociateLexBotCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: DisassociateLexBotCommandOutput) => void
  ): void;

  /**
   * @see {@link DisassociatePhoneNumberContactFlowCommand}
   */
  disassociatePhoneNumberContactFlow(
    args: DisassociatePhoneNumberContactFlowCommandInput,
    options?: ConnectRequestOptions
  ): Promise<DisassociatePhoneNumberContactFlowCommandOutput>;
  disassociatePhoneNumberContactFlow(
    args: DisassociatePhoneNumberContactFlowCommandInput,
    cb: (err: any, data?: DisassociatePhoneNumberContactFlowCommandOutput) => void
  ): void;
  disassociatePhoneNumberContactFlow(
    args: DisassociatePhoneNumberContactFlowCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: DisassociatePhoneNumberContactFlowCommandOutput) => void
  ): void;

  /**
   * @see {@link DisassociateQueueEmailAddressesCommand}
   */
  disassociateQueueEmailAddresses(
    args: DisassociateQueueEmailAddressesCommandInput,
    options?: ConnectRequestOptions
  ): Promise<DisassociateQueueEmailAddressesCommandOutput>;
  disassociateQueueEmailAddresses(
    args: DisassociateQueueEmailAddressesCommandInput,
    cb: (err: any, data?: DisassociateQueueEmailAddressesCommandOutput) => void
  ): void;
  disassociateQueueEmailAddresses(
    args: DisassociateQueueEmailAddressesCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: DisassociateQueueEmailAddressesCommandOutput) => void
  ): void;

  /**
   * @see {@link DisassociateQueueQuickConnectsCommand}
   */
  disassociateQueueQuickConnects(
    args: DisassociateQueueQuickConnectsCommandInput,
    options?: ConnectRequestOptions
  ): Promise<DisassociateQueueQuickConnectsCommandOutput>;
  disassociateQueueQuickConnects(
    args: DisassociateQueueQuickConnectsCommandInput,
    cb: (err: any, data?: DisassociateQueueQuickConnectsCommandOutput) => void
  ): void;
  disassociateQueueQuickConnects(
    args: DisassociateQueueQuickConnectsCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: DisassociateQueueQuickConnectsCommandOutput) => void
  ): void;

  /**
   * @see {@link DisassociateRoutingProfileQueuesCommand}
   */
  disassociateRoutingProfileQueues(
    args: DisassociateRoutingProfileQueuesCommandInput,
    options?: ConnectRequestOptions
  ): Promise<DisassociateRoutingProfileQueuesCommandOutput>;
  disassociateRoutingProfileQueues(
    args: DisassociateRoutingProfileQueuesCommandInput,
    cb: (err: any, data?: DisassociateRoutingProfileQueuesCommandOutput) => void
  ): void;
  disassociateRoutingProfileQueues(
    args: DisassociateRoutingProfileQueuesCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: DisassociateRoutingProfileQueuesCommandOutput) => void
  ): void;

  /**
   * @see {@link DisassociateSecurityKeyCommand}
   */
  disassociateSecurityKey(
    args: DisassociateSecurityKeyCommandInput,
    options?: ConnectRequestOptions
  ): Promise<DisassociateSecurityKeyCommandOutput>;
  disassociateSecurityKey(
    args: DisassociateSecurityKeyCommandInput,
    cb: (err: any, data?: DisassociateSecurityKeyCommandOutput) => void
  ): void;
  disassociateSecurityKey(
    args: DisassociateSecurityKeyCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: DisassociateSecurityKeyCommandOutput) => void
  ): void;

  /**
   * @see {@link DisassociateSecurityProfilesCommand}
   */
  disassociateSecurityProfiles(
    args: DisassociateSecurityProfilesCommandInput,
    options?: ConnectRequestOptions
  ): Promise<DisassociateSecurityProfilesCommandOutput>;
  disassociateSecurityProfiles(
    args: DisassociateSecurityProfilesCommandInput,
    cb: (err: any, data?: DisassociateSecurityProfilesCommandOutput) => void
  ): void;
  disassociateSecurityProfiles(
    args: DisassociateSecurityProfilesCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: DisassociateSecurityProfilesCommandOutput) => void
  ): void;

  /**
   * @see {@link DisassociateTrafficDistributionGroupUserCommand}
   */
  disassociateTrafficDistributionGroupUser(
    args: DisassociateTrafficDistributionGroupUserCommandInput,
    options?: ConnectRequestOptions
  ): Promise<DisassociateTrafficDistributionGroupUserCommandOutput>;
  disassociateTrafficDistributionGroupUser(
    args: DisassociateTrafficDistributionGroupUserCommandInput,
    cb: (err: any, data?: DisassociateTrafficDistributionGroupUserCommandOutput) => void
  ): void;
  disassociateTrafficDistributionGroupUser(
    args: DisassociateTrafficDistributionGroupUserCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: DisassociateTrafficDistributionGroupUserCommandOutput) => void
  ): void;

  /**
   * @see {@link DisassociateUserProficienciesCommand}
   */
  disassociateUserProficiencies(
    args: DisassociateUserProficienciesCommandInput,
    options?: ConnectRequestOptions
  ): Promise<DisassociateUserProficienciesCommandOutput>;
  disassociateUserProficiencies(
    args: DisassociateUserProficienciesCommandInput,
    cb: (err: any, data?: DisassociateUserProficienciesCommandOutput) => void
  ): void;
  disassociateUserProficiencies(
    args: DisassociateUserProficienciesCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: DisassociateUserProficienciesCommandOutput) => void
  ): void;

  /**
   * @see {@link DisassociateWorkspaceCommand}
   */
  disassociateWorkspace(
    args: DisassociateWorkspaceCommandInput,
    options?: ConnectRequestOptions
  ): Promise<DisassociateWorkspaceCommandOutput>;
  disassociateWorkspace(
    args: DisassociateWorkspaceCommandInput,
    cb: (err: any, data?: DisassociateWorkspaceCommandOutput) => void
  ): void;
  disassociateWorkspace(
    args: DisassociateWorkspaceCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: DisassociateWorkspaceCommandOutput) => void
  ): void;

  /**
   * @see {@link DismissUserContactCommand}
   */
  dismissUserContact(
    args: DismissUserContactCommandInput,
    options?: ConnectRequestOptions
  ): Promise<DismissUserContactCommandOutput>;
  dismissUserContact(
    args: DismissUserContactCommandInput,
    cb: (err: any, data?: DismissUserContactCommandOutput) => void
  ): void;
  dismissUserContact(
    args: DismissUserContactCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: DismissUserContactCommandOutput) => void
  ): void;

  /**
   * @see {@link EvaluateDataTableValuesCommand}
   */
  evaluateDataTableValues(
    args: EvaluateDataTableValuesCommandInput,
    options?: ConnectRequestOptions
  ): Promise<EvaluateDataTableValuesCommandOutput>;
  evaluateDataTableValues(
    args: EvaluateDataTableValuesCommandInput,
    cb: (err: any, data?: EvaluateDataTableValuesCommandOutput) => void
  ): void;
  evaluateDataTableValues(
    args: EvaluateDataTableValuesCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: EvaluateDataTableValuesCommandOutput) => void
  ): void;

  /**
   * @see {@link GetAttachedFileCommand}
   */
  getAttachedFile(
    args: GetAttachedFileCommandInput,
    options?: ConnectRequestOptions
  ): Promise<GetAttachedFileCommandOutput>;
  getAttachedFile(
    args: GetAttachedFileCommandInput,
    cb: (err: any, data?: GetAttachedFileCommandOutput) => void
  ): void;
  getAttachedFile(
    args: GetAttachedFileCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: GetAttachedFileCommandOutput) => void
  ): void;

  /**
   * @see {@link GetContactAttributesCommand}
   */
  getContactAttributes(
    args: GetContactAttributesCommandInput,
    options?: ConnectRequestOptions
  ): Promise<GetContactAttributesCommandOutput>;
  getContactAttributes(
    args: GetContactAttributesCommandInput,
    cb: (err: any, data?: GetContactAttributesCommandOutput) => void
  ): void;
  getContactAttributes(
    args: GetContactAttributesCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: GetContactAttributesCommandOutput) => void
  ): void;

  /**
   * @see {@link GetContactMetricsCommand}
   */
  getContactMetrics(
    args: GetContactMetricsCommandInput,
    options?: ConnectRequestOptions
  ): Promise<GetContactMetricsCommandOutput>;
  getContactMetrics(
    args: GetContactMetricsCommandInput,
    cb: (err: any, data?: GetContactMetricsCommandOutput) => void
  ): void;
  getContactMetrics(
    args: GetContactMetricsCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: GetContactMetricsCommandOutput) => void
  ): void;

  /**
   * @see {@link GetCrossRegionRoutingCommand}
   */
  getCrossRegionRouting(
    args: GetCrossRegionRoutingCommandInput,
    options?: ConnectRequestOptions
  ): Promise<GetCrossRegionRoutingCommandOutput>;
  getCrossRegionRouting(
    args: GetCrossRegionRoutingCommandInput,
    cb: (err: any, data?: GetCrossRegionRoutingCommandOutput) => void
  ): void;
  getCrossRegionRouting(
    args: GetCrossRegionRoutingCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: GetCrossRegionRoutingCommandOutput) => void
  ): void;

  /**
   * @see {@link GetCurrentMetricDataCommand}
   */
  getCurrentMetricData(
    args: GetCurrentMetricDataCommandInput,
    options?: ConnectRequestOptions
  ): Promise<GetCurrentMetricDataCommandOutput>;
  getCurrentMetricData(
    args: GetCurrentMetricDataCommandInput,
    cb: (err: any, data?: GetCurrentMetricDataCommandOutput) => void
  ): void;
  getCurrentMetricData(
    args: GetCurrentMetricDataCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: GetCurrentMetricDataCommandOutput) => void
  ): void;

  /**
   * @see {@link GetCurrentUserDataCommand}
   */
  getCurrentUserData(
    args: GetCurrentUserDataCommandInput,
    options?: ConnectRequestOptions
  ): Promise<GetCurrentUserDataCommandOutput>;
  getCurrentUserData(
    args: GetCurrentUserDataCommandInput,
    cb: (err: any, data?: GetCurrentUserDataCommandOutput) => void
  ): void;
  getCurrentUserData(
    args: GetCurrentUserDataCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: GetCurrentUserDataCommandOutput) => void
  ): void;

  /**
   * @see {@link GetEffectiveHoursOfOperationsCommand}
   */
  getEffectiveHoursOfOperations(
    args: GetEffectiveHoursOfOperationsCommandInput,
    options?: ConnectRequestOptions
  ): Promise<GetEffectiveHoursOfOperationsCommandOutput>;
  getEffectiveHoursOfOperations(
    args: GetEffectiveHoursOfOperationsCommandInput,
    cb: (err: any, data?: GetEffectiveHoursOfOperationsCommandOutput) => void
  ): void;
  getEffectiveHoursOfOperations(
    args: GetEffectiveHoursOfOperationsCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: GetEffectiveHoursOfOperationsCommandOutput) => void
  ): void;

  /**
   * @see {@link GetEvaluationFormValidationCommand}
   */
  getEvaluationFormValidation(
    args: GetEvaluationFormValidationCommandInput,
    options?: ConnectRequestOptions
  ): Promise<GetEvaluationFormValidationCommandOutput>;
  getEvaluationFormValidation(
    args: GetEvaluationFormValidationCommandInput,
    cb: (err: any, data?: GetEvaluationFormValidationCommandOutput) => void
  ): void;
  getEvaluationFormValidation(
    args: GetEvaluationFormValidationCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: GetEvaluationFormValidationCommandOutput) => void
  ): void;

  /**
   * @see {@link GetFederationTokenCommand}
   */
  getFederationToken(
    args: GetFederationTokenCommandInput,
    options?: ConnectRequestOptions
  ): Promise<GetFederationTokenCommandOutput>;
  getFederationToken(
    args: GetFederationTokenCommandInput,
    cb: (err: any, data?: GetFederationTokenCommandOutput) => void
  ): void;
  getFederationToken(
    args: GetFederationTokenCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: GetFederationTokenCommandOutput) => void
  ): void;

  /**
   * @see {@link GetFlowAssociationCommand}
   */
  getFlowAssociation(
    args: GetFlowAssociationCommandInput,
    options?: ConnectRequestOptions
  ): Promise<GetFlowAssociationCommandOutput>;
  getFlowAssociation(
    args: GetFlowAssociationCommandInput,
    cb: (err: any, data?: GetFlowAssociationCommandOutput) => void
  ): void;
  getFlowAssociation(
    args: GetFlowAssociationCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: GetFlowAssociationCommandOutput) => void
  ): void;

  /**
   * @see {@link GetMetricDataCommand}
   */
  getMetricData(
    args: GetMetricDataCommandInput,
    options?: ConnectRequestOptions
  ): Promise<GetMetricDataCommandOutput>;
  getMetricData(
    args: GetMetricDataCommandInput,
    cb: (err: any, data?: GetMetricDataCommandOutput) => void
  ): void;
  getMetricData(
    args: GetMetricDataCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: GetMetricDataCommandOutput) => void
  ): void;

  /**
   * @see {@link GetMetricDataV2Command}
   */
  getMetricDataV2(
    args: GetMetricDataV2CommandInput,
    options?: ConnectRequestOptions
  ): Promise<GetMetricDataV2CommandOutput>;
  getMetricDataV2(
    args: GetMetricDataV2CommandInput,
    cb: (err: any, data?: GetMetricDataV2CommandOutput) => void
  ): void;
  getMetricDataV2(
    args: GetMetricDataV2CommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: GetMetricDataV2CommandOutput) => void
  ): void;

  /**
   * @see {@link GetPromptFileCommand}
   */
  getPromptFile(
    args: GetPromptFileCommandInput,
    options?: ConnectRequestOptions
  ): Promise<GetPromptFileCommandOutput>;
  getPromptFile(
    args: GetPromptFileCommandInput,
    cb: (err: any, data?: GetPromptFileCommandOutput) => void
  ): void;
  getPromptFile(
    args: GetPromptFileCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: GetPromptFileCommandOutput) => void
  ): void;

  /**
   * @see {@link GetTaskTemplateCommand}
   */
  getTaskTemplate(
    args: GetTaskTemplateCommandInput,
    options?: ConnectRequestOptions
  ): Promise<GetTaskTemplateCommandOutput>;
  getTaskTemplate(
    args: GetTaskTemplateCommandInput,
    cb: (err: any, data?: GetTaskTemplateCommandOutput) => void
  ): void;
  getTaskTemplate(
    args: GetTaskTemplateCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: GetTaskTemplateCommandOutput) => void
  ): void;

  /**
   * @see {@link GetTestCaseExecutionSummaryCommand}
   */
  getTestCaseExecutionSummary(
    args: GetTestCaseExecutionSummaryCommandInput,
    options?: ConnectRequestOptions
  ): Promise<GetTestCaseExecutionSummaryCommandOutput>;
  getTestCaseExecutionSummary(
    args: GetTestCaseExecutionSummaryCommandInput,
    cb: (err: any, data?: GetTestCaseExecutionSummaryCommandOutput) => void
  ): void;
  getTestCaseExecutionSummary(
    args: GetTestCaseExecutionSummaryCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: GetTestCaseExecutionSummaryCommandOutput) => void
  ): void;

  /**
   * @see {@link GetTrafficDistributionCommand}
   */
  getTrafficDistribution(
    args: GetTrafficDistributionCommandInput,
    options?: ConnectRequestOptions
  ): Promise<GetTrafficDistributionCommandOutput>;
  getTrafficDistribution(
    args: GetTrafficDistributionCommandInput,
    cb: (err: any, data?: GetTrafficDistributionCommandOutput) => void
  ): void;
  getTrafficDistribution(
    args: GetTrafficDistributionCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: GetTrafficDistributionCommandOutput) => void
  ): void;

  /**
   * @see {@link ImportPhoneNumberCommand}
   */
  importPhoneNumber(
    args: ImportPhoneNumberCommandInput,
    options?: ConnectRequestOptions
  ): Promise<ImportPhoneNumberCommandOutput>;
  importPhoneNumber(
    args: ImportPhoneNumberCommandInput,
    cb: (err: any, data?: ImportPhoneNumberCommandOutput) => void
  ): void;
  importPhoneNumber(
    args: ImportPhoneNumberCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: ImportPhoneNumberCommandOutput) => void
  ): void;

  /**
   * @see {@link ImportWorkspaceMediaCommand}
   */
  importWorkspaceMedia(
    args: ImportWorkspaceMediaCommandInput,
    options?: ConnectRequestOptions
  ): Promise<ImportWorkspaceMediaCommandOutput>;
  importWorkspaceMedia(
    args: ImportWorkspaceMediaCommandInput,
    cb: (err: any, data?: ImportWorkspaceMediaCommandOutput) => void
  ): void;
  importWorkspaceMedia(
    args: ImportWorkspaceMediaCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: ImportWorkspaceMediaCommandOutput) => void
  ): void;

  /**
   * @see {@link ListAgentStatusesCommand}
   */
  listAgentStatuses(
    args: ListAgentStatusesCommandInput,
    options?: ConnectRequestOptions
  ): Promise<ListAgentStatusesCommandOutput>;
  listAgentStatuses(
    args: ListAgentStatusesCommandInput,
    cb: (err: any, data?: ListAgentStatusesCommandOutput) => void
  ): void;
  listAgentStatuses(
    args: ListAgentStatusesCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: ListAgentStatusesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListAnalyticsDashboardsCommand}
   */
  listAnalyticsDashboards(
    args: ListAnalyticsDashboardsCommandInput,
    options?: ConnectRequestOptions
  ): Promise<ListAnalyticsDashboardsCommandOutput>;
  listAnalyticsDashboards(
    args: ListAnalyticsDashboardsCommandInput,
    cb: (err: any, data?: ListAnalyticsDashboardsCommandOutput) => void
  ): void;
  listAnalyticsDashboards(
    args: ListAnalyticsDashboardsCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: ListAnalyticsDashboardsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListAnalyticsDataAssociationsCommand}
   */
  listAnalyticsDataAssociations(
    args: ListAnalyticsDataAssociationsCommandInput,
    options?: ConnectRequestOptions
  ): Promise<ListAnalyticsDataAssociationsCommandOutput>;
  listAnalyticsDataAssociations(
    args: ListAnalyticsDataAssociationsCommandInput,
    cb: (err: any, data?: ListAnalyticsDataAssociationsCommandOutput) => void
  ): void;
  listAnalyticsDataAssociations(
    args: ListAnalyticsDataAssociationsCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: ListAnalyticsDataAssociationsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListAnalyticsDataLakeDataSetsCommand}
   */
  listAnalyticsDataLakeDataSets(
    args: ListAnalyticsDataLakeDataSetsCommandInput,
    options?: ConnectRequestOptions
  ): Promise<ListAnalyticsDataLakeDataSetsCommandOutput>;
  listAnalyticsDataLakeDataSets(
    args: ListAnalyticsDataLakeDataSetsCommandInput,
    cb: (err: any, data?: ListAnalyticsDataLakeDataSetsCommandOutput) => void
  ): void;
  listAnalyticsDataLakeDataSets(
    args: ListAnalyticsDataLakeDataSetsCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: ListAnalyticsDataLakeDataSetsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListAnalyticsWidgetsCommand}
   */
  listAnalyticsWidgets(
    args: ListAnalyticsWidgetsCommandInput,
    options?: ConnectRequestOptions
  ): Promise<ListAnalyticsWidgetsCommandOutput>;
  listAnalyticsWidgets(
    args: ListAnalyticsWidgetsCommandInput,
    cb: (err: any, data?: ListAnalyticsWidgetsCommandOutput) => void
  ): void;
  listAnalyticsWidgets(
    args: ListAnalyticsWidgetsCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: ListAnalyticsWidgetsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListApprovedOriginsCommand}
   */
  listApprovedOrigins(
    args: ListApprovedOriginsCommandInput,
    options?: ConnectRequestOptions
  ): Promise<ListApprovedOriginsCommandOutput>;
  listApprovedOrigins(
    args: ListApprovedOriginsCommandInput,
    cb: (err: any, data?: ListApprovedOriginsCommandOutput) => void
  ): void;
  listApprovedOrigins(
    args: ListApprovedOriginsCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: ListApprovedOriginsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListAssociatedContactsCommand}
   */
  listAssociatedContacts(
    args: ListAssociatedContactsCommandInput,
    options?: ConnectRequestOptions
  ): Promise<ListAssociatedContactsCommandOutput>;
  listAssociatedContacts(
    args: ListAssociatedContactsCommandInput,
    cb: (err: any, data?: ListAssociatedContactsCommandOutput) => void
  ): void;
  listAssociatedContacts(
    args: ListAssociatedContactsCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: ListAssociatedContactsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListAttachedFilesConfigurationsCommand}
   */
  listAttachedFilesConfigurations(
    args: ListAttachedFilesConfigurationsCommandInput,
    options?: ConnectRequestOptions
  ): Promise<ListAttachedFilesConfigurationsCommandOutput>;
  listAttachedFilesConfigurations(
    args: ListAttachedFilesConfigurationsCommandInput,
    cb: (err: any, data?: ListAttachedFilesConfigurationsCommandOutput) => void
  ): void;
  listAttachedFilesConfigurations(
    args: ListAttachedFilesConfigurationsCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: ListAttachedFilesConfigurationsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListAuthenticationProfilesCommand}
   */
  listAuthenticationProfiles(
    args: ListAuthenticationProfilesCommandInput,
    options?: ConnectRequestOptions
  ): Promise<ListAuthenticationProfilesCommandOutput>;
  listAuthenticationProfiles(
    args: ListAuthenticationProfilesCommandInput,
    cb: (err: any, data?: ListAuthenticationProfilesCommandOutput) => void
  ): void;
  listAuthenticationProfiles(
    args: ListAuthenticationProfilesCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: ListAuthenticationProfilesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListBotsCommand}
   */
  listBots(
    args: ListBotsCommandInput,
    options?: ConnectRequestOptions
  ): Promise<ListBotsCommandOutput>;
  listBots(
    args: ListBotsCommandInput,
    cb: (err: any, data?: ListBotsCommandOutput) => void
  ): void;
  listBots(
    args: ListBotsCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: ListBotsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListChildHoursOfOperationsCommand}
   */
  listChildHoursOfOperations(
    args: ListChildHoursOfOperationsCommandInput,
    options?: ConnectRequestOptions
  ): Promise<ListChildHoursOfOperationsCommandOutput>;
  listChildHoursOfOperations(
    args: ListChildHoursOfOperationsCommandInput,
    cb: (err: any, data?: ListChildHoursOfOperationsCommandOutput) => void
  ): void;
  listChildHoursOfOperations(
    args: ListChildHoursOfOperationsCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: ListChildHoursOfOperationsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListContactEvaluationsCommand}
   */
  listContactEvaluations(
    args: ListContactEvaluationsCommandInput,
    options?: ConnectRequestOptions
  ): Promise<ListContactEvaluationsCommandOutput>;
  listContactEvaluations(
    args: ListContactEvaluationsCommandInput,
    cb: (err: any, data?: ListContactEvaluationsCommandOutput) => void
  ): void;
  listContactEvaluations(
    args: ListContactEvaluationsCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: ListContactEvaluationsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListContactFlowAliasesCommand}
   */
  listContactFlowAliases(
    args: ListContactFlowAliasesCommandInput,
    options?: ConnectRequestOptions
  ): Promise<ListContactFlowAliasesCommandOutput>;
  listContactFlowAliases(
    args: ListContactFlowAliasesCommandInput,
    cb: (err: any, data?: ListContactFlowAliasesCommandOutput) => void
  ): void;
  listContactFlowAliases(
    args: ListContactFlowAliasesCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: ListContactFlowAliasesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListContactFlowModuleAliasesCommand}
   */
  listContactFlowModuleAliases(
    args: ListContactFlowModuleAliasesCommandInput,
    options?: ConnectRequestOptions
  ): Promise<ListContactFlowModuleAliasesCommandOutput>;
  listContactFlowModuleAliases(
    args: ListContactFlowModuleAliasesCommandInput,
    cb: (err: any, data?: ListContactFlowModuleAliasesCommandOutput) => void
  ): void;
  listContactFlowModuleAliases(
    args: ListContactFlowModuleAliasesCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: ListContactFlowModuleAliasesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListContactFlowModulesCommand}
   */
  listContactFlowModules(
    args: ListContactFlowModulesCommandInput,
    options?: ConnectRequestOptions
  ): Promise<ListContactFlowModulesCommandOutput>;
  listContactFlowModules(
    args: ListContactFlowModulesCommandInput,
    cb: (err: any, data?: ListContactFlowModulesCommandOutput) => void
  ): void;
  listContactFlowModules(
    args: ListContactFlowModulesCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: ListContactFlowModulesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListContactFlowModuleVersionsCommand}
   */
  listContactFlowModuleVersions(
    args: ListContactFlowModuleVersionsCommandInput,
    options?: ConnectRequestOptions
  ): Promise<ListContactFlowModuleVersionsCommandOutput>;
  listContactFlowModuleVersions(
    args: ListContactFlowModuleVersionsCommandInput,
    cb: (err: any, data?: ListContactFlowModuleVersionsCommandOutput) => void
  ): void;
  listContactFlowModuleVersions(
    args: ListContactFlowModuleVersionsCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: ListContactFlowModuleVersionsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListContactFlowsCommand}
   */
  listContactFlows(
    args: ListContactFlowsCommandInput,
    options?: ConnectRequestOptions
  ): Promise<ListContactFlowsCommandOutput>;
  listContactFlows(
    args: ListContactFlowsCommandInput,
    cb: (err: any, data?: ListContactFlowsCommandOutput) => void
  ): void;
  listContactFlows(
    args: ListContactFlowsCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: ListContactFlowsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListContactFlowVersionsCommand}
   */
  listContactFlowVersions(
    args: ListContactFlowVersionsCommandInput,
    options?: ConnectRequestOptions
  ): Promise<ListContactFlowVersionsCommandOutput>;
  listContactFlowVersions(
    args: ListContactFlowVersionsCommandInput,
    cb: (err: any, data?: ListContactFlowVersionsCommandOutput) => void
  ): void;
  listContactFlowVersions(
    args: ListContactFlowVersionsCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: ListContactFlowVersionsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListContactReferencesCommand}
   */
  listContactReferences(
    args: ListContactReferencesCommandInput,
    options?: ConnectRequestOptions
  ): Promise<ListContactReferencesCommandOutput>;
  listContactReferences(
    args: ListContactReferencesCommandInput,
    cb: (err: any, data?: ListContactReferencesCommandOutput) => void
  ): void;
  listContactReferences(
    args: ListContactReferencesCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: ListContactReferencesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListDataTableAttributesCommand}
   */
  listDataTableAttributes(
    args: ListDataTableAttributesCommandInput,
    options?: ConnectRequestOptions
  ): Promise<ListDataTableAttributesCommandOutput>;
  listDataTableAttributes(
    args: ListDataTableAttributesCommandInput,
    cb: (err: any, data?: ListDataTableAttributesCommandOutput) => void
  ): void;
  listDataTableAttributes(
    args: ListDataTableAttributesCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: ListDataTableAttributesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListDataTablePrimaryValuesCommand}
   */
  listDataTablePrimaryValues(
    args: ListDataTablePrimaryValuesCommandInput,
    options?: ConnectRequestOptions
  ): Promise<ListDataTablePrimaryValuesCommandOutput>;
  listDataTablePrimaryValues(
    args: ListDataTablePrimaryValuesCommandInput,
    cb: (err: any, data?: ListDataTablePrimaryValuesCommandOutput) => void
  ): void;
  listDataTablePrimaryValues(
    args: ListDataTablePrimaryValuesCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: ListDataTablePrimaryValuesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListDataTablesCommand}
   */
  listDataTables(
    args: ListDataTablesCommandInput,
    options?: ConnectRequestOptions
  ): Promise<ListDataTablesCommandOutput>;
  listDataTables(
    args: ListDataTablesCommandInput,
    cb: (err: any, data?: ListDataTablesCommandOutput) => void
  ): void;
  listDataTables(
    args: ListDataTablesCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: ListDataTablesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListDataTableValuesCommand}
   */
  listDataTableValues(
    args: ListDataTableValuesCommandInput,
    options?: ConnectRequestOptions
  ): Promise<ListDataTableValuesCommandOutput>;
  listDataTableValues(
    args: ListDataTableValuesCommandInput,
    cb: (err: any, data?: ListDataTableValuesCommandOutput) => void
  ): void;
  listDataTableValues(
    args: ListDataTableValuesCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: ListDataTableValuesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListDefaultVocabulariesCommand}
   */
  listDefaultVocabularies(
    args: ListDefaultVocabulariesCommandInput,
    options?: ConnectRequestOptions
  ): Promise<ListDefaultVocabulariesCommandOutput>;
  listDefaultVocabularies(
    args: ListDefaultVocabulariesCommandInput,
    cb: (err: any, data?: ListDefaultVocabulariesCommandOutput) => void
  ): void;
  listDefaultVocabularies(
    args: ListDefaultVocabulariesCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: ListDefaultVocabulariesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListEntitySecurityProfilesCommand}
   */
  listEntitySecurityProfiles(
    args: ListEntitySecurityProfilesCommandInput,
    options?: ConnectRequestOptions
  ): Promise<ListEntitySecurityProfilesCommandOutput>;
  listEntitySecurityProfiles(
    args: ListEntitySecurityProfilesCommandInput,
    cb: (err: any, data?: ListEntitySecurityProfilesCommandOutput) => void
  ): void;
  listEntitySecurityProfiles(
    args: ListEntitySecurityProfilesCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: ListEntitySecurityProfilesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListEvaluationFormAIVersionsCommand}
   */
  listEvaluationFormAIVersions(
    args: ListEvaluationFormAIVersionsCommandInput,
    options?: ConnectRequestOptions
  ): Promise<ListEvaluationFormAIVersionsCommandOutput>;
  listEvaluationFormAIVersions(
    args: ListEvaluationFormAIVersionsCommandInput,
    cb: (err: any, data?: ListEvaluationFormAIVersionsCommandOutput) => void
  ): void;
  listEvaluationFormAIVersions(
    args: ListEvaluationFormAIVersionsCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: ListEvaluationFormAIVersionsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListEvaluationFormsCommand}
   */
  listEvaluationForms(
    args: ListEvaluationFormsCommandInput,
    options?: ConnectRequestOptions
  ): Promise<ListEvaluationFormsCommandOutput>;
  listEvaluationForms(
    args: ListEvaluationFormsCommandInput,
    cb: (err: any, data?: ListEvaluationFormsCommandOutput) => void
  ): void;
  listEvaluationForms(
    args: ListEvaluationFormsCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: ListEvaluationFormsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListEvaluationFormVersionsCommand}
   */
  listEvaluationFormVersions(
    args: ListEvaluationFormVersionsCommandInput,
    options?: ConnectRequestOptions
  ): Promise<ListEvaluationFormVersionsCommandOutput>;
  listEvaluationFormVersions(
    args: ListEvaluationFormVersionsCommandInput,
    cb: (err: any, data?: ListEvaluationFormVersionsCommandOutput) => void
  ): void;
  listEvaluationFormVersions(
    args: ListEvaluationFormVersionsCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: ListEvaluationFormVersionsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListExtractionDefinitionsCommand}
   */
  listExtractionDefinitions(
    args: ListExtractionDefinitionsCommandInput,
    options?: ConnectRequestOptions
  ): Promise<ListExtractionDefinitionsCommandOutput>;
  listExtractionDefinitions(
    args: ListExtractionDefinitionsCommandInput,
    cb: (err: any, data?: ListExtractionDefinitionsCommandOutput) => void
  ): void;
  listExtractionDefinitions(
    args: ListExtractionDefinitionsCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: ListExtractionDefinitionsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListFlowAssociationsCommand}
   */
  listFlowAssociations(
    args: ListFlowAssociationsCommandInput,
    options?: ConnectRequestOptions
  ): Promise<ListFlowAssociationsCommandOutput>;
  listFlowAssociations(
    args: ListFlowAssociationsCommandInput,
    cb: (err: any, data?: ListFlowAssociationsCommandOutput) => void
  ): void;
  listFlowAssociations(
    args: ListFlowAssociationsCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: ListFlowAssociationsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListHoursOfOperationOverridesCommand}
   */
  listHoursOfOperationOverrides(
    args: ListHoursOfOperationOverridesCommandInput,
    options?: ConnectRequestOptions
  ): Promise<ListHoursOfOperationOverridesCommandOutput>;
  listHoursOfOperationOverrides(
    args: ListHoursOfOperationOverridesCommandInput,
    cb: (err: any, data?: ListHoursOfOperationOverridesCommandOutput) => void
  ): void;
  listHoursOfOperationOverrides(
    args: ListHoursOfOperationOverridesCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: ListHoursOfOperationOverridesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListHoursOfOperationsCommand}
   */
  listHoursOfOperations(
    args: ListHoursOfOperationsCommandInput,
    options?: ConnectRequestOptions
  ): Promise<ListHoursOfOperationsCommandOutput>;
  listHoursOfOperations(
    args: ListHoursOfOperationsCommandInput,
    cb: (err: any, data?: ListHoursOfOperationsCommandOutput) => void
  ): void;
  listHoursOfOperations(
    args: ListHoursOfOperationsCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: ListHoursOfOperationsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListInstanceAttributesCommand}
   */
  listInstanceAttributes(
    args: ListInstanceAttributesCommandInput,
    options?: ConnectRequestOptions
  ): Promise<ListInstanceAttributesCommandOutput>;
  listInstanceAttributes(
    args: ListInstanceAttributesCommandInput,
    cb: (err: any, data?: ListInstanceAttributesCommandOutput) => void
  ): void;
  listInstanceAttributes(
    args: ListInstanceAttributesCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: ListInstanceAttributesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListInstancesCommand}
   */
  listInstances(): Promise<ListInstancesCommandOutput>;
  listInstances(
    args: ListInstancesCommandInput,
    options?: ConnectRequestOptions
  ): Promise<ListInstancesCommandOutput>;
  listInstances(
    args: ListInstancesCommandInput,
    cb: (err: any, data?: ListInstancesCommandOutput) => void
  ): void;
  listInstances(
    args: ListInstancesCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: ListInstancesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListInstanceStorageConfigsCommand}
   */
  listInstanceStorageConfigs(
    args: ListInstanceStorageConfigsCommandInput,
    options?: ConnectRequestOptions
  ): Promise<ListInstanceStorageConfigsCommandOutput>;
  listInstanceStorageConfigs(
    args: ListInstanceStorageConfigsCommandInput,
    cb: (err: any, data?: ListInstanceStorageConfigsCommandOutput) => void
  ): void;
  listInstanceStorageConfigs(
    args: ListInstanceStorageConfigsCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: ListInstanceStorageConfigsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListIntegrationAssociationsCommand}
   */
  listIntegrationAssociations(
    args: ListIntegrationAssociationsCommandInput,
    options?: ConnectRequestOptions
  ): Promise<ListIntegrationAssociationsCommandOutput>;
  listIntegrationAssociations(
    args: ListIntegrationAssociationsCommandInput,
    cb: (err: any, data?: ListIntegrationAssociationsCommandOutput) => void
  ): void;
  listIntegrationAssociations(
    args: ListIntegrationAssociationsCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: ListIntegrationAssociationsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListLambdaFunctionsCommand}
   */
  listLambdaFunctions(
    args: ListLambdaFunctionsCommandInput,
    options?: ConnectRequestOptions
  ): Promise<ListLambdaFunctionsCommandOutput>;
  listLambdaFunctions(
    args: ListLambdaFunctionsCommandInput,
    cb: (err: any, data?: ListLambdaFunctionsCommandOutput) => void
  ): void;
  listLambdaFunctions(
    args: ListLambdaFunctionsCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: ListLambdaFunctionsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListLexBotsCommand}
   */
  listLexBots(
    args: ListLexBotsCommandInput,
    options?: ConnectRequestOptions
  ): Promise<ListLexBotsCommandOutput>;
  listLexBots(
    args: ListLexBotsCommandInput,
    cb: (err: any, data?: ListLexBotsCommandOutput) => void
  ): void;
  listLexBots(
    args: ListLexBotsCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: ListLexBotsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListMetricsCommand}
   */
  listMetrics(
    args: ListMetricsCommandInput,
    options?: ConnectRequestOptions
  ): Promise<ListMetricsCommandOutput>;
  listMetrics(
    args: ListMetricsCommandInput,
    cb: (err: any, data?: ListMetricsCommandOutput) => void
  ): void;
  listMetrics(
    args: ListMetricsCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: ListMetricsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListNotificationsCommand}
   */
  listNotifications(
    args: ListNotificationsCommandInput,
    options?: ConnectRequestOptions
  ): Promise<ListNotificationsCommandOutput>;
  listNotifications(
    args: ListNotificationsCommandInput,
    cb: (err: any, data?: ListNotificationsCommandOutput) => void
  ): void;
  listNotifications(
    args: ListNotificationsCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: ListNotificationsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListPhoneNumbersCommand}
   */
  listPhoneNumbers(
    args: ListPhoneNumbersCommandInput,
    options?: ConnectRequestOptions
  ): Promise<ListPhoneNumbersCommandOutput>;
  listPhoneNumbers(
    args: ListPhoneNumbersCommandInput,
    cb: (err: any, data?: ListPhoneNumbersCommandOutput) => void
  ): void;
  listPhoneNumbers(
    args: ListPhoneNumbersCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: ListPhoneNumbersCommandOutput) => void
  ): void;

  /**
   * @see {@link ListPhoneNumbersV2Command}
   */
  listPhoneNumbersV2(): Promise<ListPhoneNumbersV2CommandOutput>;
  listPhoneNumbersV2(
    args: ListPhoneNumbersV2CommandInput,
    options?: ConnectRequestOptions
  ): Promise<ListPhoneNumbersV2CommandOutput>;
  listPhoneNumbersV2(
    args: ListPhoneNumbersV2CommandInput,
    cb: (err: any, data?: ListPhoneNumbersV2CommandOutput) => void
  ): void;
  listPhoneNumbersV2(
    args: ListPhoneNumbersV2CommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: ListPhoneNumbersV2CommandOutput) => void
  ): void;

  /**
   * @see {@link ListPredefinedAttributesCommand}
   */
  listPredefinedAttributes(
    args: ListPredefinedAttributesCommandInput,
    options?: ConnectRequestOptions
  ): Promise<ListPredefinedAttributesCommandOutput>;
  listPredefinedAttributes(
    args: ListPredefinedAttributesCommandInput,
    cb: (err: any, data?: ListPredefinedAttributesCommandOutput) => void
  ): void;
  listPredefinedAttributes(
    args: ListPredefinedAttributesCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: ListPredefinedAttributesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListPromptsCommand}
   */
  listPrompts(
    args: ListPromptsCommandInput,
    options?: ConnectRequestOptions
  ): Promise<ListPromptsCommandOutput>;
  listPrompts(
    args: ListPromptsCommandInput,
    cb: (err: any, data?: ListPromptsCommandOutput) => void
  ): void;
  listPrompts(
    args: ListPromptsCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: ListPromptsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListQueueEmailAddressesCommand}
   */
  listQueueEmailAddresses(
    args: ListQueueEmailAddressesCommandInput,
    options?: ConnectRequestOptions
  ): Promise<ListQueueEmailAddressesCommandOutput>;
  listQueueEmailAddresses(
    args: ListQueueEmailAddressesCommandInput,
    cb: (err: any, data?: ListQueueEmailAddressesCommandOutput) => void
  ): void;
  listQueueEmailAddresses(
    args: ListQueueEmailAddressesCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: ListQueueEmailAddressesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListQueueQuickConnectsCommand}
   */
  listQueueQuickConnects(
    args: ListQueueQuickConnectsCommandInput,
    options?: ConnectRequestOptions
  ): Promise<ListQueueQuickConnectsCommandOutput>;
  listQueueQuickConnects(
    args: ListQueueQuickConnectsCommandInput,
    cb: (err: any, data?: ListQueueQuickConnectsCommandOutput) => void
  ): void;
  listQueueQuickConnects(
    args: ListQueueQuickConnectsCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: ListQueueQuickConnectsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListQueuesCommand}
   */
  listQueues(
    args: ListQueuesCommandInput,
    options?: ConnectRequestOptions
  ): Promise<ListQueuesCommandOutput>;
  listQueues(
    args: ListQueuesCommandInput,
    cb: (err: any, data?: ListQueuesCommandOutput) => void
  ): void;
  listQueues(
    args: ListQueuesCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: ListQueuesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListQuickConnectsCommand}
   */
  listQuickConnects(
    args: ListQuickConnectsCommandInput,
    options?: ConnectRequestOptions
  ): Promise<ListQuickConnectsCommandOutput>;
  listQuickConnects(
    args: ListQuickConnectsCommandInput,
    cb: (err: any, data?: ListQuickConnectsCommandOutput) => void
  ): void;
  listQuickConnects(
    args: ListQuickConnectsCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: ListQuickConnectsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListRealtimeContactAnalysisSegmentsV2Command}
   */
  listRealtimeContactAnalysisSegmentsV2(
    args: ListRealtimeContactAnalysisSegmentsV2CommandInput,
    options?: ConnectRequestOptions
  ): Promise<ListRealtimeContactAnalysisSegmentsV2CommandOutput>;
  listRealtimeContactAnalysisSegmentsV2(
    args: ListRealtimeContactAnalysisSegmentsV2CommandInput,
    cb: (err: any, data?: ListRealtimeContactAnalysisSegmentsV2CommandOutput) => void
  ): void;
  listRealtimeContactAnalysisSegmentsV2(
    args: ListRealtimeContactAnalysisSegmentsV2CommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: ListRealtimeContactAnalysisSegmentsV2CommandOutput) => void
  ): void;

  /**
   * @see {@link ListReplicationFindingsCommand}
   */
  listReplicationFindings(
    args: ListReplicationFindingsCommandInput,
    options?: ConnectRequestOptions
  ): Promise<ListReplicationFindingsCommandOutput>;
  listReplicationFindings(
    args: ListReplicationFindingsCommandInput,
    cb: (err: any, data?: ListReplicationFindingsCommandOutput) => void
  ): void;
  listReplicationFindings(
    args: ListReplicationFindingsCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: ListReplicationFindingsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListRoutingProfileManualAssignmentQueuesCommand}
   */
  listRoutingProfileManualAssignmentQueues(
    args: ListRoutingProfileManualAssignmentQueuesCommandInput,
    options?: ConnectRequestOptions
  ): Promise<ListRoutingProfileManualAssignmentQueuesCommandOutput>;
  listRoutingProfileManualAssignmentQueues(
    args: ListRoutingProfileManualAssignmentQueuesCommandInput,
    cb: (err: any, data?: ListRoutingProfileManualAssignmentQueuesCommandOutput) => void
  ): void;
  listRoutingProfileManualAssignmentQueues(
    args: ListRoutingProfileManualAssignmentQueuesCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: ListRoutingProfileManualAssignmentQueuesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListRoutingProfileQueuesCommand}
   */
  listRoutingProfileQueues(
    args: ListRoutingProfileQueuesCommandInput,
    options?: ConnectRequestOptions
  ): Promise<ListRoutingProfileQueuesCommandOutput>;
  listRoutingProfileQueues(
    args: ListRoutingProfileQueuesCommandInput,
    cb: (err: any, data?: ListRoutingProfileQueuesCommandOutput) => void
  ): void;
  listRoutingProfileQueues(
    args: ListRoutingProfileQueuesCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: ListRoutingProfileQueuesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListRoutingProfilesCommand}
   */
  listRoutingProfiles(
    args: ListRoutingProfilesCommandInput,
    options?: ConnectRequestOptions
  ): Promise<ListRoutingProfilesCommandOutput>;
  listRoutingProfiles(
    args: ListRoutingProfilesCommandInput,
    cb: (err: any, data?: ListRoutingProfilesCommandOutput) => void
  ): void;
  listRoutingProfiles(
    args: ListRoutingProfilesCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: ListRoutingProfilesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListRulesCommand}
   */
  listRules(
    args: ListRulesCommandInput,
    options?: ConnectRequestOptions
  ): Promise<ListRulesCommandOutput>;
  listRules(
    args: ListRulesCommandInput,
    cb: (err: any, data?: ListRulesCommandOutput) => void
  ): void;
  listRules(
    args: ListRulesCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: ListRulesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListSecurityKeysCommand}
   */
  listSecurityKeys(
    args: ListSecurityKeysCommandInput,
    options?: ConnectRequestOptions
  ): Promise<ListSecurityKeysCommandOutput>;
  listSecurityKeys(
    args: ListSecurityKeysCommandInput,
    cb: (err: any, data?: ListSecurityKeysCommandOutput) => void
  ): void;
  listSecurityKeys(
    args: ListSecurityKeysCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: ListSecurityKeysCommandOutput) => void
  ): void;

  /**
   * @see {@link ListSecurityProfileAIAgentsCommand}
   */
  listSecurityProfileAIAgents(
    args: ListSecurityProfileAIAgentsCommandInput,
    options?: ConnectRequestOptions
  ): Promise<ListSecurityProfileAIAgentsCommandOutput>;
  listSecurityProfileAIAgents(
    args: ListSecurityProfileAIAgentsCommandInput,
    cb: (err: any, data?: ListSecurityProfileAIAgentsCommandOutput) => void
  ): void;
  listSecurityProfileAIAgents(
    args: ListSecurityProfileAIAgentsCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: ListSecurityProfileAIAgentsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListSecurityProfileApplicationsCommand}
   */
  listSecurityProfileApplications(
    args: ListSecurityProfileApplicationsCommandInput,
    options?: ConnectRequestOptions
  ): Promise<ListSecurityProfileApplicationsCommandOutput>;
  listSecurityProfileApplications(
    args: ListSecurityProfileApplicationsCommandInput,
    cb: (err: any, data?: ListSecurityProfileApplicationsCommandOutput) => void
  ): void;
  listSecurityProfileApplications(
    args: ListSecurityProfileApplicationsCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: ListSecurityProfileApplicationsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListSecurityProfileFlowModulesCommand}
   */
  listSecurityProfileFlowModules(
    args: ListSecurityProfileFlowModulesCommandInput,
    options?: ConnectRequestOptions
  ): Promise<ListSecurityProfileFlowModulesCommandOutput>;
  listSecurityProfileFlowModules(
    args: ListSecurityProfileFlowModulesCommandInput,
    cb: (err: any, data?: ListSecurityProfileFlowModulesCommandOutput) => void
  ): void;
  listSecurityProfileFlowModules(
    args: ListSecurityProfileFlowModulesCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: ListSecurityProfileFlowModulesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListSecurityProfilePermissionsCommand}
   */
  listSecurityProfilePermissions(
    args: ListSecurityProfilePermissionsCommandInput,
    options?: ConnectRequestOptions
  ): Promise<ListSecurityProfilePermissionsCommandOutput>;
  listSecurityProfilePermissions(
    args: ListSecurityProfilePermissionsCommandInput,
    cb: (err: any, data?: ListSecurityProfilePermissionsCommandOutput) => void
  ): void;
  listSecurityProfilePermissions(
    args: ListSecurityProfilePermissionsCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: ListSecurityProfilePermissionsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListSecurityProfilesCommand}
   */
  listSecurityProfiles(
    args: ListSecurityProfilesCommandInput,
    options?: ConnectRequestOptions
  ): Promise<ListSecurityProfilesCommandOutput>;
  listSecurityProfiles(
    args: ListSecurityProfilesCommandInput,
    cb: (err: any, data?: ListSecurityProfilesCommandOutput) => void
  ): void;
  listSecurityProfiles(
    args: ListSecurityProfilesCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: ListSecurityProfilesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListTagsForResourceCommand}
   */
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    options?: ConnectRequestOptions
  ): Promise<ListTagsForResourceCommandOutput>;
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    cb: (err: any, data?: ListTagsForResourceCommandOutput) => void
  ): void;
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: ListTagsForResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link ListTaskTemplatesCommand}
   */
  listTaskTemplates(
    args: ListTaskTemplatesCommandInput,
    options?: ConnectRequestOptions
  ): Promise<ListTaskTemplatesCommandOutput>;
  listTaskTemplates(
    args: ListTaskTemplatesCommandInput,
    cb: (err: any, data?: ListTaskTemplatesCommandOutput) => void
  ): void;
  listTaskTemplates(
    args: ListTaskTemplatesCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: ListTaskTemplatesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListTestCaseExecutionRecordsCommand}
   */
  listTestCaseExecutionRecords(
    args: ListTestCaseExecutionRecordsCommandInput,
    options?: ConnectRequestOptions
  ): Promise<ListTestCaseExecutionRecordsCommandOutput>;
  listTestCaseExecutionRecords(
    args: ListTestCaseExecutionRecordsCommandInput,
    cb: (err: any, data?: ListTestCaseExecutionRecordsCommandOutput) => void
  ): void;
  listTestCaseExecutionRecords(
    args: ListTestCaseExecutionRecordsCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: ListTestCaseExecutionRecordsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListTestCaseExecutionsCommand}
   */
  listTestCaseExecutions(
    args: ListTestCaseExecutionsCommandInput,
    options?: ConnectRequestOptions
  ): Promise<ListTestCaseExecutionsCommandOutput>;
  listTestCaseExecutions(
    args: ListTestCaseExecutionsCommandInput,
    cb: (err: any, data?: ListTestCaseExecutionsCommandOutput) => void
  ): void;
  listTestCaseExecutions(
    args: ListTestCaseExecutionsCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: ListTestCaseExecutionsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListTestCasesCommand}
   */
  listTestCases(
    args: ListTestCasesCommandInput,
    options?: ConnectRequestOptions
  ): Promise<ListTestCasesCommandOutput>;
  listTestCases(
    args: ListTestCasesCommandInput,
    cb: (err: any, data?: ListTestCasesCommandOutput) => void
  ): void;
  listTestCases(
    args: ListTestCasesCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: ListTestCasesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListTrafficDistributionGroupsCommand}
   */
  listTrafficDistributionGroups(): Promise<ListTrafficDistributionGroupsCommandOutput>;
  listTrafficDistributionGroups(
    args: ListTrafficDistributionGroupsCommandInput,
    options?: ConnectRequestOptions
  ): Promise<ListTrafficDistributionGroupsCommandOutput>;
  listTrafficDistributionGroups(
    args: ListTrafficDistributionGroupsCommandInput,
    cb: (err: any, data?: ListTrafficDistributionGroupsCommandOutput) => void
  ): void;
  listTrafficDistributionGroups(
    args: ListTrafficDistributionGroupsCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: ListTrafficDistributionGroupsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListTrafficDistributionGroupUsersCommand}
   */
  listTrafficDistributionGroupUsers(
    args: ListTrafficDistributionGroupUsersCommandInput,
    options?: ConnectRequestOptions
  ): Promise<ListTrafficDistributionGroupUsersCommandOutput>;
  listTrafficDistributionGroupUsers(
    args: ListTrafficDistributionGroupUsersCommandInput,
    cb: (err: any, data?: ListTrafficDistributionGroupUsersCommandOutput) => void
  ): void;
  listTrafficDistributionGroupUsers(
    args: ListTrafficDistributionGroupUsersCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: ListTrafficDistributionGroupUsersCommandOutput) => void
  ): void;

  /**
   * @see {@link ListUseCasesCommand}
   */
  listUseCases(
    args: ListUseCasesCommandInput,
    options?: ConnectRequestOptions
  ): Promise<ListUseCasesCommandOutput>;
  listUseCases(
    args: ListUseCasesCommandInput,
    cb: (err: any, data?: ListUseCasesCommandOutput) => void
  ): void;
  listUseCases(
    args: ListUseCasesCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: ListUseCasesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListUserHierarchyGroupsCommand}
   */
  listUserHierarchyGroups(
    args: ListUserHierarchyGroupsCommandInput,
    options?: ConnectRequestOptions
  ): Promise<ListUserHierarchyGroupsCommandOutput>;
  listUserHierarchyGroups(
    args: ListUserHierarchyGroupsCommandInput,
    cb: (err: any, data?: ListUserHierarchyGroupsCommandOutput) => void
  ): void;
  listUserHierarchyGroups(
    args: ListUserHierarchyGroupsCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: ListUserHierarchyGroupsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListUserNotificationsCommand}
   */
  listUserNotifications(
    args: ListUserNotificationsCommandInput,
    options?: ConnectRequestOptions
  ): Promise<ListUserNotificationsCommandOutput>;
  listUserNotifications(
    args: ListUserNotificationsCommandInput,
    cb: (err: any, data?: ListUserNotificationsCommandOutput) => void
  ): void;
  listUserNotifications(
    args: ListUserNotificationsCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: ListUserNotificationsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListUserProficienciesCommand}
   */
  listUserProficiencies(
    args: ListUserProficienciesCommandInput,
    options?: ConnectRequestOptions
  ): Promise<ListUserProficienciesCommandOutput>;
  listUserProficiencies(
    args: ListUserProficienciesCommandInput,
    cb: (err: any, data?: ListUserProficienciesCommandOutput) => void
  ): void;
  listUserProficiencies(
    args: ListUserProficienciesCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: ListUserProficienciesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListUsersCommand}
   */
  listUsers(
    args: ListUsersCommandInput,
    options?: ConnectRequestOptions
  ): Promise<ListUsersCommandOutput>;
  listUsers(
    args: ListUsersCommandInput,
    cb: (err: any, data?: ListUsersCommandOutput) => void
  ): void;
  listUsers(
    args: ListUsersCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: ListUsersCommandOutput) => void
  ): void;

  /**
   * @see {@link ListViewsCommand}
   */
  listViews(
    args: ListViewsCommandInput,
    options?: ConnectRequestOptions
  ): Promise<ListViewsCommandOutput>;
  listViews(
    args: ListViewsCommandInput,
    cb: (err: any, data?: ListViewsCommandOutput) => void
  ): void;
  listViews(
    args: ListViewsCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: ListViewsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListViewVersionsCommand}
   */
  listViewVersions(
    args: ListViewVersionsCommandInput,
    options?: ConnectRequestOptions
  ): Promise<ListViewVersionsCommandOutput>;
  listViewVersions(
    args: ListViewVersionsCommandInput,
    cb: (err: any, data?: ListViewVersionsCommandOutput) => void
  ): void;
  listViewVersions(
    args: ListViewVersionsCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: ListViewVersionsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListWorkspaceMediaCommand}
   */
  listWorkspaceMedia(
    args: ListWorkspaceMediaCommandInput,
    options?: ConnectRequestOptions
  ): Promise<ListWorkspaceMediaCommandOutput>;
  listWorkspaceMedia(
    args: ListWorkspaceMediaCommandInput,
    cb: (err: any, data?: ListWorkspaceMediaCommandOutput) => void
  ): void;
  listWorkspaceMedia(
    args: ListWorkspaceMediaCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: ListWorkspaceMediaCommandOutput) => void
  ): void;

  /**
   * @see {@link ListWorkspacePagesCommand}
   */
  listWorkspacePages(
    args: ListWorkspacePagesCommandInput,
    options?: ConnectRequestOptions
  ): Promise<ListWorkspacePagesCommandOutput>;
  listWorkspacePages(
    args: ListWorkspacePagesCommandInput,
    cb: (err: any, data?: ListWorkspacePagesCommandOutput) => void
  ): void;
  listWorkspacePages(
    args: ListWorkspacePagesCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: ListWorkspacePagesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListWorkspacesCommand}
   */
  listWorkspaces(
    args: ListWorkspacesCommandInput,
    options?: ConnectRequestOptions
  ): Promise<ListWorkspacesCommandOutput>;
  listWorkspaces(
    args: ListWorkspacesCommandInput,
    cb: (err: any, data?: ListWorkspacesCommandOutput) => void
  ): void;
  listWorkspaces(
    args: ListWorkspacesCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: ListWorkspacesCommandOutput) => void
  ): void;

  /**
   * @see {@link MonitorContactCommand}
   */
  monitorContact(
    args: MonitorContactCommandInput,
    options?: ConnectRequestOptions
  ): Promise<MonitorContactCommandOutput>;
  monitorContact(
    args: MonitorContactCommandInput,
    cb: (err: any, data?: MonitorContactCommandOutput) => void
  ): void;
  monitorContact(
    args: MonitorContactCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: MonitorContactCommandOutput) => void
  ): void;

  /**
   * @see {@link PauseContactCommand}
   */
  pauseContact(
    args: PauseContactCommandInput,
    options?: ConnectRequestOptions
  ): Promise<PauseContactCommandOutput>;
  pauseContact(
    args: PauseContactCommandInput,
    cb: (err: any, data?: PauseContactCommandOutput) => void
  ): void;
  pauseContact(
    args: PauseContactCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: PauseContactCommandOutput) => void
  ): void;

  /**
   * @see {@link PutUserStatusCommand}
   */
  putUserStatus(
    args: PutUserStatusCommandInput,
    options?: ConnectRequestOptions
  ): Promise<PutUserStatusCommandOutput>;
  putUserStatus(
    args: PutUserStatusCommandInput,
    cb: (err: any, data?: PutUserStatusCommandOutput) => void
  ): void;
  putUserStatus(
    args: PutUserStatusCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: PutUserStatusCommandOutput) => void
  ): void;

  /**
   * @see {@link ReleasePhoneNumberCommand}
   */
  releasePhoneNumber(
    args: ReleasePhoneNumberCommandInput,
    options?: ConnectRequestOptions
  ): Promise<ReleasePhoneNumberCommandOutput>;
  releasePhoneNumber(
    args: ReleasePhoneNumberCommandInput,
    cb: (err: any, data?: ReleasePhoneNumberCommandOutput) => void
  ): void;
  releasePhoneNumber(
    args: ReleasePhoneNumberCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: ReleasePhoneNumberCommandOutput) => void
  ): void;

  /**
   * @see {@link ReplicateInstanceCommand}
   */
  replicateInstance(
    args: ReplicateInstanceCommandInput,
    options?: ConnectRequestOptions
  ): Promise<ReplicateInstanceCommandOutput>;
  replicateInstance(
    args: ReplicateInstanceCommandInput,
    cb: (err: any, data?: ReplicateInstanceCommandOutput) => void
  ): void;
  replicateInstance(
    args: ReplicateInstanceCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: ReplicateInstanceCommandOutput) => void
  ): void;

  /**
   * @see {@link ResumeContactCommand}
   */
  resumeContact(
    args: ResumeContactCommandInput,
    options?: ConnectRequestOptions
  ): Promise<ResumeContactCommandOutput>;
  resumeContact(
    args: ResumeContactCommandInput,
    cb: (err: any, data?: ResumeContactCommandOutput) => void
  ): void;
  resumeContact(
    args: ResumeContactCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: ResumeContactCommandOutput) => void
  ): void;

  /**
   * @see {@link ResumeContactRecordingCommand}
   */
  resumeContactRecording(
    args: ResumeContactRecordingCommandInput,
    options?: ConnectRequestOptions
  ): Promise<ResumeContactRecordingCommandOutput>;
  resumeContactRecording(
    args: ResumeContactRecordingCommandInput,
    cb: (err: any, data?: ResumeContactRecordingCommandOutput) => void
  ): void;
  resumeContactRecording(
    args: ResumeContactRecordingCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: ResumeContactRecordingCommandOutput) => void
  ): void;

  /**
   * @see {@link SearchAgentStatusesCommand}
   */
  searchAgentStatuses(
    args: SearchAgentStatusesCommandInput,
    options?: ConnectRequestOptions
  ): Promise<SearchAgentStatusesCommandOutput>;
  searchAgentStatuses(
    args: SearchAgentStatusesCommandInput,
    cb: (err: any, data?: SearchAgentStatusesCommandOutput) => void
  ): void;
  searchAgentStatuses(
    args: SearchAgentStatusesCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: SearchAgentStatusesCommandOutput) => void
  ): void;

  /**
   * @see {@link SearchAnalyticsDashboardsCommand}
   */
  searchAnalyticsDashboards(
    args: SearchAnalyticsDashboardsCommandInput,
    options?: ConnectRequestOptions
  ): Promise<SearchAnalyticsDashboardsCommandOutput>;
  searchAnalyticsDashboards(
    args: SearchAnalyticsDashboardsCommandInput,
    cb: (err: any, data?: SearchAnalyticsDashboardsCommandOutput) => void
  ): void;
  searchAnalyticsDashboards(
    args: SearchAnalyticsDashboardsCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: SearchAnalyticsDashboardsCommandOutput) => void
  ): void;

  /**
   * @see {@link SearchAnalyticsWidgetsCommand}
   */
  searchAnalyticsWidgets(
    args: SearchAnalyticsWidgetsCommandInput,
    options?: ConnectRequestOptions
  ): Promise<SearchAnalyticsWidgetsCommandOutput>;
  searchAnalyticsWidgets(
    args: SearchAnalyticsWidgetsCommandInput,
    cb: (err: any, data?: SearchAnalyticsWidgetsCommandOutput) => void
  ): void;
  searchAnalyticsWidgets(
    args: SearchAnalyticsWidgetsCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: SearchAnalyticsWidgetsCommandOutput) => void
  ): void;

  /**
   * @see {@link SearchAvailablePhoneNumbersCommand}
   */
  searchAvailablePhoneNumbers(
    args: SearchAvailablePhoneNumbersCommandInput,
    options?: ConnectRequestOptions
  ): Promise<SearchAvailablePhoneNumbersCommandOutput>;
  searchAvailablePhoneNumbers(
    args: SearchAvailablePhoneNumbersCommandInput,
    cb: (err: any, data?: SearchAvailablePhoneNumbersCommandOutput) => void
  ): void;
  searchAvailablePhoneNumbers(
    args: SearchAvailablePhoneNumbersCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: SearchAvailablePhoneNumbersCommandOutput) => void
  ): void;

  /**
   * @see {@link SearchContactEvaluationsCommand}
   */
  searchContactEvaluations(
    args: SearchContactEvaluationsCommandInput,
    options?: ConnectRequestOptions
  ): Promise<SearchContactEvaluationsCommandOutput>;
  searchContactEvaluations(
    args: SearchContactEvaluationsCommandInput,
    cb: (err: any, data?: SearchContactEvaluationsCommandOutput) => void
  ): void;
  searchContactEvaluations(
    args: SearchContactEvaluationsCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: SearchContactEvaluationsCommandOutput) => void
  ): void;

  /**
   * @see {@link SearchContactFlowModulesCommand}
   */
  searchContactFlowModules(
    args: SearchContactFlowModulesCommandInput,
    options?: ConnectRequestOptions
  ): Promise<SearchContactFlowModulesCommandOutput>;
  searchContactFlowModules(
    args: SearchContactFlowModulesCommandInput,
    cb: (err: any, data?: SearchContactFlowModulesCommandOutput) => void
  ): void;
  searchContactFlowModules(
    args: SearchContactFlowModulesCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: SearchContactFlowModulesCommandOutput) => void
  ): void;

  /**
   * @see {@link SearchContactFlowsCommand}
   */
  searchContactFlows(
    args: SearchContactFlowsCommandInput,
    options?: ConnectRequestOptions
  ): Promise<SearchContactFlowsCommandOutput>;
  searchContactFlows(
    args: SearchContactFlowsCommandInput,
    cb: (err: any, data?: SearchContactFlowsCommandOutput) => void
  ): void;
  searchContactFlows(
    args: SearchContactFlowsCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: SearchContactFlowsCommandOutput) => void
  ): void;

  /**
   * @see {@link SearchContactsCommand}
   */
  searchContacts(
    args: SearchContactsCommandInput,
    options?: ConnectRequestOptions
  ): Promise<SearchContactsCommandOutput>;
  searchContacts(
    args: SearchContactsCommandInput,
    cb: (err: any, data?: SearchContactsCommandOutput) => void
  ): void;
  searchContacts(
    args: SearchContactsCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: SearchContactsCommandOutput) => void
  ): void;

  /**
   * @see {@link SearchDataTablesCommand}
   */
  searchDataTables(
    args: SearchDataTablesCommandInput,
    options?: ConnectRequestOptions
  ): Promise<SearchDataTablesCommandOutput>;
  searchDataTables(
    args: SearchDataTablesCommandInput,
    cb: (err: any, data?: SearchDataTablesCommandOutput) => void
  ): void;
  searchDataTables(
    args: SearchDataTablesCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: SearchDataTablesCommandOutput) => void
  ): void;

  /**
   * @see {@link SearchEmailAddressesCommand}
   */
  searchEmailAddresses(
    args: SearchEmailAddressesCommandInput,
    options?: ConnectRequestOptions
  ): Promise<SearchEmailAddressesCommandOutput>;
  searchEmailAddresses(
    args: SearchEmailAddressesCommandInput,
    cb: (err: any, data?: SearchEmailAddressesCommandOutput) => void
  ): void;
  searchEmailAddresses(
    args: SearchEmailAddressesCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: SearchEmailAddressesCommandOutput) => void
  ): void;

  /**
   * @see {@link SearchEvaluationFormsCommand}
   */
  searchEvaluationForms(
    args: SearchEvaluationFormsCommandInput,
    options?: ConnectRequestOptions
  ): Promise<SearchEvaluationFormsCommandOutput>;
  searchEvaluationForms(
    args: SearchEvaluationFormsCommandInput,
    cb: (err: any, data?: SearchEvaluationFormsCommandOutput) => void
  ): void;
  searchEvaluationForms(
    args: SearchEvaluationFormsCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: SearchEvaluationFormsCommandOutput) => void
  ): void;

  /**
   * @see {@link SearchHoursOfOperationOverridesCommand}
   */
  searchHoursOfOperationOverrides(
    args: SearchHoursOfOperationOverridesCommandInput,
    options?: ConnectRequestOptions
  ): Promise<SearchHoursOfOperationOverridesCommandOutput>;
  searchHoursOfOperationOverrides(
    args: SearchHoursOfOperationOverridesCommandInput,
    cb: (err: any, data?: SearchHoursOfOperationOverridesCommandOutput) => void
  ): void;
  searchHoursOfOperationOverrides(
    args: SearchHoursOfOperationOverridesCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: SearchHoursOfOperationOverridesCommandOutput) => void
  ): void;

  /**
   * @see {@link SearchHoursOfOperationsCommand}
   */
  searchHoursOfOperations(
    args: SearchHoursOfOperationsCommandInput,
    options?: ConnectRequestOptions
  ): Promise<SearchHoursOfOperationsCommandOutput>;
  searchHoursOfOperations(
    args: SearchHoursOfOperationsCommandInput,
    cb: (err: any, data?: SearchHoursOfOperationsCommandOutput) => void
  ): void;
  searchHoursOfOperations(
    args: SearchHoursOfOperationsCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: SearchHoursOfOperationsCommandOutput) => void
  ): void;

  /**
   * @see {@link SearchMetricsCommand}
   */
  searchMetrics(
    args: SearchMetricsCommandInput,
    options?: ConnectRequestOptions
  ): Promise<SearchMetricsCommandOutput>;
  searchMetrics(
    args: SearchMetricsCommandInput,
    cb: (err: any, data?: SearchMetricsCommandOutput) => void
  ): void;
  searchMetrics(
    args: SearchMetricsCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: SearchMetricsCommandOutput) => void
  ): void;

  /**
   * @see {@link SearchNotificationsCommand}
   */
  searchNotifications(
    args: SearchNotificationsCommandInput,
    options?: ConnectRequestOptions
  ): Promise<SearchNotificationsCommandOutput>;
  searchNotifications(
    args: SearchNotificationsCommandInput,
    cb: (err: any, data?: SearchNotificationsCommandOutput) => void
  ): void;
  searchNotifications(
    args: SearchNotificationsCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: SearchNotificationsCommandOutput) => void
  ): void;

  /**
   * @see {@link SearchPredefinedAttributesCommand}
   */
  searchPredefinedAttributes(
    args: SearchPredefinedAttributesCommandInput,
    options?: ConnectRequestOptions
  ): Promise<SearchPredefinedAttributesCommandOutput>;
  searchPredefinedAttributes(
    args: SearchPredefinedAttributesCommandInput,
    cb: (err: any, data?: SearchPredefinedAttributesCommandOutput) => void
  ): void;
  searchPredefinedAttributes(
    args: SearchPredefinedAttributesCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: SearchPredefinedAttributesCommandOutput) => void
  ): void;

  /**
   * @see {@link SearchPromptsCommand}
   */
  searchPrompts(
    args: SearchPromptsCommandInput,
    options?: ConnectRequestOptions
  ): Promise<SearchPromptsCommandOutput>;
  searchPrompts(
    args: SearchPromptsCommandInput,
    cb: (err: any, data?: SearchPromptsCommandOutput) => void
  ): void;
  searchPrompts(
    args: SearchPromptsCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: SearchPromptsCommandOutput) => void
  ): void;

  /**
   * @see {@link SearchQueuesCommand}
   */
  searchQueues(
    args: SearchQueuesCommandInput,
    options?: ConnectRequestOptions
  ): Promise<SearchQueuesCommandOutput>;
  searchQueues(
    args: SearchQueuesCommandInput,
    cb: (err: any, data?: SearchQueuesCommandOutput) => void
  ): void;
  searchQueues(
    args: SearchQueuesCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: SearchQueuesCommandOutput) => void
  ): void;

  /**
   * @see {@link SearchQuickConnectsCommand}
   */
  searchQuickConnects(
    args: SearchQuickConnectsCommandInput,
    options?: ConnectRequestOptions
  ): Promise<SearchQuickConnectsCommandOutput>;
  searchQuickConnects(
    args: SearchQuickConnectsCommandInput,
    cb: (err: any, data?: SearchQuickConnectsCommandOutput) => void
  ): void;
  searchQuickConnects(
    args: SearchQuickConnectsCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: SearchQuickConnectsCommandOutput) => void
  ): void;

  /**
   * @see {@link SearchResourceTagsCommand}
   */
  searchResourceTags(
    args: SearchResourceTagsCommandInput,
    options?: ConnectRequestOptions
  ): Promise<SearchResourceTagsCommandOutput>;
  searchResourceTags(
    args: SearchResourceTagsCommandInput,
    cb: (err: any, data?: SearchResourceTagsCommandOutput) => void
  ): void;
  searchResourceTags(
    args: SearchResourceTagsCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: SearchResourceTagsCommandOutput) => void
  ): void;

  /**
   * @see {@link SearchRoutingProfilesCommand}
   */
  searchRoutingProfiles(
    args: SearchRoutingProfilesCommandInput,
    options?: ConnectRequestOptions
  ): Promise<SearchRoutingProfilesCommandOutput>;
  searchRoutingProfiles(
    args: SearchRoutingProfilesCommandInput,
    cb: (err: any, data?: SearchRoutingProfilesCommandOutput) => void
  ): void;
  searchRoutingProfiles(
    args: SearchRoutingProfilesCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: SearchRoutingProfilesCommandOutput) => void
  ): void;

  /**
   * @see {@link SearchRulesCommand}
   */
  searchRules(
    args: SearchRulesCommandInput,
    options?: ConnectRequestOptions
  ): Promise<SearchRulesCommandOutput>;
  searchRules(
    args: SearchRulesCommandInput,
    cb: (err: any, data?: SearchRulesCommandOutput) => void
  ): void;
  searchRules(
    args: SearchRulesCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: SearchRulesCommandOutput) => void
  ): void;

  /**
   * @see {@link SearchSecurityProfilesCommand}
   */
  searchSecurityProfiles(
    args: SearchSecurityProfilesCommandInput,
    options?: ConnectRequestOptions
  ): Promise<SearchSecurityProfilesCommandOutput>;
  searchSecurityProfiles(
    args: SearchSecurityProfilesCommandInput,
    cb: (err: any, data?: SearchSecurityProfilesCommandOutput) => void
  ): void;
  searchSecurityProfiles(
    args: SearchSecurityProfilesCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: SearchSecurityProfilesCommandOutput) => void
  ): void;

  /**
   * @see {@link SearchTaskTemplatesCommand}
   */
  searchTaskTemplates(
    args: SearchTaskTemplatesCommandInput,
    options?: ConnectRequestOptions
  ): Promise<SearchTaskTemplatesCommandOutput>;
  searchTaskTemplates(
    args: SearchTaskTemplatesCommandInput,
    cb: (err: any, data?: SearchTaskTemplatesCommandOutput) => void
  ): void;
  searchTaskTemplates(
    args: SearchTaskTemplatesCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: SearchTaskTemplatesCommandOutput) => void
  ): void;

  /**
   * @see {@link SearchTestCasesCommand}
   */
  searchTestCases(
    args: SearchTestCasesCommandInput,
    options?: ConnectRequestOptions
  ): Promise<SearchTestCasesCommandOutput>;
  searchTestCases(
    args: SearchTestCasesCommandInput,
    cb: (err: any, data?: SearchTestCasesCommandOutput) => void
  ): void;
  searchTestCases(
    args: SearchTestCasesCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: SearchTestCasesCommandOutput) => void
  ): void;

  /**
   * @see {@link SearchUserHierarchyGroupsCommand}
   */
  searchUserHierarchyGroups(
    args: SearchUserHierarchyGroupsCommandInput,
    options?: ConnectRequestOptions
  ): Promise<SearchUserHierarchyGroupsCommandOutput>;
  searchUserHierarchyGroups(
    args: SearchUserHierarchyGroupsCommandInput,
    cb: (err: any, data?: SearchUserHierarchyGroupsCommandOutput) => void
  ): void;
  searchUserHierarchyGroups(
    args: SearchUserHierarchyGroupsCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: SearchUserHierarchyGroupsCommandOutput) => void
  ): void;

  /**
   * @see {@link SearchUsersCommand}
   */
  searchUsers(
    args: SearchUsersCommandInput,
    options?: ConnectRequestOptions
  ): Promise<SearchUsersCommandOutput>;
  searchUsers(
    args: SearchUsersCommandInput,
    cb: (err: any, data?: SearchUsersCommandOutput) => void
  ): void;
  searchUsers(
    args: SearchUsersCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: SearchUsersCommandOutput) => void
  ): void;

  /**
   * @see {@link SearchViewsCommand}
   */
  searchViews(
    args: SearchViewsCommandInput,
    options?: ConnectRequestOptions
  ): Promise<SearchViewsCommandOutput>;
  searchViews(
    args: SearchViewsCommandInput,
    cb: (err: any, data?: SearchViewsCommandOutput) => void
  ): void;
  searchViews(
    args: SearchViewsCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: SearchViewsCommandOutput) => void
  ): void;

  /**
   * @see {@link SearchVocabulariesCommand}
   */
  searchVocabularies(
    args: SearchVocabulariesCommandInput,
    options?: ConnectRequestOptions
  ): Promise<SearchVocabulariesCommandOutput>;
  searchVocabularies(
    args: SearchVocabulariesCommandInput,
    cb: (err: any, data?: SearchVocabulariesCommandOutput) => void
  ): void;
  searchVocabularies(
    args: SearchVocabulariesCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: SearchVocabulariesCommandOutput) => void
  ): void;

  /**
   * @see {@link SearchWorkspaceAssociationsCommand}
   */
  searchWorkspaceAssociations(
    args: SearchWorkspaceAssociationsCommandInput,
    options?: ConnectRequestOptions
  ): Promise<SearchWorkspaceAssociationsCommandOutput>;
  searchWorkspaceAssociations(
    args: SearchWorkspaceAssociationsCommandInput,
    cb: (err: any, data?: SearchWorkspaceAssociationsCommandOutput) => void
  ): void;
  searchWorkspaceAssociations(
    args: SearchWorkspaceAssociationsCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: SearchWorkspaceAssociationsCommandOutput) => void
  ): void;

  /**
   * @see {@link SearchWorkspacesCommand}
   */
  searchWorkspaces(
    args: SearchWorkspacesCommandInput,
    options?: ConnectRequestOptions
  ): Promise<SearchWorkspacesCommandOutput>;
  searchWorkspaces(
    args: SearchWorkspacesCommandInput,
    cb: (err: any, data?: SearchWorkspacesCommandOutput) => void
  ): void;
  searchWorkspaces(
    args: SearchWorkspacesCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: SearchWorkspacesCommandOutput) => void
  ): void;

  /**
   * @see {@link SendChatIntegrationEventCommand}
   */
  sendChatIntegrationEvent(
    args: SendChatIntegrationEventCommandInput,
    options?: ConnectRequestOptions
  ): Promise<SendChatIntegrationEventCommandOutput>;
  sendChatIntegrationEvent(
    args: SendChatIntegrationEventCommandInput,
    cb: (err: any, data?: SendChatIntegrationEventCommandOutput) => void
  ): void;
  sendChatIntegrationEvent(
    args: SendChatIntegrationEventCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: SendChatIntegrationEventCommandOutput) => void
  ): void;

  /**
   * @see {@link SendOutboundEmailCommand}
   */
  sendOutboundEmail(
    args: SendOutboundEmailCommandInput,
    options?: ConnectRequestOptions
  ): Promise<SendOutboundEmailCommandOutput>;
  sendOutboundEmail(
    args: SendOutboundEmailCommandInput,
    cb: (err: any, data?: SendOutboundEmailCommandOutput) => void
  ): void;
  sendOutboundEmail(
    args: SendOutboundEmailCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: SendOutboundEmailCommandOutput) => void
  ): void;

  /**
   * @see {@link SendOutboundWebNotificationCommand}
   */
  sendOutboundWebNotification(
    args: SendOutboundWebNotificationCommandInput,
    options?: ConnectRequestOptions
  ): Promise<SendOutboundWebNotificationCommandOutput>;
  sendOutboundWebNotification(
    args: SendOutboundWebNotificationCommandInput,
    cb: (err: any, data?: SendOutboundWebNotificationCommandOutput) => void
  ): void;
  sendOutboundWebNotification(
    args: SendOutboundWebNotificationCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: SendOutboundWebNotificationCommandOutput) => void
  ): void;

  /**
   * @see {@link StartAssistantContactCommand}
   */
  startAssistantContact(
    args: StartAssistantContactCommandInput,
    options?: ConnectRequestOptions
  ): Promise<StartAssistantContactCommandOutput>;
  startAssistantContact(
    args: StartAssistantContactCommandInput,
    cb: (err: any, data?: StartAssistantContactCommandOutput) => void
  ): void;
  startAssistantContact(
    args: StartAssistantContactCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: StartAssistantContactCommandOutput) => void
  ): void;

  /**
   * @see {@link StartAttachedFileUploadCommand}
   */
  startAttachedFileUpload(
    args: StartAttachedFileUploadCommandInput,
    options?: ConnectRequestOptions
  ): Promise<StartAttachedFileUploadCommandOutput>;
  startAttachedFileUpload(
    args: StartAttachedFileUploadCommandInput,
    cb: (err: any, data?: StartAttachedFileUploadCommandOutput) => void
  ): void;
  startAttachedFileUpload(
    args: StartAttachedFileUploadCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: StartAttachedFileUploadCommandOutput) => void
  ): void;

  /**
   * @see {@link StartChatContactCommand}
   */
  startChatContact(
    args: StartChatContactCommandInput,
    options?: ConnectRequestOptions
  ): Promise<StartChatContactCommandOutput>;
  startChatContact(
    args: StartChatContactCommandInput,
    cb: (err: any, data?: StartChatContactCommandOutput) => void
  ): void;
  startChatContact(
    args: StartChatContactCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: StartChatContactCommandOutput) => void
  ): void;

  /**
   * @see {@link StartContactConversationalAnalyticsJobCommand}
   */
  startContactConversationalAnalyticsJob(
    args: StartContactConversationalAnalyticsJobCommandInput,
    options?: ConnectRequestOptions
  ): Promise<StartContactConversationalAnalyticsJobCommandOutput>;
  startContactConversationalAnalyticsJob(
    args: StartContactConversationalAnalyticsJobCommandInput,
    cb: (err: any, data?: StartContactConversationalAnalyticsJobCommandOutput) => void
  ): void;
  startContactConversationalAnalyticsJob(
    args: StartContactConversationalAnalyticsJobCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: StartContactConversationalAnalyticsJobCommandOutput) => void
  ): void;

  /**
   * @see {@link StartContactEvaluationCommand}
   */
  startContactEvaluation(
    args: StartContactEvaluationCommandInput,
    options?: ConnectRequestOptions
  ): Promise<StartContactEvaluationCommandOutput>;
  startContactEvaluation(
    args: StartContactEvaluationCommandInput,
    cb: (err: any, data?: StartContactEvaluationCommandOutput) => void
  ): void;
  startContactEvaluation(
    args: StartContactEvaluationCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: StartContactEvaluationCommandOutput) => void
  ): void;

  /**
   * @see {@link StartContactMediaProcessingCommand}
   */
  startContactMediaProcessing(): Promise<StartContactMediaProcessingCommandOutput>;
  startContactMediaProcessing(
    args: StartContactMediaProcessingCommandInput,
    options?: ConnectRequestOptions
  ): Promise<StartContactMediaProcessingCommandOutput>;
  startContactMediaProcessing(
    args: StartContactMediaProcessingCommandInput,
    cb: (err: any, data?: StartContactMediaProcessingCommandOutput) => void
  ): void;
  startContactMediaProcessing(
    args: StartContactMediaProcessingCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: StartContactMediaProcessingCommandOutput) => void
  ): void;

  /**
   * @see {@link StartContactRecordingCommand}
   */
  startContactRecording(
    args: StartContactRecordingCommandInput,
    options?: ConnectRequestOptions
  ): Promise<StartContactRecordingCommandOutput>;
  startContactRecording(
    args: StartContactRecordingCommandInput,
    cb: (err: any, data?: StartContactRecordingCommandOutput) => void
  ): void;
  startContactRecording(
    args: StartContactRecordingCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: StartContactRecordingCommandOutput) => void
  ): void;

  /**
   * @see {@link StartContactStreamingCommand}
   */
  startContactStreaming(
    args: StartContactStreamingCommandInput,
    options?: ConnectRequestOptions
  ): Promise<StartContactStreamingCommandOutput>;
  startContactStreaming(
    args: StartContactStreamingCommandInput,
    cb: (err: any, data?: StartContactStreamingCommandOutput) => void
  ): void;
  startContactStreaming(
    args: StartContactStreamingCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: StartContactStreamingCommandOutput) => void
  ): void;

  /**
   * @see {@link StartEmailContactCommand}
   */
  startEmailContact(
    args: StartEmailContactCommandInput,
    options?: ConnectRequestOptions
  ): Promise<StartEmailContactCommandOutput>;
  startEmailContact(
    args: StartEmailContactCommandInput,
    cb: (err: any, data?: StartEmailContactCommandOutput) => void
  ): void;
  startEmailContact(
    args: StartEmailContactCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: StartEmailContactCommandOutput) => void
  ): void;

  /**
   * @see {@link StartEvaluationFormValidationCommand}
   */
  startEvaluationFormValidation(
    args: StartEvaluationFormValidationCommandInput,
    options?: ConnectRequestOptions
  ): Promise<StartEvaluationFormValidationCommandOutput>;
  startEvaluationFormValidation(
    args: StartEvaluationFormValidationCommandInput,
    cb: (err: any, data?: StartEvaluationFormValidationCommandOutput) => void
  ): void;
  startEvaluationFormValidation(
    args: StartEvaluationFormValidationCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: StartEvaluationFormValidationCommandOutput) => void
  ): void;

  /**
   * @see {@link StartOutboundChatContactCommand}
   */
  startOutboundChatContact(
    args: StartOutboundChatContactCommandInput,
    options?: ConnectRequestOptions
  ): Promise<StartOutboundChatContactCommandOutput>;
  startOutboundChatContact(
    args: StartOutboundChatContactCommandInput,
    cb: (err: any, data?: StartOutboundChatContactCommandOutput) => void
  ): void;
  startOutboundChatContact(
    args: StartOutboundChatContactCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: StartOutboundChatContactCommandOutput) => void
  ): void;

  /**
   * @see {@link StartOutboundEmailContactCommand}
   */
  startOutboundEmailContact(
    args: StartOutboundEmailContactCommandInput,
    options?: ConnectRequestOptions
  ): Promise<StartOutboundEmailContactCommandOutput>;
  startOutboundEmailContact(
    args: StartOutboundEmailContactCommandInput,
    cb: (err: any, data?: StartOutboundEmailContactCommandOutput) => void
  ): void;
  startOutboundEmailContact(
    args: StartOutboundEmailContactCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: StartOutboundEmailContactCommandOutput) => void
  ): void;

  /**
   * @see {@link StartOutboundVoiceContactCommand}
   */
  startOutboundVoiceContact(
    args: StartOutboundVoiceContactCommandInput,
    options?: ConnectRequestOptions
  ): Promise<StartOutboundVoiceContactCommandOutput>;
  startOutboundVoiceContact(
    args: StartOutboundVoiceContactCommandInput,
    cb: (err: any, data?: StartOutboundVoiceContactCommandOutput) => void
  ): void;
  startOutboundVoiceContact(
    args: StartOutboundVoiceContactCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: StartOutboundVoiceContactCommandOutput) => void
  ): void;

  /**
   * @see {@link StartScreenSharingCommand}
   */
  startScreenSharing(
    args: StartScreenSharingCommandInput,
    options?: ConnectRequestOptions
  ): Promise<StartScreenSharingCommandOutput>;
  startScreenSharing(
    args: StartScreenSharingCommandInput,
    cb: (err: any, data?: StartScreenSharingCommandOutput) => void
  ): void;
  startScreenSharing(
    args: StartScreenSharingCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: StartScreenSharingCommandOutput) => void
  ): void;

  /**
   * @see {@link StartTaskContactCommand}
   */
  startTaskContact(
    args: StartTaskContactCommandInput,
    options?: ConnectRequestOptions
  ): Promise<StartTaskContactCommandOutput>;
  startTaskContact(
    args: StartTaskContactCommandInput,
    cb: (err: any, data?: StartTaskContactCommandOutput) => void
  ): void;
  startTaskContact(
    args: StartTaskContactCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: StartTaskContactCommandOutput) => void
  ): void;

  /**
   * @see {@link StartTestCaseExecutionCommand}
   */
  startTestCaseExecution(
    args: StartTestCaseExecutionCommandInput,
    options?: ConnectRequestOptions
  ): Promise<StartTestCaseExecutionCommandOutput>;
  startTestCaseExecution(
    args: StartTestCaseExecutionCommandInput,
    cb: (err: any, data?: StartTestCaseExecutionCommandOutput) => void
  ): void;
  startTestCaseExecution(
    args: StartTestCaseExecutionCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: StartTestCaseExecutionCommandOutput) => void
  ): void;

  /**
   * @see {@link StartWebRTCContactCommand}
   */
  startWebRTCContact(
    args: StartWebRTCContactCommandInput,
    options?: ConnectRequestOptions
  ): Promise<StartWebRTCContactCommandOutput>;
  startWebRTCContact(
    args: StartWebRTCContactCommandInput,
    cb: (err: any, data?: StartWebRTCContactCommandOutput) => void
  ): void;
  startWebRTCContact(
    args: StartWebRTCContactCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: StartWebRTCContactCommandOutput) => void
  ): void;

  /**
   * @see {@link StopContactCommand}
   */
  stopContact(
    args: StopContactCommandInput,
    options?: ConnectRequestOptions
  ): Promise<StopContactCommandOutput>;
  stopContact(
    args: StopContactCommandInput,
    cb: (err: any, data?: StopContactCommandOutput) => void
  ): void;
  stopContact(
    args: StopContactCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: StopContactCommandOutput) => void
  ): void;

  /**
   * @see {@link StopContactMediaProcessingCommand}
   */
  stopContactMediaProcessing(): Promise<StopContactMediaProcessingCommandOutput>;
  stopContactMediaProcessing(
    args: StopContactMediaProcessingCommandInput,
    options?: ConnectRequestOptions
  ): Promise<StopContactMediaProcessingCommandOutput>;
  stopContactMediaProcessing(
    args: StopContactMediaProcessingCommandInput,
    cb: (err: any, data?: StopContactMediaProcessingCommandOutput) => void
  ): void;
  stopContactMediaProcessing(
    args: StopContactMediaProcessingCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: StopContactMediaProcessingCommandOutput) => void
  ): void;

  /**
   * @see {@link StopContactRecordingCommand}
   */
  stopContactRecording(
    args: StopContactRecordingCommandInput,
    options?: ConnectRequestOptions
  ): Promise<StopContactRecordingCommandOutput>;
  stopContactRecording(
    args: StopContactRecordingCommandInput,
    cb: (err: any, data?: StopContactRecordingCommandOutput) => void
  ): void;
  stopContactRecording(
    args: StopContactRecordingCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: StopContactRecordingCommandOutput) => void
  ): void;

  /**
   * @see {@link StopContactStreamingCommand}
   */
  stopContactStreaming(
    args: StopContactStreamingCommandInput,
    options?: ConnectRequestOptions
  ): Promise<StopContactStreamingCommandOutput>;
  stopContactStreaming(
    args: StopContactStreamingCommandInput,
    cb: (err: any, data?: StopContactStreamingCommandOutput) => void
  ): void;
  stopContactStreaming(
    args: StopContactStreamingCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: StopContactStreamingCommandOutput) => void
  ): void;

  /**
   * @see {@link StopTestCaseExecutionCommand}
   */
  stopTestCaseExecution(
    args: StopTestCaseExecutionCommandInput,
    options?: ConnectRequestOptions
  ): Promise<StopTestCaseExecutionCommandOutput>;
  stopTestCaseExecution(
    args: StopTestCaseExecutionCommandInput,
    cb: (err: any, data?: StopTestCaseExecutionCommandOutput) => void
  ): void;
  stopTestCaseExecution(
    args: StopTestCaseExecutionCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: StopTestCaseExecutionCommandOutput) => void
  ): void;

  /**
   * @see {@link SubmitContactEvaluationCommand}
   */
  submitContactEvaluation(
    args: SubmitContactEvaluationCommandInput,
    options?: ConnectRequestOptions
  ): Promise<SubmitContactEvaluationCommandOutput>;
  submitContactEvaluation(
    args: SubmitContactEvaluationCommandInput,
    cb: (err: any, data?: SubmitContactEvaluationCommandOutput) => void
  ): void;
  submitContactEvaluation(
    args: SubmitContactEvaluationCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: SubmitContactEvaluationCommandOutput) => void
  ): void;

  /**
   * @see {@link SuspendContactRecordingCommand}
   */
  suspendContactRecording(
    args: SuspendContactRecordingCommandInput,
    options?: ConnectRequestOptions
  ): Promise<SuspendContactRecordingCommandOutput>;
  suspendContactRecording(
    args: SuspendContactRecordingCommandInput,
    cb: (err: any, data?: SuspendContactRecordingCommandOutput) => void
  ): void;
  suspendContactRecording(
    args: SuspendContactRecordingCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: SuspendContactRecordingCommandOutput) => void
  ): void;

  /**
   * @see {@link TagContactCommand}
   */
  tagContact(
    args: TagContactCommandInput,
    options?: ConnectRequestOptions
  ): Promise<TagContactCommandOutput>;
  tagContact(
    args: TagContactCommandInput,
    cb: (err: any, data?: TagContactCommandOutput) => void
  ): void;
  tagContact(
    args: TagContactCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: TagContactCommandOutput) => void
  ): void;

  /**
   * @see {@link TagResourceCommand}
   */
  tagResource(
    args: TagResourceCommandInput,
    options?: ConnectRequestOptions
  ): Promise<TagResourceCommandOutput>;
  tagResource(
    args: TagResourceCommandInput,
    cb: (err: any, data?: TagResourceCommandOutput) => void
  ): void;
  tagResource(
    args: TagResourceCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: TagResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link TransferContactCommand}
   */
  transferContact(
    args: TransferContactCommandInput,
    options?: ConnectRequestOptions
  ): Promise<TransferContactCommandOutput>;
  transferContact(
    args: TransferContactCommandInput,
    cb: (err: any, data?: TransferContactCommandOutput) => void
  ): void;
  transferContact(
    args: TransferContactCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: TransferContactCommandOutput) => void
  ): void;

  /**
   * @see {@link UntagContactCommand}
   */
  untagContact(
    args: UntagContactCommandInput,
    options?: ConnectRequestOptions
  ): Promise<UntagContactCommandOutput>;
  untagContact(
    args: UntagContactCommandInput,
    cb: (err: any, data?: UntagContactCommandOutput) => void
  ): void;
  untagContact(
    args: UntagContactCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: UntagContactCommandOutput) => void
  ): void;

  /**
   * @see {@link UntagResourceCommand}
   */
  untagResource(
    args: UntagResourceCommandInput,
    options?: ConnectRequestOptions
  ): Promise<UntagResourceCommandOutput>;
  untagResource(
    args: UntagResourceCommandInput,
    cb: (err: any, data?: UntagResourceCommandOutput) => void
  ): void;
  untagResource(
    args: UntagResourceCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: UntagResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateAgentStatusCommand}
   */
  updateAgentStatus(
    args: UpdateAgentStatusCommandInput,
    options?: ConnectRequestOptions
  ): Promise<UpdateAgentStatusCommandOutput>;
  updateAgentStatus(
    args: UpdateAgentStatusCommandInput,
    cb: (err: any, data?: UpdateAgentStatusCommandOutput) => void
  ): void;
  updateAgentStatus(
    args: UpdateAgentStatusCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: UpdateAgentStatusCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateAnalyticsDashboardContentCommand}
   */
  updateAnalyticsDashboardContent(
    args: UpdateAnalyticsDashboardContentCommandInput,
    options?: ConnectRequestOptions
  ): Promise<UpdateAnalyticsDashboardContentCommandOutput>;
  updateAnalyticsDashboardContent(
    args: UpdateAnalyticsDashboardContentCommandInput,
    cb: (err: any, data?: UpdateAnalyticsDashboardContentCommandOutput) => void
  ): void;
  updateAnalyticsDashboardContent(
    args: UpdateAnalyticsDashboardContentCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: UpdateAnalyticsDashboardContentCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateAnalyticsDashboardMetadataCommand}
   */
  updateAnalyticsDashboardMetadata(
    args: UpdateAnalyticsDashboardMetadataCommandInput,
    options?: ConnectRequestOptions
  ): Promise<UpdateAnalyticsDashboardMetadataCommandOutput>;
  updateAnalyticsDashboardMetadata(
    args: UpdateAnalyticsDashboardMetadataCommandInput,
    cb: (err: any, data?: UpdateAnalyticsDashboardMetadataCommandOutput) => void
  ): void;
  updateAnalyticsDashboardMetadata(
    args: UpdateAnalyticsDashboardMetadataCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: UpdateAnalyticsDashboardMetadataCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateAnalyticsWidgetContentCommand}
   */
  updateAnalyticsWidgetContent(
    args: UpdateAnalyticsWidgetContentCommandInput,
    options?: ConnectRequestOptions
  ): Promise<UpdateAnalyticsWidgetContentCommandOutput>;
  updateAnalyticsWidgetContent(
    args: UpdateAnalyticsWidgetContentCommandInput,
    cb: (err: any, data?: UpdateAnalyticsWidgetContentCommandOutput) => void
  ): void;
  updateAnalyticsWidgetContent(
    args: UpdateAnalyticsWidgetContentCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: UpdateAnalyticsWidgetContentCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateAnalyticsWidgetMetadataCommand}
   */
  updateAnalyticsWidgetMetadata(
    args: UpdateAnalyticsWidgetMetadataCommandInput,
    options?: ConnectRequestOptions
  ): Promise<UpdateAnalyticsWidgetMetadataCommandOutput>;
  updateAnalyticsWidgetMetadata(
    args: UpdateAnalyticsWidgetMetadataCommandInput,
    cb: (err: any, data?: UpdateAnalyticsWidgetMetadataCommandOutput) => void
  ): void;
  updateAnalyticsWidgetMetadata(
    args: UpdateAnalyticsWidgetMetadataCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: UpdateAnalyticsWidgetMetadataCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateAttachedFilesConfigurationCommand}
   */
  updateAttachedFilesConfiguration(
    args: UpdateAttachedFilesConfigurationCommandInput,
    options?: ConnectRequestOptions
  ): Promise<UpdateAttachedFilesConfigurationCommandOutput>;
  updateAttachedFilesConfiguration(
    args: UpdateAttachedFilesConfigurationCommandInput,
    cb: (err: any, data?: UpdateAttachedFilesConfigurationCommandOutput) => void
  ): void;
  updateAttachedFilesConfiguration(
    args: UpdateAttachedFilesConfigurationCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: UpdateAttachedFilesConfigurationCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateAuthenticationProfileCommand}
   */
  updateAuthenticationProfile(
    args: UpdateAuthenticationProfileCommandInput,
    options?: ConnectRequestOptions
  ): Promise<UpdateAuthenticationProfileCommandOutput>;
  updateAuthenticationProfile(
    args: UpdateAuthenticationProfileCommandInput,
    cb: (err: any, data?: UpdateAuthenticationProfileCommandOutput) => void
  ): void;
  updateAuthenticationProfile(
    args: UpdateAuthenticationProfileCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: UpdateAuthenticationProfileCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateContactCommand}
   */
  updateContact(
    args: UpdateContactCommandInput,
    options?: ConnectRequestOptions
  ): Promise<UpdateContactCommandOutput>;
  updateContact(
    args: UpdateContactCommandInput,
    cb: (err: any, data?: UpdateContactCommandOutput) => void
  ): void;
  updateContact(
    args: UpdateContactCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: UpdateContactCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateContactAttributesCommand}
   */
  updateContactAttributes(
    args: UpdateContactAttributesCommandInput,
    options?: ConnectRequestOptions
  ): Promise<UpdateContactAttributesCommandOutput>;
  updateContactAttributes(
    args: UpdateContactAttributesCommandInput,
    cb: (err: any, data?: UpdateContactAttributesCommandOutput) => void
  ): void;
  updateContactAttributes(
    args: UpdateContactAttributesCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: UpdateContactAttributesCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateContactEvaluationCommand}
   */
  updateContactEvaluation(
    args: UpdateContactEvaluationCommandInput,
    options?: ConnectRequestOptions
  ): Promise<UpdateContactEvaluationCommandOutput>;
  updateContactEvaluation(
    args: UpdateContactEvaluationCommandInput,
    cb: (err: any, data?: UpdateContactEvaluationCommandOutput) => void
  ): void;
  updateContactEvaluation(
    args: UpdateContactEvaluationCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: UpdateContactEvaluationCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateContactFlowAliasCommand}
   */
  updateContactFlowAlias(
    args: UpdateContactFlowAliasCommandInput,
    options?: ConnectRequestOptions
  ): Promise<UpdateContactFlowAliasCommandOutput>;
  updateContactFlowAlias(
    args: UpdateContactFlowAliasCommandInput,
    cb: (err: any, data?: UpdateContactFlowAliasCommandOutput) => void
  ): void;
  updateContactFlowAlias(
    args: UpdateContactFlowAliasCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: UpdateContactFlowAliasCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateContactFlowContentCommand}
   */
  updateContactFlowContent(
    args: UpdateContactFlowContentCommandInput,
    options?: ConnectRequestOptions
  ): Promise<UpdateContactFlowContentCommandOutput>;
  updateContactFlowContent(
    args: UpdateContactFlowContentCommandInput,
    cb: (err: any, data?: UpdateContactFlowContentCommandOutput) => void
  ): void;
  updateContactFlowContent(
    args: UpdateContactFlowContentCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: UpdateContactFlowContentCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateContactFlowMetadataCommand}
   */
  updateContactFlowMetadata(
    args: UpdateContactFlowMetadataCommandInput,
    options?: ConnectRequestOptions
  ): Promise<UpdateContactFlowMetadataCommandOutput>;
  updateContactFlowMetadata(
    args: UpdateContactFlowMetadataCommandInput,
    cb: (err: any, data?: UpdateContactFlowMetadataCommandOutput) => void
  ): void;
  updateContactFlowMetadata(
    args: UpdateContactFlowMetadataCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: UpdateContactFlowMetadataCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateContactFlowModuleAliasCommand}
   */
  updateContactFlowModuleAlias(
    args: UpdateContactFlowModuleAliasCommandInput,
    options?: ConnectRequestOptions
  ): Promise<UpdateContactFlowModuleAliasCommandOutput>;
  updateContactFlowModuleAlias(
    args: UpdateContactFlowModuleAliasCommandInput,
    cb: (err: any, data?: UpdateContactFlowModuleAliasCommandOutput) => void
  ): void;
  updateContactFlowModuleAlias(
    args: UpdateContactFlowModuleAliasCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: UpdateContactFlowModuleAliasCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateContactFlowModuleContentCommand}
   */
  updateContactFlowModuleContent(
    args: UpdateContactFlowModuleContentCommandInput,
    options?: ConnectRequestOptions
  ): Promise<UpdateContactFlowModuleContentCommandOutput>;
  updateContactFlowModuleContent(
    args: UpdateContactFlowModuleContentCommandInput,
    cb: (err: any, data?: UpdateContactFlowModuleContentCommandOutput) => void
  ): void;
  updateContactFlowModuleContent(
    args: UpdateContactFlowModuleContentCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: UpdateContactFlowModuleContentCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateContactFlowModuleMetadataCommand}
   */
  updateContactFlowModuleMetadata(
    args: UpdateContactFlowModuleMetadataCommandInput,
    options?: ConnectRequestOptions
  ): Promise<UpdateContactFlowModuleMetadataCommandOutput>;
  updateContactFlowModuleMetadata(
    args: UpdateContactFlowModuleMetadataCommandInput,
    cb: (err: any, data?: UpdateContactFlowModuleMetadataCommandOutput) => void
  ): void;
  updateContactFlowModuleMetadata(
    args: UpdateContactFlowModuleMetadataCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: UpdateContactFlowModuleMetadataCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateContactFlowNameCommand}
   */
  updateContactFlowName(
    args: UpdateContactFlowNameCommandInput,
    options?: ConnectRequestOptions
  ): Promise<UpdateContactFlowNameCommandOutput>;
  updateContactFlowName(
    args: UpdateContactFlowNameCommandInput,
    cb: (err: any, data?: UpdateContactFlowNameCommandOutput) => void
  ): void;
  updateContactFlowName(
    args: UpdateContactFlowNameCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: UpdateContactFlowNameCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateContactRoutingDataCommand}
   */
  updateContactRoutingData(
    args: UpdateContactRoutingDataCommandInput,
    options?: ConnectRequestOptions
  ): Promise<UpdateContactRoutingDataCommandOutput>;
  updateContactRoutingData(
    args: UpdateContactRoutingDataCommandInput,
    cb: (err: any, data?: UpdateContactRoutingDataCommandOutput) => void
  ): void;
  updateContactRoutingData(
    args: UpdateContactRoutingDataCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: UpdateContactRoutingDataCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateContactScheduleCommand}
   */
  updateContactSchedule(
    args: UpdateContactScheduleCommandInput,
    options?: ConnectRequestOptions
  ): Promise<UpdateContactScheduleCommandOutput>;
  updateContactSchedule(
    args: UpdateContactScheduleCommandInput,
    cb: (err: any, data?: UpdateContactScheduleCommandOutput) => void
  ): void;
  updateContactSchedule(
    args: UpdateContactScheduleCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: UpdateContactScheduleCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateContactTaskTemplateCommand}
   */
  updateContactTaskTemplate(
    args: UpdateContactTaskTemplateCommandInput,
    options?: ConnectRequestOptions
  ): Promise<UpdateContactTaskTemplateCommandOutput>;
  updateContactTaskTemplate(
    args: UpdateContactTaskTemplateCommandInput,
    cb: (err: any, data?: UpdateContactTaskTemplateCommandOutput) => void
  ): void;
  updateContactTaskTemplate(
    args: UpdateContactTaskTemplateCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: UpdateContactTaskTemplateCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateCrossRegionRoutingCommand}
   */
  updateCrossRegionRouting(
    args: UpdateCrossRegionRoutingCommandInput,
    options?: ConnectRequestOptions
  ): Promise<UpdateCrossRegionRoutingCommandOutput>;
  updateCrossRegionRouting(
    args: UpdateCrossRegionRoutingCommandInput,
    cb: (err: any, data?: UpdateCrossRegionRoutingCommandOutput) => void
  ): void;
  updateCrossRegionRouting(
    args: UpdateCrossRegionRoutingCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: UpdateCrossRegionRoutingCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateDataTableAttributeCommand}
   */
  updateDataTableAttribute(
    args: UpdateDataTableAttributeCommandInput,
    options?: ConnectRequestOptions
  ): Promise<UpdateDataTableAttributeCommandOutput>;
  updateDataTableAttribute(
    args: UpdateDataTableAttributeCommandInput,
    cb: (err: any, data?: UpdateDataTableAttributeCommandOutput) => void
  ): void;
  updateDataTableAttribute(
    args: UpdateDataTableAttributeCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: UpdateDataTableAttributeCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateDataTableMetadataCommand}
   */
  updateDataTableMetadata(
    args: UpdateDataTableMetadataCommandInput,
    options?: ConnectRequestOptions
  ): Promise<UpdateDataTableMetadataCommandOutput>;
  updateDataTableMetadata(
    args: UpdateDataTableMetadataCommandInput,
    cb: (err: any, data?: UpdateDataTableMetadataCommandOutput) => void
  ): void;
  updateDataTableMetadata(
    args: UpdateDataTableMetadataCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: UpdateDataTableMetadataCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateDataTablePrimaryValuesCommand}
   */
  updateDataTablePrimaryValues(
    args: UpdateDataTablePrimaryValuesCommandInput,
    options?: ConnectRequestOptions
  ): Promise<UpdateDataTablePrimaryValuesCommandOutput>;
  updateDataTablePrimaryValues(
    args: UpdateDataTablePrimaryValuesCommandInput,
    cb: (err: any, data?: UpdateDataTablePrimaryValuesCommandOutput) => void
  ): void;
  updateDataTablePrimaryValues(
    args: UpdateDataTablePrimaryValuesCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: UpdateDataTablePrimaryValuesCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateEmailAddressMetadataCommand}
   */
  updateEmailAddressMetadata(
    args: UpdateEmailAddressMetadataCommandInput,
    options?: ConnectRequestOptions
  ): Promise<UpdateEmailAddressMetadataCommandOutput>;
  updateEmailAddressMetadata(
    args: UpdateEmailAddressMetadataCommandInput,
    cb: (err: any, data?: UpdateEmailAddressMetadataCommandOutput) => void
  ): void;
  updateEmailAddressMetadata(
    args: UpdateEmailAddressMetadataCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: UpdateEmailAddressMetadataCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateEvaluationFormCommand}
   */
  updateEvaluationForm(
    args: UpdateEvaluationFormCommandInput,
    options?: ConnectRequestOptions
  ): Promise<UpdateEvaluationFormCommandOutput>;
  updateEvaluationForm(
    args: UpdateEvaluationFormCommandInput,
    cb: (err: any, data?: UpdateEvaluationFormCommandOutput) => void
  ): void;
  updateEvaluationForm(
    args: UpdateEvaluationFormCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: UpdateEvaluationFormCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateExtractionDefinitionCommand}
   */
  updateExtractionDefinition(
    args: UpdateExtractionDefinitionCommandInput,
    options?: ConnectRequestOptions
  ): Promise<UpdateExtractionDefinitionCommandOutput>;
  updateExtractionDefinition(
    args: UpdateExtractionDefinitionCommandInput,
    cb: (err: any, data?: UpdateExtractionDefinitionCommandOutput) => void
  ): void;
  updateExtractionDefinition(
    args: UpdateExtractionDefinitionCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: UpdateExtractionDefinitionCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateHoursOfOperationCommand}
   */
  updateHoursOfOperation(
    args: UpdateHoursOfOperationCommandInput,
    options?: ConnectRequestOptions
  ): Promise<UpdateHoursOfOperationCommandOutput>;
  updateHoursOfOperation(
    args: UpdateHoursOfOperationCommandInput,
    cb: (err: any, data?: UpdateHoursOfOperationCommandOutput) => void
  ): void;
  updateHoursOfOperation(
    args: UpdateHoursOfOperationCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: UpdateHoursOfOperationCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateHoursOfOperationOverrideCommand}
   */
  updateHoursOfOperationOverride(
    args: UpdateHoursOfOperationOverrideCommandInput,
    options?: ConnectRequestOptions
  ): Promise<UpdateHoursOfOperationOverrideCommandOutput>;
  updateHoursOfOperationOverride(
    args: UpdateHoursOfOperationOverrideCommandInput,
    cb: (err: any, data?: UpdateHoursOfOperationOverrideCommandOutput) => void
  ): void;
  updateHoursOfOperationOverride(
    args: UpdateHoursOfOperationOverrideCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: UpdateHoursOfOperationOverrideCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateInstanceAttributeCommand}
   */
  updateInstanceAttribute(
    args: UpdateInstanceAttributeCommandInput,
    options?: ConnectRequestOptions
  ): Promise<UpdateInstanceAttributeCommandOutput>;
  updateInstanceAttribute(
    args: UpdateInstanceAttributeCommandInput,
    cb: (err: any, data?: UpdateInstanceAttributeCommandOutput) => void
  ): void;
  updateInstanceAttribute(
    args: UpdateInstanceAttributeCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: UpdateInstanceAttributeCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateInstanceStorageConfigCommand}
   */
  updateInstanceStorageConfig(
    args: UpdateInstanceStorageConfigCommandInput,
    options?: ConnectRequestOptions
  ): Promise<UpdateInstanceStorageConfigCommandOutput>;
  updateInstanceStorageConfig(
    args: UpdateInstanceStorageConfigCommandInput,
    cb: (err: any, data?: UpdateInstanceStorageConfigCommandOutput) => void
  ): void;
  updateInstanceStorageConfig(
    args: UpdateInstanceStorageConfigCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: UpdateInstanceStorageConfigCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateMetricContentCommand}
   */
  updateMetricContent(
    args: UpdateMetricContentCommandInput,
    options?: ConnectRequestOptions
  ): Promise<UpdateMetricContentCommandOutput>;
  updateMetricContent(
    args: UpdateMetricContentCommandInput,
    cb: (err: any, data?: UpdateMetricContentCommandOutput) => void
  ): void;
  updateMetricContent(
    args: UpdateMetricContentCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: UpdateMetricContentCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateMetricMetadataCommand}
   */
  updateMetricMetadata(
    args: UpdateMetricMetadataCommandInput,
    options?: ConnectRequestOptions
  ): Promise<UpdateMetricMetadataCommandOutput>;
  updateMetricMetadata(
    args: UpdateMetricMetadataCommandInput,
    cb: (err: any, data?: UpdateMetricMetadataCommandOutput) => void
  ): void;
  updateMetricMetadata(
    args: UpdateMetricMetadataCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: UpdateMetricMetadataCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateNotificationContentCommand}
   */
  updateNotificationContent(
    args: UpdateNotificationContentCommandInput,
    options?: ConnectRequestOptions
  ): Promise<UpdateNotificationContentCommandOutput>;
  updateNotificationContent(
    args: UpdateNotificationContentCommandInput,
    cb: (err: any, data?: UpdateNotificationContentCommandOutput) => void
  ): void;
  updateNotificationContent(
    args: UpdateNotificationContentCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: UpdateNotificationContentCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateOutboundEmailContactMessageCommand}
   */
  updateOutboundEmailContactMessage(
    args: UpdateOutboundEmailContactMessageCommandInput,
    options?: ConnectRequestOptions
  ): Promise<UpdateOutboundEmailContactMessageCommandOutput>;
  updateOutboundEmailContactMessage(
    args: UpdateOutboundEmailContactMessageCommandInput,
    cb: (err: any, data?: UpdateOutboundEmailContactMessageCommandOutput) => void
  ): void;
  updateOutboundEmailContactMessage(
    args: UpdateOutboundEmailContactMessageCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: UpdateOutboundEmailContactMessageCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateParticipantAuthenticationCommand}
   */
  updateParticipantAuthentication(
    args: UpdateParticipantAuthenticationCommandInput,
    options?: ConnectRequestOptions
  ): Promise<UpdateParticipantAuthenticationCommandOutput>;
  updateParticipantAuthentication(
    args: UpdateParticipantAuthenticationCommandInput,
    cb: (err: any, data?: UpdateParticipantAuthenticationCommandOutput) => void
  ): void;
  updateParticipantAuthentication(
    args: UpdateParticipantAuthenticationCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: UpdateParticipantAuthenticationCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateParticipantRoleConfigCommand}
   */
  updateParticipantRoleConfig(
    args: UpdateParticipantRoleConfigCommandInput,
    options?: ConnectRequestOptions
  ): Promise<UpdateParticipantRoleConfigCommandOutput>;
  updateParticipantRoleConfig(
    args: UpdateParticipantRoleConfigCommandInput,
    cb: (err: any, data?: UpdateParticipantRoleConfigCommandOutput) => void
  ): void;
  updateParticipantRoleConfig(
    args: UpdateParticipantRoleConfigCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: UpdateParticipantRoleConfigCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdatePhoneNumberCommand}
   */
  updatePhoneNumber(
    args: UpdatePhoneNumberCommandInput,
    options?: ConnectRequestOptions
  ): Promise<UpdatePhoneNumberCommandOutput>;
  updatePhoneNumber(
    args: UpdatePhoneNumberCommandInput,
    cb: (err: any, data?: UpdatePhoneNumberCommandOutput) => void
  ): void;
  updatePhoneNumber(
    args: UpdatePhoneNumberCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: UpdatePhoneNumberCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdatePhoneNumberMetadataCommand}
   */
  updatePhoneNumberMetadata(
    args: UpdatePhoneNumberMetadataCommandInput,
    options?: ConnectRequestOptions
  ): Promise<UpdatePhoneNumberMetadataCommandOutput>;
  updatePhoneNumberMetadata(
    args: UpdatePhoneNumberMetadataCommandInput,
    cb: (err: any, data?: UpdatePhoneNumberMetadataCommandOutput) => void
  ): void;
  updatePhoneNumberMetadata(
    args: UpdatePhoneNumberMetadataCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: UpdatePhoneNumberMetadataCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdatePredefinedAttributeCommand}
   */
  updatePredefinedAttribute(
    args: UpdatePredefinedAttributeCommandInput,
    options?: ConnectRequestOptions
  ): Promise<UpdatePredefinedAttributeCommandOutput>;
  updatePredefinedAttribute(
    args: UpdatePredefinedAttributeCommandInput,
    cb: (err: any, data?: UpdatePredefinedAttributeCommandOutput) => void
  ): void;
  updatePredefinedAttribute(
    args: UpdatePredefinedAttributeCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: UpdatePredefinedAttributeCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdatePromptCommand}
   */
  updatePrompt(
    args: UpdatePromptCommandInput,
    options?: ConnectRequestOptions
  ): Promise<UpdatePromptCommandOutput>;
  updatePrompt(
    args: UpdatePromptCommandInput,
    cb: (err: any, data?: UpdatePromptCommandOutput) => void
  ): void;
  updatePrompt(
    args: UpdatePromptCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: UpdatePromptCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateQueueHoursOfOperationCommand}
   */
  updateQueueHoursOfOperation(
    args: UpdateQueueHoursOfOperationCommandInput,
    options?: ConnectRequestOptions
  ): Promise<UpdateQueueHoursOfOperationCommandOutput>;
  updateQueueHoursOfOperation(
    args: UpdateQueueHoursOfOperationCommandInput,
    cb: (err: any, data?: UpdateQueueHoursOfOperationCommandOutput) => void
  ): void;
  updateQueueHoursOfOperation(
    args: UpdateQueueHoursOfOperationCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: UpdateQueueHoursOfOperationCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateQueueMaxContactsCommand}
   */
  updateQueueMaxContacts(
    args: UpdateQueueMaxContactsCommandInput,
    options?: ConnectRequestOptions
  ): Promise<UpdateQueueMaxContactsCommandOutput>;
  updateQueueMaxContacts(
    args: UpdateQueueMaxContactsCommandInput,
    cb: (err: any, data?: UpdateQueueMaxContactsCommandOutput) => void
  ): void;
  updateQueueMaxContacts(
    args: UpdateQueueMaxContactsCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: UpdateQueueMaxContactsCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateQueueNameCommand}
   */
  updateQueueName(
    args: UpdateQueueNameCommandInput,
    options?: ConnectRequestOptions
  ): Promise<UpdateQueueNameCommandOutput>;
  updateQueueName(
    args: UpdateQueueNameCommandInput,
    cb: (err: any, data?: UpdateQueueNameCommandOutput) => void
  ): void;
  updateQueueName(
    args: UpdateQueueNameCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: UpdateQueueNameCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateQueueOutboundCallerConfigCommand}
   */
  updateQueueOutboundCallerConfig(
    args: UpdateQueueOutboundCallerConfigCommandInput,
    options?: ConnectRequestOptions
  ): Promise<UpdateQueueOutboundCallerConfigCommandOutput>;
  updateQueueOutboundCallerConfig(
    args: UpdateQueueOutboundCallerConfigCommandInput,
    cb: (err: any, data?: UpdateQueueOutboundCallerConfigCommandOutput) => void
  ): void;
  updateQueueOutboundCallerConfig(
    args: UpdateQueueOutboundCallerConfigCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: UpdateQueueOutboundCallerConfigCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateQueueOutboundEmailConfigCommand}
   */
  updateQueueOutboundEmailConfig(
    args: UpdateQueueOutboundEmailConfigCommandInput,
    options?: ConnectRequestOptions
  ): Promise<UpdateQueueOutboundEmailConfigCommandOutput>;
  updateQueueOutboundEmailConfig(
    args: UpdateQueueOutboundEmailConfigCommandInput,
    cb: (err: any, data?: UpdateQueueOutboundEmailConfigCommandOutput) => void
  ): void;
  updateQueueOutboundEmailConfig(
    args: UpdateQueueOutboundEmailConfigCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: UpdateQueueOutboundEmailConfigCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateQueueStatusCommand}
   */
  updateQueueStatus(
    args: UpdateQueueStatusCommandInput,
    options?: ConnectRequestOptions
  ): Promise<UpdateQueueStatusCommandOutput>;
  updateQueueStatus(
    args: UpdateQueueStatusCommandInput,
    cb: (err: any, data?: UpdateQueueStatusCommandOutput) => void
  ): void;
  updateQueueStatus(
    args: UpdateQueueStatusCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: UpdateQueueStatusCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateQuickConnectConfigCommand}
   */
  updateQuickConnectConfig(
    args: UpdateQuickConnectConfigCommandInput,
    options?: ConnectRequestOptions
  ): Promise<UpdateQuickConnectConfigCommandOutput>;
  updateQuickConnectConfig(
    args: UpdateQuickConnectConfigCommandInput,
    cb: (err: any, data?: UpdateQuickConnectConfigCommandOutput) => void
  ): void;
  updateQuickConnectConfig(
    args: UpdateQuickConnectConfigCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: UpdateQuickConnectConfigCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateQuickConnectNameCommand}
   */
  updateQuickConnectName(
    args: UpdateQuickConnectNameCommandInput,
    options?: ConnectRequestOptions
  ): Promise<UpdateQuickConnectNameCommandOutput>;
  updateQuickConnectName(
    args: UpdateQuickConnectNameCommandInput,
    cb: (err: any, data?: UpdateQuickConnectNameCommandOutput) => void
  ): void;
  updateQuickConnectName(
    args: UpdateQuickConnectNameCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: UpdateQuickConnectNameCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateRoutingProfileAgentAvailabilityTimerCommand}
   */
  updateRoutingProfileAgentAvailabilityTimer(
    args: UpdateRoutingProfileAgentAvailabilityTimerCommandInput,
    options?: ConnectRequestOptions
  ): Promise<UpdateRoutingProfileAgentAvailabilityTimerCommandOutput>;
  updateRoutingProfileAgentAvailabilityTimer(
    args: UpdateRoutingProfileAgentAvailabilityTimerCommandInput,
    cb: (err: any, data?: UpdateRoutingProfileAgentAvailabilityTimerCommandOutput) => void
  ): void;
  updateRoutingProfileAgentAvailabilityTimer(
    args: UpdateRoutingProfileAgentAvailabilityTimerCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: UpdateRoutingProfileAgentAvailabilityTimerCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateRoutingProfileConcurrencyCommand}
   */
  updateRoutingProfileConcurrency(
    args: UpdateRoutingProfileConcurrencyCommandInput,
    options?: ConnectRequestOptions
  ): Promise<UpdateRoutingProfileConcurrencyCommandOutput>;
  updateRoutingProfileConcurrency(
    args: UpdateRoutingProfileConcurrencyCommandInput,
    cb: (err: any, data?: UpdateRoutingProfileConcurrencyCommandOutput) => void
  ): void;
  updateRoutingProfileConcurrency(
    args: UpdateRoutingProfileConcurrencyCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: UpdateRoutingProfileConcurrencyCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateRoutingProfileDefaultOutboundQueueCommand}
   */
  updateRoutingProfileDefaultOutboundQueue(
    args: UpdateRoutingProfileDefaultOutboundQueueCommandInput,
    options?: ConnectRequestOptions
  ): Promise<UpdateRoutingProfileDefaultOutboundQueueCommandOutput>;
  updateRoutingProfileDefaultOutboundQueue(
    args: UpdateRoutingProfileDefaultOutboundQueueCommandInput,
    cb: (err: any, data?: UpdateRoutingProfileDefaultOutboundQueueCommandOutput) => void
  ): void;
  updateRoutingProfileDefaultOutboundQueue(
    args: UpdateRoutingProfileDefaultOutboundQueueCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: UpdateRoutingProfileDefaultOutboundQueueCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateRoutingProfileNameCommand}
   */
  updateRoutingProfileName(
    args: UpdateRoutingProfileNameCommandInput,
    options?: ConnectRequestOptions
  ): Promise<UpdateRoutingProfileNameCommandOutput>;
  updateRoutingProfileName(
    args: UpdateRoutingProfileNameCommandInput,
    cb: (err: any, data?: UpdateRoutingProfileNameCommandOutput) => void
  ): void;
  updateRoutingProfileName(
    args: UpdateRoutingProfileNameCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: UpdateRoutingProfileNameCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateRoutingProfileQueuesCommand}
   */
  updateRoutingProfileQueues(
    args: UpdateRoutingProfileQueuesCommandInput,
    options?: ConnectRequestOptions
  ): Promise<UpdateRoutingProfileQueuesCommandOutput>;
  updateRoutingProfileQueues(
    args: UpdateRoutingProfileQueuesCommandInput,
    cb: (err: any, data?: UpdateRoutingProfileQueuesCommandOutput) => void
  ): void;
  updateRoutingProfileQueues(
    args: UpdateRoutingProfileQueuesCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: UpdateRoutingProfileQueuesCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateRuleCommand}
   */
  updateRule(
    args: UpdateRuleCommandInput,
    options?: ConnectRequestOptions
  ): Promise<UpdateRuleCommandOutput>;
  updateRule(
    args: UpdateRuleCommandInput,
    cb: (err: any, data?: UpdateRuleCommandOutput) => void
  ): void;
  updateRule(
    args: UpdateRuleCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: UpdateRuleCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateSecurityProfileCommand}
   */
  updateSecurityProfile(
    args: UpdateSecurityProfileCommandInput,
    options?: ConnectRequestOptions
  ): Promise<UpdateSecurityProfileCommandOutput>;
  updateSecurityProfile(
    args: UpdateSecurityProfileCommandInput,
    cb: (err: any, data?: UpdateSecurityProfileCommandOutput) => void
  ): void;
  updateSecurityProfile(
    args: UpdateSecurityProfileCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: UpdateSecurityProfileCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateTaskTemplateCommand}
   */
  updateTaskTemplate(
    args: UpdateTaskTemplateCommandInput,
    options?: ConnectRequestOptions
  ): Promise<UpdateTaskTemplateCommandOutput>;
  updateTaskTemplate(
    args: UpdateTaskTemplateCommandInput,
    cb: (err: any, data?: UpdateTaskTemplateCommandOutput) => void
  ): void;
  updateTaskTemplate(
    args: UpdateTaskTemplateCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: UpdateTaskTemplateCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateTestCaseCommand}
   */
  updateTestCase(
    args: UpdateTestCaseCommandInput,
    options?: ConnectRequestOptions
  ): Promise<UpdateTestCaseCommandOutput>;
  updateTestCase(
    args: UpdateTestCaseCommandInput,
    cb: (err: any, data?: UpdateTestCaseCommandOutput) => void
  ): void;
  updateTestCase(
    args: UpdateTestCaseCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: UpdateTestCaseCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateTrafficDistributionCommand}
   */
  updateTrafficDistribution(
    args: UpdateTrafficDistributionCommandInput,
    options?: ConnectRequestOptions
  ): Promise<UpdateTrafficDistributionCommandOutput>;
  updateTrafficDistribution(
    args: UpdateTrafficDistributionCommandInput,
    cb: (err: any, data?: UpdateTrafficDistributionCommandOutput) => void
  ): void;
  updateTrafficDistribution(
    args: UpdateTrafficDistributionCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: UpdateTrafficDistributionCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateUserConfigCommand}
   */
  updateUserConfig(
    args: UpdateUserConfigCommandInput,
    options?: ConnectRequestOptions
  ): Promise<UpdateUserConfigCommandOutput>;
  updateUserConfig(
    args: UpdateUserConfigCommandInput,
    cb: (err: any, data?: UpdateUserConfigCommandOutput) => void
  ): void;
  updateUserConfig(
    args: UpdateUserConfigCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: UpdateUserConfigCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateUserHierarchyCommand}
   */
  updateUserHierarchy(
    args: UpdateUserHierarchyCommandInput,
    options?: ConnectRequestOptions
  ): Promise<UpdateUserHierarchyCommandOutput>;
  updateUserHierarchy(
    args: UpdateUserHierarchyCommandInput,
    cb: (err: any, data?: UpdateUserHierarchyCommandOutput) => void
  ): void;
  updateUserHierarchy(
    args: UpdateUserHierarchyCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: UpdateUserHierarchyCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateUserHierarchyGroupNameCommand}
   */
  updateUserHierarchyGroupName(
    args: UpdateUserHierarchyGroupNameCommandInput,
    options?: ConnectRequestOptions
  ): Promise<UpdateUserHierarchyGroupNameCommandOutput>;
  updateUserHierarchyGroupName(
    args: UpdateUserHierarchyGroupNameCommandInput,
    cb: (err: any, data?: UpdateUserHierarchyGroupNameCommandOutput) => void
  ): void;
  updateUserHierarchyGroupName(
    args: UpdateUserHierarchyGroupNameCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: UpdateUserHierarchyGroupNameCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateUserHierarchyStructureCommand}
   */
  updateUserHierarchyStructure(
    args: UpdateUserHierarchyStructureCommandInput,
    options?: ConnectRequestOptions
  ): Promise<UpdateUserHierarchyStructureCommandOutput>;
  updateUserHierarchyStructure(
    args: UpdateUserHierarchyStructureCommandInput,
    cb: (err: any, data?: UpdateUserHierarchyStructureCommandOutput) => void
  ): void;
  updateUserHierarchyStructure(
    args: UpdateUserHierarchyStructureCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: UpdateUserHierarchyStructureCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateUserIdentityInfoCommand}
   */
  updateUserIdentityInfo(
    args: UpdateUserIdentityInfoCommandInput,
    options?: ConnectRequestOptions
  ): Promise<UpdateUserIdentityInfoCommandOutput>;
  updateUserIdentityInfo(
    args: UpdateUserIdentityInfoCommandInput,
    cb: (err: any, data?: UpdateUserIdentityInfoCommandOutput) => void
  ): void;
  updateUserIdentityInfo(
    args: UpdateUserIdentityInfoCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: UpdateUserIdentityInfoCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateUserNotificationStatusCommand}
   */
  updateUserNotificationStatus(
    args: UpdateUserNotificationStatusCommandInput,
    options?: ConnectRequestOptions
  ): Promise<UpdateUserNotificationStatusCommandOutput>;
  updateUserNotificationStatus(
    args: UpdateUserNotificationStatusCommandInput,
    cb: (err: any, data?: UpdateUserNotificationStatusCommandOutput) => void
  ): void;
  updateUserNotificationStatus(
    args: UpdateUserNotificationStatusCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: UpdateUserNotificationStatusCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateUserPhoneConfigCommand}
   */
  updateUserPhoneConfig(
    args: UpdateUserPhoneConfigCommandInput,
    options?: ConnectRequestOptions
  ): Promise<UpdateUserPhoneConfigCommandOutput>;
  updateUserPhoneConfig(
    args: UpdateUserPhoneConfigCommandInput,
    cb: (err: any, data?: UpdateUserPhoneConfigCommandOutput) => void
  ): void;
  updateUserPhoneConfig(
    args: UpdateUserPhoneConfigCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: UpdateUserPhoneConfigCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateUserProficienciesCommand}
   */
  updateUserProficiencies(
    args: UpdateUserProficienciesCommandInput,
    options?: ConnectRequestOptions
  ): Promise<UpdateUserProficienciesCommandOutput>;
  updateUserProficiencies(
    args: UpdateUserProficienciesCommandInput,
    cb: (err: any, data?: UpdateUserProficienciesCommandOutput) => void
  ): void;
  updateUserProficiencies(
    args: UpdateUserProficienciesCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: UpdateUserProficienciesCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateUserRoutingProfileCommand}
   */
  updateUserRoutingProfile(
    args: UpdateUserRoutingProfileCommandInput,
    options?: ConnectRequestOptions
  ): Promise<UpdateUserRoutingProfileCommandOutput>;
  updateUserRoutingProfile(
    args: UpdateUserRoutingProfileCommandInput,
    cb: (err: any, data?: UpdateUserRoutingProfileCommandOutput) => void
  ): void;
  updateUserRoutingProfile(
    args: UpdateUserRoutingProfileCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: UpdateUserRoutingProfileCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateUserSecurityProfilesCommand}
   */
  updateUserSecurityProfiles(
    args: UpdateUserSecurityProfilesCommandInput,
    options?: ConnectRequestOptions
  ): Promise<UpdateUserSecurityProfilesCommandOutput>;
  updateUserSecurityProfiles(
    args: UpdateUserSecurityProfilesCommandInput,
    cb: (err: any, data?: UpdateUserSecurityProfilesCommandOutput) => void
  ): void;
  updateUserSecurityProfiles(
    args: UpdateUserSecurityProfilesCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: UpdateUserSecurityProfilesCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateViewContentCommand}
   */
  updateViewContent(
    args: UpdateViewContentCommandInput,
    options?: ConnectRequestOptions
  ): Promise<UpdateViewContentCommandOutput>;
  updateViewContent(
    args: UpdateViewContentCommandInput,
    cb: (err: any, data?: UpdateViewContentCommandOutput) => void
  ): void;
  updateViewContent(
    args: UpdateViewContentCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: UpdateViewContentCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateViewMetadataCommand}
   */
  updateViewMetadata(
    args: UpdateViewMetadataCommandInput,
    options?: ConnectRequestOptions
  ): Promise<UpdateViewMetadataCommandOutput>;
  updateViewMetadata(
    args: UpdateViewMetadataCommandInput,
    cb: (err: any, data?: UpdateViewMetadataCommandOutput) => void
  ): void;
  updateViewMetadata(
    args: UpdateViewMetadataCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: UpdateViewMetadataCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateWorkspaceMetadataCommand}
   */
  updateWorkspaceMetadata(
    args: UpdateWorkspaceMetadataCommandInput,
    options?: ConnectRequestOptions
  ): Promise<UpdateWorkspaceMetadataCommandOutput>;
  updateWorkspaceMetadata(
    args: UpdateWorkspaceMetadataCommandInput,
    cb: (err: any, data?: UpdateWorkspaceMetadataCommandOutput) => void
  ): void;
  updateWorkspaceMetadata(
    args: UpdateWorkspaceMetadataCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: UpdateWorkspaceMetadataCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateWorkspacePageCommand}
   */
  updateWorkspacePage(
    args: UpdateWorkspacePageCommandInput,
    options?: ConnectRequestOptions
  ): Promise<UpdateWorkspacePageCommandOutput>;
  updateWorkspacePage(
    args: UpdateWorkspacePageCommandInput,
    cb: (err: any, data?: UpdateWorkspacePageCommandOutput) => void
  ): void;
  updateWorkspacePage(
    args: UpdateWorkspacePageCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: UpdateWorkspacePageCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateWorkspaceThemeCommand}
   */
  updateWorkspaceTheme(
    args: UpdateWorkspaceThemeCommandInput,
    options?: ConnectRequestOptions
  ): Promise<UpdateWorkspaceThemeCommandOutput>;
  updateWorkspaceTheme(
    args: UpdateWorkspaceThemeCommandInput,
    cb: (err: any, data?: UpdateWorkspaceThemeCommandOutput) => void
  ): void;
  updateWorkspaceTheme(
    args: UpdateWorkspaceThemeCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: UpdateWorkspaceThemeCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateWorkspaceVisibilityCommand}
   */
  updateWorkspaceVisibility(
    args: UpdateWorkspaceVisibilityCommandInput,
    options?: ConnectRequestOptions
  ): Promise<UpdateWorkspaceVisibilityCommandOutput>;
  updateWorkspaceVisibility(
    args: UpdateWorkspaceVisibilityCommandInput,
    cb: (err: any, data?: UpdateWorkspaceVisibilityCommandOutput) => void
  ): void;
  updateWorkspaceVisibility(
    args: UpdateWorkspaceVisibilityCommandInput,
    options: ConnectRequestOptions,
    cb: (err: any, data?: UpdateWorkspaceVisibilityCommandOutput) => void
  ): void;

  /**
   * @see {@link EvaluateDataTableValuesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link EvaluateDataTableValuesCommandOutput}.
   */
  paginateEvaluateDataTableValues(
    args: EvaluateDataTableValuesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<EvaluateDataTableValuesCommandOutput>;

  /**
   * @see {@link GetCurrentMetricDataCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link GetCurrentMetricDataCommandOutput}.
   */
  paginateGetCurrentMetricData(
    args: GetCurrentMetricDataCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<GetCurrentMetricDataCommandOutput>;

  /**
   * @see {@link GetCurrentUserDataCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link GetCurrentUserDataCommandOutput}.
   */
  paginateGetCurrentUserData(
    args: GetCurrentUserDataCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<GetCurrentUserDataCommandOutput>;

  /**
   * @see {@link GetMetricDataCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link GetMetricDataCommandOutput}.
   */
  paginateGetMetricData(
    args: GetMetricDataCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<GetMetricDataCommandOutput>;

  /**
   * @see {@link GetMetricDataV2Command}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link GetMetricDataV2CommandOutput}.
   */
  paginateGetMetricDataV2(
    args: GetMetricDataV2CommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<GetMetricDataV2CommandOutput>;

  /**
   * @see {@link ListAgentStatusesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListAgentStatusesCommandOutput}.
   */
  paginateListAgentStatuses(
    args: ListAgentStatusesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListAgentStatusesCommandOutput, NonNullable<ListAgentStatusesCommandOutput["AgentStatusSummaryList"]>[number]>;

  /**
   * @see {@link ListAnalyticsDashboardsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListAnalyticsDashboardsCommandOutput}.
   */
  paginateListAnalyticsDashboards(
    args: ListAnalyticsDashboardsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListAnalyticsDashboardsCommandOutput, NonNullable<ListAnalyticsDashboardsCommandOutput["DashboardSummaryList"]>[number]>;

  /**
   * @see {@link ListAnalyticsWidgetsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListAnalyticsWidgetsCommandOutput}.
   */
  paginateListAnalyticsWidgets(
    args: ListAnalyticsWidgetsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListAnalyticsWidgetsCommandOutput, NonNullable<ListAnalyticsWidgetsCommandOutput["WidgetSummaryList"]>[number]>;

  /**
   * @see {@link ListApprovedOriginsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListApprovedOriginsCommandOutput}.
   */
  paginateListApprovedOrigins(
    args: ListApprovedOriginsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListApprovedOriginsCommandOutput, NonNullable<ListApprovedOriginsCommandOutput["Origins"]>[number]>;

  /**
   * @see {@link ListAttachedFilesConfigurationsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListAttachedFilesConfigurationsCommandOutput}.
   */
  paginateListAttachedFilesConfigurations(
    args: ListAttachedFilesConfigurationsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListAttachedFilesConfigurationsCommandOutput, NonNullable<ListAttachedFilesConfigurationsCommandOutput["AttachedFilesConfigurations"]>[number]>;

  /**
   * @see {@link ListAuthenticationProfilesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListAuthenticationProfilesCommandOutput}.
   */
  paginateListAuthenticationProfiles(
    args: ListAuthenticationProfilesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListAuthenticationProfilesCommandOutput, NonNullable<ListAuthenticationProfilesCommandOutput["AuthenticationProfileSummaryList"]>[number]>;

  /**
   * @see {@link ListBotsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListBotsCommandOutput}.
   */
  paginateListBots(
    args: ListBotsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListBotsCommandOutput, NonNullable<ListBotsCommandOutput["LexBots"]>[number]>;

  /**
   * @see {@link ListChildHoursOfOperationsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListChildHoursOfOperationsCommandOutput}.
   */
  paginateListChildHoursOfOperations(
    args: ListChildHoursOfOperationsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListChildHoursOfOperationsCommandOutput, NonNullable<ListChildHoursOfOperationsCommandOutput["ChildHoursOfOperationsSummaryList"]>[number]>;

  /**
   * @see {@link ListContactEvaluationsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListContactEvaluationsCommandOutput}.
   */
  paginateListContactEvaluations(
    args: ListContactEvaluationsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListContactEvaluationsCommandOutput, NonNullable<ListContactEvaluationsCommandOutput["EvaluationSummaryList"]>[number]>;

  /**
   * @see {@link ListContactFlowAliasesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListContactFlowAliasesCommandOutput}.
   */
  paginateListContactFlowAliases(
    args: ListContactFlowAliasesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListContactFlowAliasesCommandOutput, NonNullable<ListContactFlowAliasesCommandOutput["ContactFlowAliasSummaryList"]>[number]>;

  /**
   * @see {@link ListContactFlowModuleAliasesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListContactFlowModuleAliasesCommandOutput}.
   */
  paginateListContactFlowModuleAliases(
    args: ListContactFlowModuleAliasesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListContactFlowModuleAliasesCommandOutput, NonNullable<ListContactFlowModuleAliasesCommandOutput["ContactFlowModuleAliasSummaryList"]>[number]>;

  /**
   * @see {@link ListContactFlowModulesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListContactFlowModulesCommandOutput}.
   */
  paginateListContactFlowModules(
    args: ListContactFlowModulesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListContactFlowModulesCommandOutput, NonNullable<ListContactFlowModulesCommandOutput["ContactFlowModulesSummaryList"]>[number]>;

  /**
   * @see {@link ListContactFlowModuleVersionsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListContactFlowModuleVersionsCommandOutput}.
   */
  paginateListContactFlowModuleVersions(
    args: ListContactFlowModuleVersionsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListContactFlowModuleVersionsCommandOutput, NonNullable<ListContactFlowModuleVersionsCommandOutput["ContactFlowModuleVersionSummaryList"]>[number]>;

  /**
   * @see {@link ListContactFlowsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListContactFlowsCommandOutput}.
   */
  paginateListContactFlows(
    args: ListContactFlowsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListContactFlowsCommandOutput, NonNullable<ListContactFlowsCommandOutput["ContactFlowSummaryList"]>[number]>;

  /**
   * @see {@link ListContactFlowVersionsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListContactFlowVersionsCommandOutput}.
   */
  paginateListContactFlowVersions(
    args: ListContactFlowVersionsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListContactFlowVersionsCommandOutput, NonNullable<ListContactFlowVersionsCommandOutput["ContactFlowVersionSummaryList"]>[number]>;

  /**
   * @see {@link ListContactReferencesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListContactReferencesCommandOutput}.
   */
  paginateListContactReferences(
    args: ListContactReferencesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListContactReferencesCommandOutput, NonNullable<ListContactReferencesCommandOutput["ReferenceSummaryList"]>[number]>;

  /**
   * @see {@link ListDataTableAttributesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListDataTableAttributesCommandOutput}.
   */
  paginateListDataTableAttributes(
    args: ListDataTableAttributesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListDataTableAttributesCommandOutput, NonNullable<ListDataTableAttributesCommandOutput["Attributes"]>[number]>;

  /**
   * @see {@link ListDataTablePrimaryValuesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListDataTablePrimaryValuesCommandOutput}.
   */
  paginateListDataTablePrimaryValues(
    args: ListDataTablePrimaryValuesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListDataTablePrimaryValuesCommandOutput, NonNullable<ListDataTablePrimaryValuesCommandOutput["PrimaryValuesList"]>[number]>;

  /**
   * @see {@link ListDataTablesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListDataTablesCommandOutput}.
   */
  paginateListDataTables(
    args: ListDataTablesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListDataTablesCommandOutput, NonNullable<ListDataTablesCommandOutput["DataTableSummaryList"]>[number]>;

  /**
   * @see {@link ListDataTableValuesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListDataTableValuesCommandOutput}.
   */
  paginateListDataTableValues(
    args: ListDataTableValuesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListDataTableValuesCommandOutput, NonNullable<ListDataTableValuesCommandOutput["Values"]>[number]>;

  /**
   * @see {@link ListDefaultVocabulariesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListDefaultVocabulariesCommandOutput}.
   */
  paginateListDefaultVocabularies(
    args: ListDefaultVocabulariesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListDefaultVocabulariesCommandOutput, NonNullable<ListDefaultVocabulariesCommandOutput["DefaultVocabularyList"]>[number]>;

  /**
   * @see {@link ListEntitySecurityProfilesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListEntitySecurityProfilesCommandOutput}.
   */
  paginateListEntitySecurityProfiles(
    args: ListEntitySecurityProfilesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListEntitySecurityProfilesCommandOutput, NonNullable<ListEntitySecurityProfilesCommandOutput["SecurityProfiles"]>[number]>;

  /**
   * @see {@link ListEvaluationFormAIVersionsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListEvaluationFormAIVersionsCommandOutput}.
   */
  paginateListEvaluationFormAIVersions(
    args: ListEvaluationFormAIVersionsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListEvaluationFormAIVersionsCommandOutput, NonNullable<ListEvaluationFormAIVersionsCommandOutput["AIVersionSummaries"]>[number]>;

  /**
   * @see {@link ListEvaluationFormsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListEvaluationFormsCommandOutput}.
   */
  paginateListEvaluationForms(
    args: ListEvaluationFormsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListEvaluationFormsCommandOutput, NonNullable<ListEvaluationFormsCommandOutput["EvaluationFormSummaryList"]>[number]>;

  /**
   * @see {@link ListEvaluationFormVersionsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListEvaluationFormVersionsCommandOutput}.
   */
  paginateListEvaluationFormVersions(
    args: ListEvaluationFormVersionsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListEvaluationFormVersionsCommandOutput, NonNullable<ListEvaluationFormVersionsCommandOutput["EvaluationFormVersionSummaryList"]>[number]>;

  /**
   * @see {@link ListExtractionDefinitionsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListExtractionDefinitionsCommandOutput}.
   */
  paginateListExtractionDefinitions(
    args: ListExtractionDefinitionsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListExtractionDefinitionsCommandOutput, NonNullable<ListExtractionDefinitionsCommandOutput["ExtractionDefinitionSummaryList"]>[number]>;

  /**
   * @see {@link ListFlowAssociationsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListFlowAssociationsCommandOutput}.
   */
  paginateListFlowAssociations(
    args: ListFlowAssociationsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListFlowAssociationsCommandOutput, NonNullable<ListFlowAssociationsCommandOutput["FlowAssociationSummaryList"]>[number]>;

  /**
   * @see {@link ListHoursOfOperationOverridesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListHoursOfOperationOverridesCommandOutput}.
   */
  paginateListHoursOfOperationOverrides(
    args: ListHoursOfOperationOverridesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListHoursOfOperationOverridesCommandOutput, NonNullable<ListHoursOfOperationOverridesCommandOutput["HoursOfOperationOverrideList"]>[number]>;

  /**
   * @see {@link ListHoursOfOperationsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListHoursOfOperationsCommandOutput}.
   */
  paginateListHoursOfOperations(
    args: ListHoursOfOperationsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListHoursOfOperationsCommandOutput, NonNullable<ListHoursOfOperationsCommandOutput["HoursOfOperationSummaryList"]>[number]>;

  /**
   * @see {@link ListInstanceAttributesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListInstanceAttributesCommandOutput}.
   */
  paginateListInstanceAttributes(
    args: ListInstanceAttributesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListInstanceAttributesCommandOutput, NonNullable<ListInstanceAttributesCommandOutput["Attributes"]>[number]>;

  /**
   * @see {@link ListInstancesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListInstancesCommandOutput}.
   */
  paginateListInstances(
    args?: ListInstancesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListInstancesCommandOutput, NonNullable<ListInstancesCommandOutput["InstanceSummaryList"]>[number]>;

  /**
   * @see {@link ListInstanceStorageConfigsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListInstanceStorageConfigsCommandOutput}.
   */
  paginateListInstanceStorageConfigs(
    args: ListInstanceStorageConfigsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListInstanceStorageConfigsCommandOutput, NonNullable<ListInstanceStorageConfigsCommandOutput["StorageConfigs"]>[number]>;

  /**
   * @see {@link ListIntegrationAssociationsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListIntegrationAssociationsCommandOutput}.
   */
  paginateListIntegrationAssociations(
    args: ListIntegrationAssociationsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListIntegrationAssociationsCommandOutput, NonNullable<ListIntegrationAssociationsCommandOutput["IntegrationAssociationSummaryList"]>[number]>;

  /**
   * @see {@link ListLambdaFunctionsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListLambdaFunctionsCommandOutput}.
   */
  paginateListLambdaFunctions(
    args: ListLambdaFunctionsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListLambdaFunctionsCommandOutput, NonNullable<ListLambdaFunctionsCommandOutput["LambdaFunctions"]>[number]>;

  /**
   * @see {@link ListLexBotsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListLexBotsCommandOutput}.
   */
  paginateListLexBots(
    args: ListLexBotsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListLexBotsCommandOutput, NonNullable<ListLexBotsCommandOutput["LexBots"]>[number]>;

  /**
   * @see {@link ListMetricsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListMetricsCommandOutput}.
   */
  paginateListMetrics(
    args: ListMetricsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListMetricsCommandOutput, NonNullable<ListMetricsCommandOutput["MetricSummaryList"]>[number]>;

  /**
   * @see {@link ListPhoneNumbersCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListPhoneNumbersCommandOutput}.
   */
  paginateListPhoneNumbers(
    args: ListPhoneNumbersCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListPhoneNumbersCommandOutput, NonNullable<ListPhoneNumbersCommandOutput["PhoneNumberSummaryList"]>[number]>;

  /**
   * @see {@link ListPhoneNumbersV2Command}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListPhoneNumbersV2CommandOutput}.
   */
  paginateListPhoneNumbersV2(
    args?: ListPhoneNumbersV2CommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListPhoneNumbersV2CommandOutput, NonNullable<ListPhoneNumbersV2CommandOutput["ListPhoneNumbersSummaryList"]>[number]>;

  /**
   * @see {@link ListPredefinedAttributesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListPredefinedAttributesCommandOutput}.
   */
  paginateListPredefinedAttributes(
    args: ListPredefinedAttributesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListPredefinedAttributesCommandOutput, NonNullable<ListPredefinedAttributesCommandOutput["PredefinedAttributeSummaryList"]>[number]>;

  /**
   * @see {@link ListPromptsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListPromptsCommandOutput}.
   */
  paginateListPrompts(
    args: ListPromptsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListPromptsCommandOutput, NonNullable<ListPromptsCommandOutput["PromptSummaryList"]>[number]>;

  /**
   * @see {@link ListQueueQuickConnectsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListQueueQuickConnectsCommandOutput}.
   */
  paginateListQueueQuickConnects(
    args: ListQueueQuickConnectsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListQueueQuickConnectsCommandOutput, NonNullable<ListQueueQuickConnectsCommandOutput["QuickConnectSummaryList"]>[number]>;

  /**
   * @see {@link ListQueuesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListQueuesCommandOutput}.
   */
  paginateListQueues(
    args: ListQueuesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListQueuesCommandOutput, NonNullable<ListQueuesCommandOutput["QueueSummaryList"]>[number]>;

  /**
   * @see {@link ListQuickConnectsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListQuickConnectsCommandOutput}.
   */
  paginateListQuickConnects(
    args: ListQuickConnectsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListQuickConnectsCommandOutput, NonNullable<ListQuickConnectsCommandOutput["QuickConnectSummaryList"]>[number]>;

  /**
   * @see {@link ListRealtimeContactAnalysisSegmentsV2Command}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListRealtimeContactAnalysisSegmentsV2CommandOutput}.
   */
  paginateListRealtimeContactAnalysisSegmentsV2(
    args: ListRealtimeContactAnalysisSegmentsV2CommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<ListRealtimeContactAnalysisSegmentsV2CommandOutput>;

  /**
   * @see {@link ListReplicationFindingsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListReplicationFindingsCommandOutput}.
   */
  paginateListReplicationFindings(
    args: ListReplicationFindingsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListReplicationFindingsCommandOutput, NonNullable<ListReplicationFindingsCommandOutput["ReplicationFindingsList"]>[number]>;

  /**
   * @see {@link ListRoutingProfileManualAssignmentQueuesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListRoutingProfileManualAssignmentQueuesCommandOutput}.
   */
  paginateListRoutingProfileManualAssignmentQueues(
    args: ListRoutingProfileManualAssignmentQueuesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListRoutingProfileManualAssignmentQueuesCommandOutput, NonNullable<ListRoutingProfileManualAssignmentQueuesCommandOutput["RoutingProfileManualAssignmentQueueConfigSummaryList"]>[number]>;

  /**
   * @see {@link ListRoutingProfileQueuesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListRoutingProfileQueuesCommandOutput}.
   */
  paginateListRoutingProfileQueues(
    args: ListRoutingProfileQueuesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListRoutingProfileQueuesCommandOutput, NonNullable<ListRoutingProfileQueuesCommandOutput["RoutingProfileQueueConfigSummaryList"]>[number]>;

  /**
   * @see {@link ListRoutingProfilesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListRoutingProfilesCommandOutput}.
   */
  paginateListRoutingProfiles(
    args: ListRoutingProfilesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListRoutingProfilesCommandOutput, NonNullable<ListRoutingProfilesCommandOutput["RoutingProfileSummaryList"]>[number]>;

  /**
   * @see {@link ListRulesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListRulesCommandOutput}.
   */
  paginateListRules(
    args: ListRulesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListRulesCommandOutput, NonNullable<ListRulesCommandOutput["RuleSummaryList"]>[number]>;

  /**
   * @see {@link ListSecurityKeysCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListSecurityKeysCommandOutput}.
   */
  paginateListSecurityKeys(
    args: ListSecurityKeysCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListSecurityKeysCommandOutput, NonNullable<ListSecurityKeysCommandOutput["SecurityKeys"]>[number]>;

  /**
   * @see {@link ListSecurityProfileAIAgentsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListSecurityProfileAIAgentsCommandOutput}.
   */
  paginateListSecurityProfileAIAgents(
    args: ListSecurityProfileAIAgentsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListSecurityProfileAIAgentsCommandOutput, NonNullable<ListSecurityProfileAIAgentsCommandOutput["AllowedAIAgents"]>[number]>;

  /**
   * @see {@link ListSecurityProfileApplicationsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListSecurityProfileApplicationsCommandOutput}.
   */
  paginateListSecurityProfileApplications(
    args: ListSecurityProfileApplicationsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListSecurityProfileApplicationsCommandOutput, NonNullable<ListSecurityProfileApplicationsCommandOutput["Applications"]>[number]>;

  /**
   * @see {@link ListSecurityProfileFlowModulesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListSecurityProfileFlowModulesCommandOutput}.
   */
  paginateListSecurityProfileFlowModules(
    args: ListSecurityProfileFlowModulesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListSecurityProfileFlowModulesCommandOutput, NonNullable<ListSecurityProfileFlowModulesCommandOutput["AllowedFlowModules"]>[number]>;

  /**
   * @see {@link ListSecurityProfilePermissionsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListSecurityProfilePermissionsCommandOutput}.
   */
  paginateListSecurityProfilePermissions(
    args: ListSecurityProfilePermissionsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListSecurityProfilePermissionsCommandOutput, NonNullable<ListSecurityProfilePermissionsCommandOutput["Permissions"]>[number]>;

  /**
   * @see {@link ListSecurityProfilesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListSecurityProfilesCommandOutput}.
   */
  paginateListSecurityProfiles(
    args: ListSecurityProfilesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListSecurityProfilesCommandOutput, NonNullable<ListSecurityProfilesCommandOutput["SecurityProfileSummaryList"]>[number]>;

  /**
   * @see {@link ListTaskTemplatesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListTaskTemplatesCommandOutput}.
   */
  paginateListTaskTemplates(
    args: ListTaskTemplatesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListTaskTemplatesCommandOutput, NonNullable<ListTaskTemplatesCommandOutput["TaskTemplates"]>[number]>;

  /**
   * @see {@link ListTestCasesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListTestCasesCommandOutput}.
   */
  paginateListTestCases(
    args: ListTestCasesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListTestCasesCommandOutput, NonNullable<ListTestCasesCommandOutput["TestCaseSummaryList"]>[number]>;

  /**
   * @see {@link ListTrafficDistributionGroupsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListTrafficDistributionGroupsCommandOutput}.
   */
  paginateListTrafficDistributionGroups(
    args?: ListTrafficDistributionGroupsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListTrafficDistributionGroupsCommandOutput, NonNullable<ListTrafficDistributionGroupsCommandOutput["TrafficDistributionGroupSummaryList"]>[number]>;

  /**
   * @see {@link ListTrafficDistributionGroupUsersCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListTrafficDistributionGroupUsersCommandOutput}.
   */
  paginateListTrafficDistributionGroupUsers(
    args: ListTrafficDistributionGroupUsersCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListTrafficDistributionGroupUsersCommandOutput, NonNullable<ListTrafficDistributionGroupUsersCommandOutput["TrafficDistributionGroupUserSummaryList"]>[number]>;

  /**
   * @see {@link ListUseCasesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListUseCasesCommandOutput}.
   */
  paginateListUseCases(
    args: ListUseCasesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListUseCasesCommandOutput, NonNullable<ListUseCasesCommandOutput["UseCaseSummaryList"]>[number]>;

  /**
   * @see {@link ListUserHierarchyGroupsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListUserHierarchyGroupsCommandOutput}.
   */
  paginateListUserHierarchyGroups(
    args: ListUserHierarchyGroupsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListUserHierarchyGroupsCommandOutput, NonNullable<ListUserHierarchyGroupsCommandOutput["UserHierarchyGroupSummaryList"]>[number]>;

  /**
   * @see {@link ListUserProficienciesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListUserProficienciesCommandOutput}.
   */
  paginateListUserProficiencies(
    args: ListUserProficienciesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListUserProficienciesCommandOutput, NonNullable<ListUserProficienciesCommandOutput["UserProficiencyList"]>[number]>;

  /**
   * @see {@link ListUsersCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListUsersCommandOutput}.
   */
  paginateListUsers(
    args: ListUsersCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListUsersCommandOutput, NonNullable<ListUsersCommandOutput["UserSummaryList"]>[number]>;

  /**
   * @see {@link ListViewsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListViewsCommandOutput}.
   */
  paginateListViews(
    args: ListViewsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListViewsCommandOutput, NonNullable<ListViewsCommandOutput["ViewsSummaryList"]>[number]>;

  /**
   * @see {@link ListViewVersionsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListViewVersionsCommandOutput}.
   */
  paginateListViewVersions(
    args: ListViewVersionsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListViewVersionsCommandOutput, NonNullable<ListViewVersionsCommandOutput["ViewVersionSummaryList"]>[number]>;

  /**
   * @see {@link ListWorkspacePagesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListWorkspacePagesCommandOutput}.
   */
  paginateListWorkspacePages(
    args: ListWorkspacePagesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListWorkspacePagesCommandOutput, NonNullable<ListWorkspacePagesCommandOutput["WorkspacePageList"]>[number]>;

  /**
   * @see {@link ListWorkspacesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListWorkspacesCommandOutput}.
   */
  paginateListWorkspaces(
    args: ListWorkspacesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListWorkspacesCommandOutput, NonNullable<ListWorkspacesCommandOutput["WorkspaceSummaryList"]>[number]>;

  /**
   * @see {@link SearchAgentStatusesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link SearchAgentStatusesCommandOutput}.
   */
  paginateSearchAgentStatuses(
    args: SearchAgentStatusesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<SearchAgentStatusesCommandOutput, NonNullable<SearchAgentStatusesCommandOutput["AgentStatuses"]>[number]>;

  /**
   * @see {@link SearchAnalyticsDashboardsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link SearchAnalyticsDashboardsCommandOutput}.
   */
  paginateSearchAnalyticsDashboards(
    args: SearchAnalyticsDashboardsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<SearchAnalyticsDashboardsCommandOutput, NonNullable<SearchAnalyticsDashboardsCommandOutput["Dashboards"]>[number]>;

  /**
   * @see {@link SearchAnalyticsWidgetsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link SearchAnalyticsWidgetsCommandOutput}.
   */
  paginateSearchAnalyticsWidgets(
    args: SearchAnalyticsWidgetsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<SearchAnalyticsWidgetsCommandOutput, NonNullable<SearchAnalyticsWidgetsCommandOutput["Widgets"]>[number]>;

  /**
   * @see {@link SearchAvailablePhoneNumbersCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link SearchAvailablePhoneNumbersCommandOutput}.
   */
  paginateSearchAvailablePhoneNumbers(
    args: SearchAvailablePhoneNumbersCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<SearchAvailablePhoneNumbersCommandOutput, NonNullable<SearchAvailablePhoneNumbersCommandOutput["AvailableNumbersList"]>[number]>;

  /**
   * @see {@link SearchContactFlowModulesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link SearchContactFlowModulesCommandOutput}.
   */
  paginateSearchContactFlowModules(
    args: SearchContactFlowModulesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<SearchContactFlowModulesCommandOutput, NonNullable<SearchContactFlowModulesCommandOutput["ContactFlowModules"]>[number]>;

  /**
   * @see {@link SearchContactFlowsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link SearchContactFlowsCommandOutput}.
   */
  paginateSearchContactFlows(
    args: SearchContactFlowsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<SearchContactFlowsCommandOutput, NonNullable<SearchContactFlowsCommandOutput["ContactFlows"]>[number]>;

  /**
   * @see {@link SearchContactsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link SearchContactsCommandOutput}.
   */
  paginateSearchContacts(
    args: SearchContactsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<SearchContactsCommandOutput, NonNullable<SearchContactsCommandOutput["Contacts"]>[number]>;

  /**
   * @see {@link SearchDataTablesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link SearchDataTablesCommandOutput}.
   */
  paginateSearchDataTables(
    args: SearchDataTablesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<SearchDataTablesCommandOutput, NonNullable<SearchDataTablesCommandOutput["DataTables"]>[number]>;

  /**
   * @see {@link SearchHoursOfOperationOverridesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link SearchHoursOfOperationOverridesCommandOutput}.
   */
  paginateSearchHoursOfOperationOverrides(
    args: SearchHoursOfOperationOverridesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<SearchHoursOfOperationOverridesCommandOutput, NonNullable<SearchHoursOfOperationOverridesCommandOutput["HoursOfOperationOverrides"]>[number]>;

  /**
   * @see {@link SearchHoursOfOperationsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link SearchHoursOfOperationsCommandOutput}.
   */
  paginateSearchHoursOfOperations(
    args: SearchHoursOfOperationsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<SearchHoursOfOperationsCommandOutput, NonNullable<SearchHoursOfOperationsCommandOutput["HoursOfOperations"]>[number]>;

  /**
   * @see {@link SearchMetricsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link SearchMetricsCommandOutput}.
   */
  paginateSearchMetrics(
    args: SearchMetricsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<SearchMetricsCommandOutput, NonNullable<SearchMetricsCommandOutput["Metrics"]>[number]>;

  /**
   * @see {@link SearchPredefinedAttributesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link SearchPredefinedAttributesCommandOutput}.
   */
  paginateSearchPredefinedAttributes(
    args: SearchPredefinedAttributesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<SearchPredefinedAttributesCommandOutput, NonNullable<SearchPredefinedAttributesCommandOutput["PredefinedAttributes"]>[number]>;

  /**
   * @see {@link SearchPromptsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link SearchPromptsCommandOutput}.
   */
  paginateSearchPrompts(
    args: SearchPromptsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<SearchPromptsCommandOutput, NonNullable<SearchPromptsCommandOutput["Prompts"]>[number]>;

  /**
   * @see {@link SearchQueuesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link SearchQueuesCommandOutput}.
   */
  paginateSearchQueues(
    args: SearchQueuesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<SearchQueuesCommandOutput, NonNullable<SearchQueuesCommandOutput["Queues"]>[number]>;

  /**
   * @see {@link SearchQuickConnectsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link SearchQuickConnectsCommandOutput}.
   */
  paginateSearchQuickConnects(
    args: SearchQuickConnectsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<SearchQuickConnectsCommandOutput, NonNullable<SearchQuickConnectsCommandOutput["QuickConnects"]>[number]>;

  /**
   * @see {@link SearchResourceTagsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link SearchResourceTagsCommandOutput}.
   */
  paginateSearchResourceTags(
    args: SearchResourceTagsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<SearchResourceTagsCommandOutput, NonNullable<SearchResourceTagsCommandOutput["Tags"]>[number]>;

  /**
   * @see {@link SearchRoutingProfilesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link SearchRoutingProfilesCommandOutput}.
   */
  paginateSearchRoutingProfiles(
    args: SearchRoutingProfilesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<SearchRoutingProfilesCommandOutput, NonNullable<SearchRoutingProfilesCommandOutput["RoutingProfiles"]>[number]>;

  /**
   * @see {@link SearchRulesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link SearchRulesCommandOutput}.
   */
  paginateSearchRules(
    args: SearchRulesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<SearchRulesCommandOutput, NonNullable<SearchRulesCommandOutput["Rules"]>[number]>;

  /**
   * @see {@link SearchSecurityProfilesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link SearchSecurityProfilesCommandOutput}.
   */
  paginateSearchSecurityProfiles(
    args: SearchSecurityProfilesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<SearchSecurityProfilesCommandOutput, NonNullable<SearchSecurityProfilesCommandOutput["SecurityProfiles"]>[number]>;

  /**
   * @see {@link SearchTaskTemplatesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link SearchTaskTemplatesCommandOutput}.
   */
  paginateSearchTaskTemplates(
    args: SearchTaskTemplatesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<SearchTaskTemplatesCommandOutput, NonNullable<SearchTaskTemplatesCommandOutput["TaskTemplates"]>[number]>;

  /**
   * @see {@link SearchTestCasesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link SearchTestCasesCommandOutput}.
   */
  paginateSearchTestCases(
    args: SearchTestCasesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<SearchTestCasesCommandOutput, NonNullable<SearchTestCasesCommandOutput["TestCases"]>[number]>;

  /**
   * @see {@link SearchUserHierarchyGroupsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link SearchUserHierarchyGroupsCommandOutput}.
   */
  paginateSearchUserHierarchyGroups(
    args: SearchUserHierarchyGroupsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<SearchUserHierarchyGroupsCommandOutput, NonNullable<SearchUserHierarchyGroupsCommandOutput["UserHierarchyGroups"]>[number]>;

  /**
   * @see {@link SearchUsersCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link SearchUsersCommandOutput}.
   */
  paginateSearchUsers(
    args: SearchUsersCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<SearchUsersCommandOutput, NonNullable<SearchUsersCommandOutput["Users"]>[number]>;

  /**
   * @see {@link SearchViewsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link SearchViewsCommandOutput}.
   */
  paginateSearchViews(
    args: SearchViewsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<SearchViewsCommandOutput, NonNullable<SearchViewsCommandOutput["Views"]>[number]>;

  /**
   * @see {@link SearchVocabulariesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link SearchVocabulariesCommandOutput}.
   */
  paginateSearchVocabularies(
    args: SearchVocabulariesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<SearchVocabulariesCommandOutput, NonNullable<SearchVocabulariesCommandOutput["VocabularySummaryList"]>[number]>;

  /**
   * @see {@link SearchWorkspaceAssociationsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link SearchWorkspaceAssociationsCommandOutput}.
   */
  paginateSearchWorkspaceAssociations(
    args: SearchWorkspaceAssociationsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<SearchWorkspaceAssociationsCommandOutput, NonNullable<SearchWorkspaceAssociationsCommandOutput["WorkspaceAssociations"]>[number]>;

  /**
   * @see {@link SearchWorkspacesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link SearchWorkspacesCommandOutput}.
   */
  paginateSearchWorkspaces(
    args: SearchWorkspacesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<SearchWorkspacesCommandOutput, NonNullable<SearchWorkspacesCommandOutput["Workspaces"]>[number]>;
}

/**
 * > **Note:** Amazon Connect now refers to a portfolio of agentic solutions for business functions. The legacy product is now called
 * > Amazon Connect Customer, or simply Customer. The legacy name is used interchangeably in this documentation.
 *
 * - [Connect Customer Customer
 *   actions](https://docs.aws.amazon.com/connect/latest/APIReference/API_Operations_Amazon_Connect_Service.html)
 * - [Connect Customer Customer data types](https://docs.aws.amazon.com/connect/latest/APIReference/API_Types_Amazon_Connect_Service.html)
 *
 * Connect Customer Customer engages customers at every touchpoint and creates deeper relationships with AI powered capabilities.
 *
 * Build and manage customer communication experiences. Connect customers to agents, enable intelligent routing, and track performance in
 * real-time.
 *
 * There are limits to the number of Connect Customer resources that you can create. There are also limits to the number of requests that
 * you can make per second. For more information, see [Connect Customer Service
 * Quotas](https://docs.aws.amazon.com/connect/latest/adminguide/amazon-connect-service-limits.html) in the *Connect Customer
 * Administrator Guide*.
 *
 * You can use an endpoint to connect programmatically to an Amazon Web Services service. For a list of Connect Customer endpoints, see
 * [Connect Customer Endpoints](https://docs.aws.amazon.com/general/latest/gr/connect_region.html).
 *
 * @public
 */
export class Connect extends ConnectClient implements Connect {}
createAggregatedClient(commands, Connect, { paginators });
