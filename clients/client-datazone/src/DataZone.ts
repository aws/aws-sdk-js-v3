// smithy-typescript generated code
import { createAggregatedClient } from "@smithy/core/client";
import type {
  HttpHandlerOptions as __HttpHandlerOptions,
  ItemsPaginator,
  MetricsRecorder as __MetricsRecorder,
  PaginationConfiguration,
} from "@smithy/types";

import {
  type AcceptPredictionsCommandInput,
  type AcceptPredictionsCommandOutput,
  AcceptPredictionsCommand,
} from "./commands/AcceptPredictionsCommand";
import {
  type AcceptSubscriptionRequestCommandInput,
  type AcceptSubscriptionRequestCommandOutput,
  AcceptSubscriptionRequestCommand,
} from "./commands/AcceptSubscriptionRequestCommand";
import {
  type AddEntityOwnerCommandInput,
  type AddEntityOwnerCommandOutput,
  AddEntityOwnerCommand,
} from "./commands/AddEntityOwnerCommand";
import {
  type AddPolicyGrantCommandInput,
  type AddPolicyGrantCommandOutput,
  AddPolicyGrantCommand,
} from "./commands/AddPolicyGrantCommand";
import {
  type AssociateEnvironmentRoleCommandInput,
  type AssociateEnvironmentRoleCommandOutput,
  AssociateEnvironmentRoleCommand,
} from "./commands/AssociateEnvironmentRoleCommand";
import {
  type AssociateGovernedTermsCommandInput,
  type AssociateGovernedTermsCommandOutput,
  AssociateGovernedTermsCommand,
} from "./commands/AssociateGovernedTermsCommand";
import {
  type BatchGetAttributesMetadataCommandInput,
  type BatchGetAttributesMetadataCommandOutput,
  BatchGetAttributesMetadataCommand,
} from "./commands/BatchGetAttributesMetadataCommand";
import {
  type BatchPutAttributesMetadataCommandInput,
  type BatchPutAttributesMetadataCommandOutput,
  BatchPutAttributesMetadataCommand,
} from "./commands/BatchPutAttributesMetadataCommand";
import {
  type CancelMetadataGenerationRunCommandInput,
  type CancelMetadataGenerationRunCommandOutput,
  CancelMetadataGenerationRunCommand,
} from "./commands/CancelMetadataGenerationRunCommand";
import {
  type CancelSubscriptionCommandInput,
  type CancelSubscriptionCommandOutput,
  CancelSubscriptionCommand,
} from "./commands/CancelSubscriptionCommand";
import {
  type CreateAccountPoolCommandInput,
  type CreateAccountPoolCommandOutput,
  CreateAccountPoolCommand,
} from "./commands/CreateAccountPoolCommand";
import {
  type CreateAssetCommandInput,
  type CreateAssetCommandOutput,
  CreateAssetCommand,
} from "./commands/CreateAssetCommand";
import {
  type CreateAssetFilterCommandInput,
  type CreateAssetFilterCommandOutput,
  CreateAssetFilterCommand,
} from "./commands/CreateAssetFilterCommand";
import {
  type CreateAssetRevisionCommandInput,
  type CreateAssetRevisionCommandOutput,
  CreateAssetRevisionCommand,
} from "./commands/CreateAssetRevisionCommand";
import {
  type CreateAssetTypeCommandInput,
  type CreateAssetTypeCommandOutput,
  CreateAssetTypeCommand,
} from "./commands/CreateAssetTypeCommand";
import {
  type CreateConnectionCommandInput,
  type CreateConnectionCommandOutput,
  CreateConnectionCommand,
} from "./commands/CreateConnectionCommand";
import {
  type CreateDataProductCommandInput,
  type CreateDataProductCommandOutput,
  CreateDataProductCommand,
} from "./commands/CreateDataProductCommand";
import {
  type CreateDataProductRevisionCommandInput,
  type CreateDataProductRevisionCommandOutput,
  CreateDataProductRevisionCommand,
} from "./commands/CreateDataProductRevisionCommand";
import {
  type CreateDataSourceCommandInput,
  type CreateDataSourceCommandOutput,
  CreateDataSourceCommand,
} from "./commands/CreateDataSourceCommand";
import {
  type CreateDesignationCommandInput,
  type CreateDesignationCommandOutput,
  CreateDesignationCommand,
} from "./commands/CreateDesignationCommand";
import {
  type CreateDomainCommandInput,
  type CreateDomainCommandOutput,
  CreateDomainCommand,
} from "./commands/CreateDomainCommand";
import {
  type CreateDomainUnitCommandInput,
  type CreateDomainUnitCommandOutput,
  CreateDomainUnitCommand,
} from "./commands/CreateDomainUnitCommand";
import {
  type CreateEnvironmentActionCommandInput,
  type CreateEnvironmentActionCommandOutput,
  CreateEnvironmentActionCommand,
} from "./commands/CreateEnvironmentActionCommand";
import {
  type CreateEnvironmentBlueprintCommandInput,
  type CreateEnvironmentBlueprintCommandOutput,
  CreateEnvironmentBlueprintCommand,
} from "./commands/CreateEnvironmentBlueprintCommand";
import {
  type CreateEnvironmentCommandInput,
  type CreateEnvironmentCommandOutput,
  CreateEnvironmentCommand,
} from "./commands/CreateEnvironmentCommand";
import {
  type CreateEnvironmentProfileCommandInput,
  type CreateEnvironmentProfileCommandOutput,
  CreateEnvironmentProfileCommand,
} from "./commands/CreateEnvironmentProfileCommand";
import {
  type CreateFormTypeCommandInput,
  type CreateFormTypeCommandOutput,
  CreateFormTypeCommand,
} from "./commands/CreateFormTypeCommand";
import {
  type CreateGlossaryCommandInput,
  type CreateGlossaryCommandOutput,
  CreateGlossaryCommand,
} from "./commands/CreateGlossaryCommand";
import {
  type CreateGlossaryTermCommandInput,
  type CreateGlossaryTermCommandOutput,
  CreateGlossaryTermCommand,
} from "./commands/CreateGlossaryTermCommand";
import {
  type CreateGroupProfileCommandInput,
  type CreateGroupProfileCommandOutput,
  CreateGroupProfileCommand,
} from "./commands/CreateGroupProfileCommand";
import {
  type CreateListingChangeSetCommandInput,
  type CreateListingChangeSetCommandOutput,
  CreateListingChangeSetCommand,
} from "./commands/CreateListingChangeSetCommand";
import {
  type CreateNotebookCommandInput,
  type CreateNotebookCommandOutput,
  CreateNotebookCommand,
} from "./commands/CreateNotebookCommand";
import {
  type CreateProjectCommandInput,
  type CreateProjectCommandOutput,
  CreateProjectCommand,
} from "./commands/CreateProjectCommand";
import {
  type CreateProjectMembershipCommandInput,
  type CreateProjectMembershipCommandOutput,
  CreateProjectMembershipCommand,
} from "./commands/CreateProjectMembershipCommand";
import {
  type CreateProjectProfileCommandInput,
  type CreateProjectProfileCommandOutput,
  CreateProjectProfileCommand,
} from "./commands/CreateProjectProfileCommand";
import {
  type CreateRuleCommandInput,
  type CreateRuleCommandOutput,
  CreateRuleCommand,
} from "./commands/CreateRuleCommand";
import {
  type CreateSubscriptionGrantCommandInput,
  type CreateSubscriptionGrantCommandOutput,
  CreateSubscriptionGrantCommand,
} from "./commands/CreateSubscriptionGrantCommand";
import {
  type CreateSubscriptionRequestCommandInput,
  type CreateSubscriptionRequestCommandOutput,
  CreateSubscriptionRequestCommand,
} from "./commands/CreateSubscriptionRequestCommand";
import {
  type CreateSubscriptionTargetCommandInput,
  type CreateSubscriptionTargetCommandOutput,
  CreateSubscriptionTargetCommand,
} from "./commands/CreateSubscriptionTargetCommand";
import {
  type CreateUserProfileCommandInput,
  type CreateUserProfileCommandOutput,
  CreateUserProfileCommand,
} from "./commands/CreateUserProfileCommand";
import {
  type DeleteAccountPoolCommandInput,
  type DeleteAccountPoolCommandOutput,
  DeleteAccountPoolCommand,
} from "./commands/DeleteAccountPoolCommand";
import {
  type DeleteAssetCommandInput,
  type DeleteAssetCommandOutput,
  DeleteAssetCommand,
} from "./commands/DeleteAssetCommand";
import {
  type DeleteAssetFilterCommandInput,
  type DeleteAssetFilterCommandOutput,
  DeleteAssetFilterCommand,
} from "./commands/DeleteAssetFilterCommand";
import {
  type DeleteAssetTypeCommandInput,
  type DeleteAssetTypeCommandOutput,
  DeleteAssetTypeCommand,
} from "./commands/DeleteAssetTypeCommand";
import {
  type DeleteConnectionCommandInput,
  type DeleteConnectionCommandOutput,
  DeleteConnectionCommand,
} from "./commands/DeleteConnectionCommand";
import {
  type DeleteDataExportConfigurationCommandInput,
  type DeleteDataExportConfigurationCommandOutput,
  DeleteDataExportConfigurationCommand,
} from "./commands/DeleteDataExportConfigurationCommand";
import {
  type DeleteDataProductCommandInput,
  type DeleteDataProductCommandOutput,
  DeleteDataProductCommand,
} from "./commands/DeleteDataProductCommand";
import {
  type DeleteDataSourceCommandInput,
  type DeleteDataSourceCommandOutput,
  DeleteDataSourceCommand,
} from "./commands/DeleteDataSourceCommand";
import {
  type DeleteDesignationCommandInput,
  type DeleteDesignationCommandOutput,
  DeleteDesignationCommand,
} from "./commands/DeleteDesignationCommand";
import {
  type DeleteDomainCommandInput,
  type DeleteDomainCommandOutput,
  DeleteDomainCommand,
} from "./commands/DeleteDomainCommand";
import {
  type DeleteDomainUnitCommandInput,
  type DeleteDomainUnitCommandOutput,
  DeleteDomainUnitCommand,
} from "./commands/DeleteDomainUnitCommand";
import {
  type DeleteEnvironmentActionCommandInput,
  type DeleteEnvironmentActionCommandOutput,
  DeleteEnvironmentActionCommand,
} from "./commands/DeleteEnvironmentActionCommand";
import {
  type DeleteEnvironmentBlueprintCommandInput,
  type DeleteEnvironmentBlueprintCommandOutput,
  DeleteEnvironmentBlueprintCommand,
} from "./commands/DeleteEnvironmentBlueprintCommand";
import {
  type DeleteEnvironmentBlueprintConfigurationCommandInput,
  type DeleteEnvironmentBlueprintConfigurationCommandOutput,
  DeleteEnvironmentBlueprintConfigurationCommand,
} from "./commands/DeleteEnvironmentBlueprintConfigurationCommand";
import {
  type DeleteEnvironmentCommandInput,
  type DeleteEnvironmentCommandOutput,
  DeleteEnvironmentCommand,
} from "./commands/DeleteEnvironmentCommand";
import {
  type DeleteEnvironmentProfileCommandInput,
  type DeleteEnvironmentProfileCommandOutput,
  DeleteEnvironmentProfileCommand,
} from "./commands/DeleteEnvironmentProfileCommand";
import {
  type DeleteFormTypeCommandInput,
  type DeleteFormTypeCommandOutput,
  DeleteFormTypeCommand,
} from "./commands/DeleteFormTypeCommand";
import {
  type DeleteGlossaryCommandInput,
  type DeleteGlossaryCommandOutput,
  DeleteGlossaryCommand,
} from "./commands/DeleteGlossaryCommand";
import {
  type DeleteGlossaryTermCommandInput,
  type DeleteGlossaryTermCommandOutput,
  DeleteGlossaryTermCommand,
} from "./commands/DeleteGlossaryTermCommand";
import {
  type DeleteLineageEventCommandInput,
  type DeleteLineageEventCommandOutput,
  DeleteLineageEventCommand,
} from "./commands/DeleteLineageEventCommand";
import {
  type DeleteListingCommandInput,
  type DeleteListingCommandOutput,
  DeleteListingCommand,
} from "./commands/DeleteListingCommand";
import {
  type DeleteNotebookCommandInput,
  type DeleteNotebookCommandOutput,
  DeleteNotebookCommand,
} from "./commands/DeleteNotebookCommand";
import {
  type DeleteProjectCommandInput,
  type DeleteProjectCommandOutput,
  DeleteProjectCommand,
} from "./commands/DeleteProjectCommand";
import {
  type DeleteProjectMembershipCommandInput,
  type DeleteProjectMembershipCommandOutput,
  DeleteProjectMembershipCommand,
} from "./commands/DeleteProjectMembershipCommand";
import {
  type DeleteProjectProfileCommandInput,
  type DeleteProjectProfileCommandOutput,
  DeleteProjectProfileCommand,
} from "./commands/DeleteProjectProfileCommand";
import {
  type DeleteRuleCommandInput,
  type DeleteRuleCommandOutput,
  DeleteRuleCommand,
} from "./commands/DeleteRuleCommand";
import {
  type DeleteSubscriptionGrantCommandInput,
  type DeleteSubscriptionGrantCommandOutput,
  DeleteSubscriptionGrantCommand,
} from "./commands/DeleteSubscriptionGrantCommand";
import {
  type DeleteSubscriptionRequestCommandInput,
  type DeleteSubscriptionRequestCommandOutput,
  DeleteSubscriptionRequestCommand,
} from "./commands/DeleteSubscriptionRequestCommand";
import {
  type DeleteSubscriptionTargetCommandInput,
  type DeleteSubscriptionTargetCommandOutput,
  DeleteSubscriptionTargetCommand,
} from "./commands/DeleteSubscriptionTargetCommand";
import {
  type DeleteTimeSeriesDataPointsCommandInput,
  type DeleteTimeSeriesDataPointsCommandOutput,
  DeleteTimeSeriesDataPointsCommand,
} from "./commands/DeleteTimeSeriesDataPointsCommand";
import {
  type DisassociateEnvironmentRoleCommandInput,
  type DisassociateEnvironmentRoleCommandOutput,
  DisassociateEnvironmentRoleCommand,
} from "./commands/DisassociateEnvironmentRoleCommand";
import {
  type DisassociateGovernedTermsCommandInput,
  type DisassociateGovernedTermsCommandOutput,
  DisassociateGovernedTermsCommand,
} from "./commands/DisassociateGovernedTermsCommand";
import {
  type GetAccountPoolCommandInput,
  type GetAccountPoolCommandOutput,
  GetAccountPoolCommand,
} from "./commands/GetAccountPoolCommand";
import { type GetAssetCommandInput, type GetAssetCommandOutput, GetAssetCommand } from "./commands/GetAssetCommand";
import {
  type GetAssetFilterCommandInput,
  type GetAssetFilterCommandOutput,
  GetAssetFilterCommand,
} from "./commands/GetAssetFilterCommand";
import {
  type GetAssetTypeCommandInput,
  type GetAssetTypeCommandOutput,
  GetAssetTypeCommand,
} from "./commands/GetAssetTypeCommand";
import {
  type GetConnectionCommandInput,
  type GetConnectionCommandOutput,
  GetConnectionCommand,
} from "./commands/GetConnectionCommand";
import {
  type GetDataExportConfigurationCommandInput,
  type GetDataExportConfigurationCommandOutput,
  GetDataExportConfigurationCommand,
} from "./commands/GetDataExportConfigurationCommand";
import {
  type GetDataProductCommandInput,
  type GetDataProductCommandOutput,
  GetDataProductCommand,
} from "./commands/GetDataProductCommand";
import {
  type GetDataSourceCommandInput,
  type GetDataSourceCommandOutput,
  GetDataSourceCommand,
} from "./commands/GetDataSourceCommand";
import {
  type GetDataSourceRunCommandInput,
  type GetDataSourceRunCommandOutput,
  GetDataSourceRunCommand,
} from "./commands/GetDataSourceRunCommand";
import {
  type GetDesignationCommandInput,
  type GetDesignationCommandOutput,
  GetDesignationCommand,
} from "./commands/GetDesignationCommand";
import { type GetDomainCommandInput, type GetDomainCommandOutput, GetDomainCommand } from "./commands/GetDomainCommand";
import {
  type GetDomainUnitCommandInput,
  type GetDomainUnitCommandOutput,
  GetDomainUnitCommand,
} from "./commands/GetDomainUnitCommand";
import {
  type GetEnvironmentActionCommandInput,
  type GetEnvironmentActionCommandOutput,
  GetEnvironmentActionCommand,
} from "./commands/GetEnvironmentActionCommand";
import {
  type GetEnvironmentBlueprintCommandInput,
  type GetEnvironmentBlueprintCommandOutput,
  GetEnvironmentBlueprintCommand,
} from "./commands/GetEnvironmentBlueprintCommand";
import {
  type GetEnvironmentBlueprintConfigurationCommandInput,
  type GetEnvironmentBlueprintConfigurationCommandOutput,
  GetEnvironmentBlueprintConfigurationCommand,
} from "./commands/GetEnvironmentBlueprintConfigurationCommand";
import {
  type GetEnvironmentCommandInput,
  type GetEnvironmentCommandOutput,
  GetEnvironmentCommand,
} from "./commands/GetEnvironmentCommand";
import {
  type GetEnvironmentCredentialsCommandInput,
  type GetEnvironmentCredentialsCommandOutput,
  GetEnvironmentCredentialsCommand,
} from "./commands/GetEnvironmentCredentialsCommand";
import {
  type GetEnvironmentProfileCommandInput,
  type GetEnvironmentProfileCommandOutput,
  GetEnvironmentProfileCommand,
} from "./commands/GetEnvironmentProfileCommand";
import {
  type GetFormTypeCommandInput,
  type GetFormTypeCommandOutput,
  GetFormTypeCommand,
} from "./commands/GetFormTypeCommand";
import {
  type GetGlossaryCommandInput,
  type GetGlossaryCommandOutput,
  GetGlossaryCommand,
} from "./commands/GetGlossaryCommand";
import {
  type GetGlossaryTermCommandInput,
  type GetGlossaryTermCommandOutput,
  GetGlossaryTermCommand,
} from "./commands/GetGlossaryTermCommand";
import {
  type GetGroupProfileCommandInput,
  type GetGroupProfileCommandOutput,
  GetGroupProfileCommand,
} from "./commands/GetGroupProfileCommand";
import {
  type GetIamPortalLoginUrlCommandInput,
  type GetIamPortalLoginUrlCommandOutput,
  GetIamPortalLoginUrlCommand,
} from "./commands/GetIamPortalLoginUrlCommand";
import { type GetJobRunCommandInput, type GetJobRunCommandOutput, GetJobRunCommand } from "./commands/GetJobRunCommand";
import {
  type GetLineageEventCommandInput,
  type GetLineageEventCommandOutput,
  GetLineageEventCommand,
} from "./commands/GetLineageEventCommand";
import {
  type GetLineageNodeCommandInput,
  type GetLineageNodeCommandOutput,
  GetLineageNodeCommand,
} from "./commands/GetLineageNodeCommand";
import {
  type GetListingCommandInput,
  type GetListingCommandOutput,
  GetListingCommand,
} from "./commands/GetListingCommand";
import {
  type GetMetadataGenerationRunCommandInput,
  type GetMetadataGenerationRunCommandOutput,
  GetMetadataGenerationRunCommand,
} from "./commands/GetMetadataGenerationRunCommand";
import {
  type GetNotebookCommandInput,
  type GetNotebookCommandOutput,
  GetNotebookCommand,
} from "./commands/GetNotebookCommand";
import {
  type GetNotebookExportCommandInput,
  type GetNotebookExportCommandOutput,
  GetNotebookExportCommand,
} from "./commands/GetNotebookExportCommand";
import {
  type GetNotebookRunCommandInput,
  type GetNotebookRunCommandOutput,
  GetNotebookRunCommand,
} from "./commands/GetNotebookRunCommand";
import {
  type GetProjectCommandInput,
  type GetProjectCommandOutput,
  GetProjectCommand,
} from "./commands/GetProjectCommand";
import {
  type GetProjectProfileCommandInput,
  type GetProjectProfileCommandOutput,
  GetProjectProfileCommand,
} from "./commands/GetProjectProfileCommand";
import { type GetRuleCommandInput, type GetRuleCommandOutput, GetRuleCommand } from "./commands/GetRuleCommand";
import {
  type GetSubscriptionCommandInput,
  type GetSubscriptionCommandOutput,
  GetSubscriptionCommand,
} from "./commands/GetSubscriptionCommand";
import {
  type GetSubscriptionGrantCommandInput,
  type GetSubscriptionGrantCommandOutput,
  GetSubscriptionGrantCommand,
} from "./commands/GetSubscriptionGrantCommand";
import {
  type GetSubscriptionRequestDetailsCommandInput,
  type GetSubscriptionRequestDetailsCommandOutput,
  GetSubscriptionRequestDetailsCommand,
} from "./commands/GetSubscriptionRequestDetailsCommand";
import {
  type GetSubscriptionTargetCommandInput,
  type GetSubscriptionTargetCommandOutput,
  GetSubscriptionTargetCommand,
} from "./commands/GetSubscriptionTargetCommand";
import {
  type GetTimeSeriesDataPointCommandInput,
  type GetTimeSeriesDataPointCommandOutput,
  GetTimeSeriesDataPointCommand,
} from "./commands/GetTimeSeriesDataPointCommand";
import {
  type GetUserProfileCommandInput,
  type GetUserProfileCommandOutput,
  GetUserProfileCommand,
} from "./commands/GetUserProfileCommand";
import {
  type ListAccountPoolsCommandInput,
  type ListAccountPoolsCommandOutput,
  ListAccountPoolsCommand,
} from "./commands/ListAccountPoolsCommand";
import {
  type ListAccountsInAccountPoolCommandInput,
  type ListAccountsInAccountPoolCommandOutput,
  ListAccountsInAccountPoolCommand,
} from "./commands/ListAccountsInAccountPoolCommand";
import {
  type ListAssetFiltersCommandInput,
  type ListAssetFiltersCommandOutput,
  ListAssetFiltersCommand,
} from "./commands/ListAssetFiltersCommand";
import {
  type ListAssetRevisionsCommandInput,
  type ListAssetRevisionsCommandOutput,
  ListAssetRevisionsCommand,
} from "./commands/ListAssetRevisionsCommand";
import {
  type ListConnectionsCommandInput,
  type ListConnectionsCommandOutput,
  ListConnectionsCommand,
} from "./commands/ListConnectionsCommand";
import {
  type ListDataProductRevisionsCommandInput,
  type ListDataProductRevisionsCommandOutput,
  ListDataProductRevisionsCommand,
} from "./commands/ListDataProductRevisionsCommand";
import {
  type ListDataSourceRunActivitiesCommandInput,
  type ListDataSourceRunActivitiesCommandOutput,
  ListDataSourceRunActivitiesCommand,
} from "./commands/ListDataSourceRunActivitiesCommand";
import {
  type ListDataSourceRunsCommandInput,
  type ListDataSourceRunsCommandOutput,
  ListDataSourceRunsCommand,
} from "./commands/ListDataSourceRunsCommand";
import {
  type ListDataSourcesCommandInput,
  type ListDataSourcesCommandOutput,
  ListDataSourcesCommand,
} from "./commands/ListDataSourcesCommand";
import {
  type ListDesignationsCommandInput,
  type ListDesignationsCommandOutput,
  ListDesignationsCommand,
} from "./commands/ListDesignationsCommand";
import {
  type ListDomainsCommandInput,
  type ListDomainsCommandOutput,
  ListDomainsCommand,
} from "./commands/ListDomainsCommand";
import {
  type ListDomainUnitsForParentCommandInput,
  type ListDomainUnitsForParentCommandOutput,
  ListDomainUnitsForParentCommand,
} from "./commands/ListDomainUnitsForParentCommand";
import {
  type ListEntityOwnersCommandInput,
  type ListEntityOwnersCommandOutput,
  ListEntityOwnersCommand,
} from "./commands/ListEntityOwnersCommand";
import {
  type ListEnvironmentActionsCommandInput,
  type ListEnvironmentActionsCommandOutput,
  ListEnvironmentActionsCommand,
} from "./commands/ListEnvironmentActionsCommand";
import {
  type ListEnvironmentBlueprintConfigurationsCommandInput,
  type ListEnvironmentBlueprintConfigurationsCommandOutput,
  ListEnvironmentBlueprintConfigurationsCommand,
} from "./commands/ListEnvironmentBlueprintConfigurationsCommand";
import {
  type ListEnvironmentBlueprintsCommandInput,
  type ListEnvironmentBlueprintsCommandOutput,
  ListEnvironmentBlueprintsCommand,
} from "./commands/ListEnvironmentBlueprintsCommand";
import {
  type ListEnvironmentProfilesCommandInput,
  type ListEnvironmentProfilesCommandOutput,
  ListEnvironmentProfilesCommand,
} from "./commands/ListEnvironmentProfilesCommand";
import {
  type ListEnvironmentsCommandInput,
  type ListEnvironmentsCommandOutput,
  ListEnvironmentsCommand,
} from "./commands/ListEnvironmentsCommand";
import {
  type ListJobRunsCommandInput,
  type ListJobRunsCommandOutput,
  ListJobRunsCommand,
} from "./commands/ListJobRunsCommand";
import {
  type ListLineageEventsCommandInput,
  type ListLineageEventsCommandOutput,
  ListLineageEventsCommand,
} from "./commands/ListLineageEventsCommand";
import {
  type ListLineageNodeHistoryCommandInput,
  type ListLineageNodeHistoryCommandOutput,
  ListLineageNodeHistoryCommand,
} from "./commands/ListLineageNodeHistoryCommand";
import {
  type ListMetadataGenerationRunsCommandInput,
  type ListMetadataGenerationRunsCommandOutput,
  ListMetadataGenerationRunsCommand,
} from "./commands/ListMetadataGenerationRunsCommand";
import {
  type ListNotebookRunsCommandInput,
  type ListNotebookRunsCommandOutput,
  ListNotebookRunsCommand,
} from "./commands/ListNotebookRunsCommand";
import {
  type ListNotebooksCommandInput,
  type ListNotebooksCommandOutput,
  ListNotebooksCommand,
} from "./commands/ListNotebooksCommand";
import {
  type ListNotificationsCommandInput,
  type ListNotificationsCommandOutput,
  ListNotificationsCommand,
} from "./commands/ListNotificationsCommand";
import {
  type ListPolicyGrantsCommandInput,
  type ListPolicyGrantsCommandOutput,
  ListPolicyGrantsCommand,
} from "./commands/ListPolicyGrantsCommand";
import {
  type ListProjectMembershipsCommandInput,
  type ListProjectMembershipsCommandOutput,
  ListProjectMembershipsCommand,
} from "./commands/ListProjectMembershipsCommand";
import {
  type ListProjectProfilesCommandInput,
  type ListProjectProfilesCommandOutput,
  ListProjectProfilesCommand,
} from "./commands/ListProjectProfilesCommand";
import {
  type ListProjectsCommandInput,
  type ListProjectsCommandOutput,
  ListProjectsCommand,
} from "./commands/ListProjectsCommand";
import { type ListRulesCommandInput, type ListRulesCommandOutput, ListRulesCommand } from "./commands/ListRulesCommand";
import {
  type ListSubscriptionGrantsCommandInput,
  type ListSubscriptionGrantsCommandOutput,
  ListSubscriptionGrantsCommand,
} from "./commands/ListSubscriptionGrantsCommand";
import {
  type ListSubscriptionRequestsCommandInput,
  type ListSubscriptionRequestsCommandOutput,
  ListSubscriptionRequestsCommand,
} from "./commands/ListSubscriptionRequestsCommand";
import {
  type ListSubscriptionsCommandInput,
  type ListSubscriptionsCommandOutput,
  ListSubscriptionsCommand,
} from "./commands/ListSubscriptionsCommand";
import {
  type ListSubscriptionTargetsCommandInput,
  type ListSubscriptionTargetsCommandOutput,
  ListSubscriptionTargetsCommand,
} from "./commands/ListSubscriptionTargetsCommand";
import {
  type ListTagsForResourceCommandInput,
  type ListTagsForResourceCommandOutput,
  ListTagsForResourceCommand,
} from "./commands/ListTagsForResourceCommand";
import {
  type ListTimeSeriesDataPointsCommandInput,
  type ListTimeSeriesDataPointsCommandOutput,
  ListTimeSeriesDataPointsCommand,
} from "./commands/ListTimeSeriesDataPointsCommand";
import {
  type PostLineageEventCommandInput,
  type PostLineageEventCommandOutput,
  PostLineageEventCommand,
} from "./commands/PostLineageEventCommand";
import {
  type PostTimeSeriesDataPointsCommandInput,
  type PostTimeSeriesDataPointsCommandOutput,
  PostTimeSeriesDataPointsCommand,
} from "./commands/PostTimeSeriesDataPointsCommand";
import {
  type PutDataExportConfigurationCommandInput,
  type PutDataExportConfigurationCommandOutput,
  PutDataExportConfigurationCommand,
} from "./commands/PutDataExportConfigurationCommand";
import {
  type PutEnvironmentBlueprintConfigurationCommandInput,
  type PutEnvironmentBlueprintConfigurationCommandOutput,
  PutEnvironmentBlueprintConfigurationCommand,
} from "./commands/PutEnvironmentBlueprintConfigurationCommand";
import {
  type QueryGraphCommandInput,
  type QueryGraphCommandOutput,
  QueryGraphCommand,
} from "./commands/QueryGraphCommand";
import {
  type RejectPredictionsCommandInput,
  type RejectPredictionsCommandOutput,
  RejectPredictionsCommand,
} from "./commands/RejectPredictionsCommand";
import {
  type RejectSubscriptionRequestCommandInput,
  type RejectSubscriptionRequestCommandOutput,
  RejectSubscriptionRequestCommand,
} from "./commands/RejectSubscriptionRequestCommand";
import {
  type RemoveEntityOwnerCommandInput,
  type RemoveEntityOwnerCommandOutput,
  RemoveEntityOwnerCommand,
} from "./commands/RemoveEntityOwnerCommand";
import {
  type RemovePolicyGrantCommandInput,
  type RemovePolicyGrantCommandOutput,
  RemovePolicyGrantCommand,
} from "./commands/RemovePolicyGrantCommand";
import {
  type RevokeSubscriptionCommandInput,
  type RevokeSubscriptionCommandOutput,
  RevokeSubscriptionCommand,
} from "./commands/RevokeSubscriptionCommand";
import { type SearchCommandInput, type SearchCommandOutput, SearchCommand } from "./commands/SearchCommand";
import {
  type SearchGroupProfilesCommandInput,
  type SearchGroupProfilesCommandOutput,
  SearchGroupProfilesCommand,
} from "./commands/SearchGroupProfilesCommand";
import {
  type SearchListingsCommandInput,
  type SearchListingsCommandOutput,
  SearchListingsCommand,
} from "./commands/SearchListingsCommand";
import {
  type SearchTypesCommandInput,
  type SearchTypesCommandOutput,
  SearchTypesCommand,
} from "./commands/SearchTypesCommand";
import {
  type SearchUserProfilesCommandInput,
  type SearchUserProfilesCommandOutput,
  SearchUserProfilesCommand,
} from "./commands/SearchUserProfilesCommand";
import {
  type StartDataSourceRunCommandInput,
  type StartDataSourceRunCommandOutput,
  StartDataSourceRunCommand,
} from "./commands/StartDataSourceRunCommand";
import {
  type StartMetadataGenerationRunCommandInput,
  type StartMetadataGenerationRunCommandOutput,
  StartMetadataGenerationRunCommand,
} from "./commands/StartMetadataGenerationRunCommand";
import {
  type StartNotebookExportCommandInput,
  type StartNotebookExportCommandOutput,
  StartNotebookExportCommand,
} from "./commands/StartNotebookExportCommand";
import {
  type StartNotebookImportCommandInput,
  type StartNotebookImportCommandOutput,
  StartNotebookImportCommand,
} from "./commands/StartNotebookImportCommand";
import {
  type StartNotebookRunCommandInput,
  type StartNotebookRunCommandOutput,
  StartNotebookRunCommand,
} from "./commands/StartNotebookRunCommand";
import {
  type StartNotebookSyncCommandInput,
  type StartNotebookSyncCommandOutput,
  StartNotebookSyncCommand,
} from "./commands/StartNotebookSyncCommand";
import {
  type StopNotebookRunCommandInput,
  type StopNotebookRunCommandOutput,
  StopNotebookRunCommand,
} from "./commands/StopNotebookRunCommand";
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
  type UpdateAccountPoolCommandInput,
  type UpdateAccountPoolCommandOutput,
  UpdateAccountPoolCommand,
} from "./commands/UpdateAccountPoolCommand";
import {
  type UpdateAssetFilterCommandInput,
  type UpdateAssetFilterCommandOutput,
  UpdateAssetFilterCommand,
} from "./commands/UpdateAssetFilterCommand";
import {
  type UpdateAssetOwnerCommandInput,
  type UpdateAssetOwnerCommandOutput,
  UpdateAssetOwnerCommand,
} from "./commands/UpdateAssetOwnerCommand";
import {
  type UpdateConnectionCommandInput,
  type UpdateConnectionCommandOutput,
  UpdateConnectionCommand,
} from "./commands/UpdateConnectionCommand";
import {
  type UpdateDataSourceCommandInput,
  type UpdateDataSourceCommandOutput,
  UpdateDataSourceCommand,
} from "./commands/UpdateDataSourceCommand";
import {
  type UpdateDesignationCommandInput,
  type UpdateDesignationCommandOutput,
  UpdateDesignationCommand,
} from "./commands/UpdateDesignationCommand";
import {
  type UpdateDomainCommandInput,
  type UpdateDomainCommandOutput,
  UpdateDomainCommand,
} from "./commands/UpdateDomainCommand";
import {
  type UpdateDomainUnitCommandInput,
  type UpdateDomainUnitCommandOutput,
  UpdateDomainUnitCommand,
} from "./commands/UpdateDomainUnitCommand";
import {
  type UpdateEnvironmentActionCommandInput,
  type UpdateEnvironmentActionCommandOutput,
  UpdateEnvironmentActionCommand,
} from "./commands/UpdateEnvironmentActionCommand";
import {
  type UpdateEnvironmentBlueprintCommandInput,
  type UpdateEnvironmentBlueprintCommandOutput,
  UpdateEnvironmentBlueprintCommand,
} from "./commands/UpdateEnvironmentBlueprintCommand";
import {
  type UpdateEnvironmentCommandInput,
  type UpdateEnvironmentCommandOutput,
  UpdateEnvironmentCommand,
} from "./commands/UpdateEnvironmentCommand";
import {
  type UpdateEnvironmentProfileCommandInput,
  type UpdateEnvironmentProfileCommandOutput,
  UpdateEnvironmentProfileCommand,
} from "./commands/UpdateEnvironmentProfileCommand";
import {
  type UpdateGlossaryCommandInput,
  type UpdateGlossaryCommandOutput,
  UpdateGlossaryCommand,
} from "./commands/UpdateGlossaryCommand";
import {
  type UpdateGlossaryTermCommandInput,
  type UpdateGlossaryTermCommandOutput,
  UpdateGlossaryTermCommand,
} from "./commands/UpdateGlossaryTermCommand";
import {
  type UpdateGroupProfileCommandInput,
  type UpdateGroupProfileCommandOutput,
  UpdateGroupProfileCommand,
} from "./commands/UpdateGroupProfileCommand";
import {
  type UpdateNotebookCommandInput,
  type UpdateNotebookCommandOutput,
  UpdateNotebookCommand,
} from "./commands/UpdateNotebookCommand";
import {
  type UpdateProjectCommandInput,
  type UpdateProjectCommandOutput,
  UpdateProjectCommand,
} from "./commands/UpdateProjectCommand";
import {
  type UpdateProjectProfileCommandInput,
  type UpdateProjectProfileCommandOutput,
  UpdateProjectProfileCommand,
} from "./commands/UpdateProjectProfileCommand";
import {
  type UpdateRootDomainUnitOwnerCommandInput,
  type UpdateRootDomainUnitOwnerCommandOutput,
  UpdateRootDomainUnitOwnerCommand,
} from "./commands/UpdateRootDomainUnitOwnerCommand";
import {
  type UpdateRuleCommandInput,
  type UpdateRuleCommandOutput,
  UpdateRuleCommand,
} from "./commands/UpdateRuleCommand";
import {
  type UpdateSubscriptionGrantStatusCommandInput,
  type UpdateSubscriptionGrantStatusCommandOutput,
  UpdateSubscriptionGrantStatusCommand,
} from "./commands/UpdateSubscriptionGrantStatusCommand";
import {
  type UpdateSubscriptionRequestCommandInput,
  type UpdateSubscriptionRequestCommandOutput,
  UpdateSubscriptionRequestCommand,
} from "./commands/UpdateSubscriptionRequestCommand";
import {
  type UpdateSubscriptionTargetCommandInput,
  type UpdateSubscriptionTargetCommandOutput,
  UpdateSubscriptionTargetCommand,
} from "./commands/UpdateSubscriptionTargetCommand";
import {
  type UpdateUserProfileCommandInput,
  type UpdateUserProfileCommandOutput,
  UpdateUserProfileCommand,
} from "./commands/UpdateUserProfileCommand";
import { DataZoneClient } from "./DataZoneClient";
import { paginateListAccountPools } from "./pagination/ListAccountPoolsPaginator";
import { paginateListAccountsInAccountPool } from "./pagination/ListAccountsInAccountPoolPaginator";
import { paginateListAssetFilters } from "./pagination/ListAssetFiltersPaginator";
import { paginateListAssetRevisions } from "./pagination/ListAssetRevisionsPaginator";
import { paginateListConnections } from "./pagination/ListConnectionsPaginator";
import { paginateListDataProductRevisions } from "./pagination/ListDataProductRevisionsPaginator";
import { paginateListDataSourceRunActivities } from "./pagination/ListDataSourceRunActivitiesPaginator";
import { paginateListDataSourceRuns } from "./pagination/ListDataSourceRunsPaginator";
import { paginateListDataSources } from "./pagination/ListDataSourcesPaginator";
import { paginateListDesignations } from "./pagination/ListDesignationsPaginator";
import { paginateListDomains } from "./pagination/ListDomainsPaginator";
import { paginateListDomainUnitsForParent } from "./pagination/ListDomainUnitsForParentPaginator";
import { paginateListEntityOwners } from "./pagination/ListEntityOwnersPaginator";
import { paginateListEnvironmentActions } from "./pagination/ListEnvironmentActionsPaginator";
import {
  paginateListEnvironmentBlueprintConfigurations,
} from "./pagination/ListEnvironmentBlueprintConfigurationsPaginator";
import { paginateListEnvironmentBlueprints } from "./pagination/ListEnvironmentBlueprintsPaginator";
import { paginateListEnvironmentProfiles } from "./pagination/ListEnvironmentProfilesPaginator";
import { paginateListEnvironments } from "./pagination/ListEnvironmentsPaginator";
import { paginateListJobRuns } from "./pagination/ListJobRunsPaginator";
import { paginateListLineageEvents } from "./pagination/ListLineageEventsPaginator";
import { paginateListLineageNodeHistory } from "./pagination/ListLineageNodeHistoryPaginator";
import { paginateListMetadataGenerationRuns } from "./pagination/ListMetadataGenerationRunsPaginator";
import { paginateListNotebookRuns } from "./pagination/ListNotebookRunsPaginator";
import { paginateListNotebooks } from "./pagination/ListNotebooksPaginator";
import { paginateListNotifications } from "./pagination/ListNotificationsPaginator";
import { paginateListPolicyGrants } from "./pagination/ListPolicyGrantsPaginator";
import { paginateListProjectMemberships } from "./pagination/ListProjectMembershipsPaginator";
import { paginateListProjectProfiles } from "./pagination/ListProjectProfilesPaginator";
import { paginateListProjects } from "./pagination/ListProjectsPaginator";
import { paginateListRules } from "./pagination/ListRulesPaginator";
import { paginateListSubscriptionGrants } from "./pagination/ListSubscriptionGrantsPaginator";
import { paginateListSubscriptionRequests } from "./pagination/ListSubscriptionRequestsPaginator";
import { paginateListSubscriptions } from "./pagination/ListSubscriptionsPaginator";
import { paginateListSubscriptionTargets } from "./pagination/ListSubscriptionTargetsPaginator";
import { paginateListTimeSeriesDataPoints } from "./pagination/ListTimeSeriesDataPointsPaginator";
import { paginateQueryGraph } from "./pagination/QueryGraphPaginator";
import { paginateSearchGroupProfiles } from "./pagination/SearchGroupProfilesPaginator";
import { paginateSearchListings } from "./pagination/SearchListingsPaginator";
import { paginateSearch } from "./pagination/SearchPaginator";
import { paginateSearchTypes } from "./pagination/SearchTypesPaginator";
import { paginateSearchUserProfiles } from "./pagination/SearchUserProfilesPaginator";

const commands = {
  AcceptPredictionsCommand,
  AcceptSubscriptionRequestCommand,
  AddEntityOwnerCommand,
  AddPolicyGrantCommand,
  AssociateEnvironmentRoleCommand,
  AssociateGovernedTermsCommand,
  BatchGetAttributesMetadataCommand,
  BatchPutAttributesMetadataCommand,
  CancelMetadataGenerationRunCommand,
  CancelSubscriptionCommand,
  CreateAccountPoolCommand,
  CreateAssetCommand,
  CreateAssetFilterCommand,
  CreateAssetRevisionCommand,
  CreateAssetTypeCommand,
  CreateConnectionCommand,
  CreateDataProductCommand,
  CreateDataProductRevisionCommand,
  CreateDataSourceCommand,
  CreateDesignationCommand,
  CreateDomainCommand,
  CreateDomainUnitCommand,
  CreateEnvironmentCommand,
  CreateEnvironmentActionCommand,
  CreateEnvironmentBlueprintCommand,
  CreateEnvironmentProfileCommand,
  CreateFormTypeCommand,
  CreateGlossaryCommand,
  CreateGlossaryTermCommand,
  CreateGroupProfileCommand,
  CreateListingChangeSetCommand,
  CreateNotebookCommand,
  CreateProjectCommand,
  CreateProjectMembershipCommand,
  CreateProjectProfileCommand,
  CreateRuleCommand,
  CreateSubscriptionGrantCommand,
  CreateSubscriptionRequestCommand,
  CreateSubscriptionTargetCommand,
  CreateUserProfileCommand,
  DeleteAccountPoolCommand,
  DeleteAssetCommand,
  DeleteAssetFilterCommand,
  DeleteAssetTypeCommand,
  DeleteConnectionCommand,
  DeleteDataExportConfigurationCommand,
  DeleteDataProductCommand,
  DeleteDataSourceCommand,
  DeleteDesignationCommand,
  DeleteDomainCommand,
  DeleteDomainUnitCommand,
  DeleteEnvironmentCommand,
  DeleteEnvironmentActionCommand,
  DeleteEnvironmentBlueprintCommand,
  DeleteEnvironmentBlueprintConfigurationCommand,
  DeleteEnvironmentProfileCommand,
  DeleteFormTypeCommand,
  DeleteGlossaryCommand,
  DeleteGlossaryTermCommand,
  DeleteLineageEventCommand,
  DeleteListingCommand,
  DeleteNotebookCommand,
  DeleteProjectCommand,
  DeleteProjectMembershipCommand,
  DeleteProjectProfileCommand,
  DeleteRuleCommand,
  DeleteSubscriptionGrantCommand,
  DeleteSubscriptionRequestCommand,
  DeleteSubscriptionTargetCommand,
  DeleteTimeSeriesDataPointsCommand,
  DisassociateEnvironmentRoleCommand,
  DisassociateGovernedTermsCommand,
  GetAccountPoolCommand,
  GetAssetCommand,
  GetAssetFilterCommand,
  GetAssetTypeCommand,
  GetConnectionCommand,
  GetDataExportConfigurationCommand,
  GetDataProductCommand,
  GetDataSourceCommand,
  GetDataSourceRunCommand,
  GetDesignationCommand,
  GetDomainCommand,
  GetDomainUnitCommand,
  GetEnvironmentCommand,
  GetEnvironmentActionCommand,
  GetEnvironmentBlueprintCommand,
  GetEnvironmentBlueprintConfigurationCommand,
  GetEnvironmentCredentialsCommand,
  GetEnvironmentProfileCommand,
  GetFormTypeCommand,
  GetGlossaryCommand,
  GetGlossaryTermCommand,
  GetGroupProfileCommand,
  GetIamPortalLoginUrlCommand,
  GetJobRunCommand,
  GetLineageEventCommand,
  GetLineageNodeCommand,
  GetListingCommand,
  GetMetadataGenerationRunCommand,
  GetNotebookCommand,
  GetNotebookExportCommand,
  GetNotebookRunCommand,
  GetProjectCommand,
  GetProjectProfileCommand,
  GetRuleCommand,
  GetSubscriptionCommand,
  GetSubscriptionGrantCommand,
  GetSubscriptionRequestDetailsCommand,
  GetSubscriptionTargetCommand,
  GetTimeSeriesDataPointCommand,
  GetUserProfileCommand,
  ListAccountPoolsCommand,
  ListAccountsInAccountPoolCommand,
  ListAssetFiltersCommand,
  ListAssetRevisionsCommand,
  ListConnectionsCommand,
  ListDataProductRevisionsCommand,
  ListDataSourceRunActivitiesCommand,
  ListDataSourceRunsCommand,
  ListDataSourcesCommand,
  ListDesignationsCommand,
  ListDomainsCommand,
  ListDomainUnitsForParentCommand,
  ListEntityOwnersCommand,
  ListEnvironmentActionsCommand,
  ListEnvironmentBlueprintConfigurationsCommand,
  ListEnvironmentBlueprintsCommand,
  ListEnvironmentProfilesCommand,
  ListEnvironmentsCommand,
  ListJobRunsCommand,
  ListLineageEventsCommand,
  ListLineageNodeHistoryCommand,
  ListMetadataGenerationRunsCommand,
  ListNotebookRunsCommand,
  ListNotebooksCommand,
  ListNotificationsCommand,
  ListPolicyGrantsCommand,
  ListProjectMembershipsCommand,
  ListProjectProfilesCommand,
  ListProjectsCommand,
  ListRulesCommand,
  ListSubscriptionGrantsCommand,
  ListSubscriptionRequestsCommand,
  ListSubscriptionsCommand,
  ListSubscriptionTargetsCommand,
  ListTagsForResourceCommand,
  ListTimeSeriesDataPointsCommand,
  PostLineageEventCommand,
  PostTimeSeriesDataPointsCommand,
  PutDataExportConfigurationCommand,
  PutEnvironmentBlueprintConfigurationCommand,
  QueryGraphCommand,
  RejectPredictionsCommand,
  RejectSubscriptionRequestCommand,
  RemoveEntityOwnerCommand,
  RemovePolicyGrantCommand,
  RevokeSubscriptionCommand,
  SearchCommand,
  SearchGroupProfilesCommand,
  SearchListingsCommand,
  SearchTypesCommand,
  SearchUserProfilesCommand,
  StartDataSourceRunCommand,
  StartMetadataGenerationRunCommand,
  StartNotebookExportCommand,
  StartNotebookImportCommand,
  StartNotebookRunCommand,
  StartNotebookSyncCommand,
  StopNotebookRunCommand,
  TagResourceCommand,
  UntagResourceCommand,
  UpdateAccountPoolCommand,
  UpdateAssetFilterCommand,
  UpdateAssetOwnerCommand,
  UpdateConnectionCommand,
  UpdateDataSourceCommand,
  UpdateDesignationCommand,
  UpdateDomainCommand,
  UpdateDomainUnitCommand,
  UpdateEnvironmentCommand,
  UpdateEnvironmentActionCommand,
  UpdateEnvironmentBlueprintCommand,
  UpdateEnvironmentProfileCommand,
  UpdateGlossaryCommand,
  UpdateGlossaryTermCommand,
  UpdateGroupProfileCommand,
  UpdateNotebookCommand,
  UpdateProjectCommand,
  UpdateProjectProfileCommand,
  UpdateRootDomainUnitOwnerCommand,
  UpdateRuleCommand,
  UpdateSubscriptionGrantStatusCommand,
  UpdateSubscriptionRequestCommand,
  UpdateSubscriptionTargetCommand,
  UpdateUserProfileCommand,
};
const paginators = {
  paginateListAccountPools,
  paginateListAccountsInAccountPool,
  paginateListAssetFilters,
  paginateListAssetRevisions,
  paginateListConnections,
  paginateListDataProductRevisions,
  paginateListDataSourceRunActivities,
  paginateListDataSourceRuns,
  paginateListDataSources,
  paginateListDesignations,
  paginateListDomains,
  paginateListDomainUnitsForParent,
  paginateListEntityOwners,
  paginateListEnvironmentActions,
  paginateListEnvironmentBlueprintConfigurations,
  paginateListEnvironmentBlueprints,
  paginateListEnvironmentProfiles,
  paginateListEnvironments,
  paginateListJobRuns,
  paginateListLineageEvents,
  paginateListLineageNodeHistory,
  paginateListMetadataGenerationRuns,
  paginateListNotebookRuns,
  paginateListNotebooks,
  paginateListNotifications,
  paginateListPolicyGrants,
  paginateListProjectMemberships,
  paginateListProjectProfiles,
  paginateListProjects,
  paginateListRules,
  paginateListSubscriptionGrants,
  paginateListSubscriptionRequests,
  paginateListSubscriptions,
  paginateListSubscriptionTargets,
  paginateListTimeSeriesDataPoints,
  paginateQueryGraph,
  paginateSearch,
  paginateSearchGroupProfiles,
  paginateSearchListings,
  paginateSearchTypes,
  paginateSearchUserProfiles,
};

/**
 * @public
 */
export interface DataZoneRequestOptions extends __HttpHandlerOptions {
  metricsRecorder?: __MetricsRecorder<unknown>;
}

export interface DataZone {
  /**
   * @see {@link AcceptPredictionsCommand}
   */
  acceptPredictions(
    args: AcceptPredictionsCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<AcceptPredictionsCommandOutput>;
  acceptPredictions(
    args: AcceptPredictionsCommandInput,
    cb: (err: any, data?: AcceptPredictionsCommandOutput) => void
  ): void;
  acceptPredictions(
    args: AcceptPredictionsCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: AcceptPredictionsCommandOutput) => void
  ): void;

  /**
   * @see {@link AcceptSubscriptionRequestCommand}
   */
  acceptSubscriptionRequest(
    args: AcceptSubscriptionRequestCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<AcceptSubscriptionRequestCommandOutput>;
  acceptSubscriptionRequest(
    args: AcceptSubscriptionRequestCommandInput,
    cb: (err: any, data?: AcceptSubscriptionRequestCommandOutput) => void
  ): void;
  acceptSubscriptionRequest(
    args: AcceptSubscriptionRequestCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: AcceptSubscriptionRequestCommandOutput) => void
  ): void;

  /**
   * @see {@link AddEntityOwnerCommand}
   */
  addEntityOwner(
    args: AddEntityOwnerCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<AddEntityOwnerCommandOutput>;
  addEntityOwner(
    args: AddEntityOwnerCommandInput,
    cb: (err: any, data?: AddEntityOwnerCommandOutput) => void
  ): void;
  addEntityOwner(
    args: AddEntityOwnerCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: AddEntityOwnerCommandOutput) => void
  ): void;

  /**
   * @see {@link AddPolicyGrantCommand}
   */
  addPolicyGrant(
    args: AddPolicyGrantCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<AddPolicyGrantCommandOutput>;
  addPolicyGrant(
    args: AddPolicyGrantCommandInput,
    cb: (err: any, data?: AddPolicyGrantCommandOutput) => void
  ): void;
  addPolicyGrant(
    args: AddPolicyGrantCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: AddPolicyGrantCommandOutput) => void
  ): void;

  /**
   * @see {@link AssociateEnvironmentRoleCommand}
   */
  associateEnvironmentRole(
    args: AssociateEnvironmentRoleCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<AssociateEnvironmentRoleCommandOutput>;
  associateEnvironmentRole(
    args: AssociateEnvironmentRoleCommandInput,
    cb: (err: any, data?: AssociateEnvironmentRoleCommandOutput) => void
  ): void;
  associateEnvironmentRole(
    args: AssociateEnvironmentRoleCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: AssociateEnvironmentRoleCommandOutput) => void
  ): void;

  /**
   * @see {@link AssociateGovernedTermsCommand}
   */
  associateGovernedTerms(
    args: AssociateGovernedTermsCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<AssociateGovernedTermsCommandOutput>;
  associateGovernedTerms(
    args: AssociateGovernedTermsCommandInput,
    cb: (err: any, data?: AssociateGovernedTermsCommandOutput) => void
  ): void;
  associateGovernedTerms(
    args: AssociateGovernedTermsCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: AssociateGovernedTermsCommandOutput) => void
  ): void;

  /**
   * @see {@link BatchGetAttributesMetadataCommand}
   */
  batchGetAttributesMetadata(
    args: BatchGetAttributesMetadataCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<BatchGetAttributesMetadataCommandOutput>;
  batchGetAttributesMetadata(
    args: BatchGetAttributesMetadataCommandInput,
    cb: (err: any, data?: BatchGetAttributesMetadataCommandOutput) => void
  ): void;
  batchGetAttributesMetadata(
    args: BatchGetAttributesMetadataCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: BatchGetAttributesMetadataCommandOutput) => void
  ): void;

  /**
   * @see {@link BatchPutAttributesMetadataCommand}
   */
  batchPutAttributesMetadata(
    args: BatchPutAttributesMetadataCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<BatchPutAttributesMetadataCommandOutput>;
  batchPutAttributesMetadata(
    args: BatchPutAttributesMetadataCommandInput,
    cb: (err: any, data?: BatchPutAttributesMetadataCommandOutput) => void
  ): void;
  batchPutAttributesMetadata(
    args: BatchPutAttributesMetadataCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: BatchPutAttributesMetadataCommandOutput) => void
  ): void;

  /**
   * @see {@link CancelMetadataGenerationRunCommand}
   */
  cancelMetadataGenerationRun(
    args: CancelMetadataGenerationRunCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<CancelMetadataGenerationRunCommandOutput>;
  cancelMetadataGenerationRun(
    args: CancelMetadataGenerationRunCommandInput,
    cb: (err: any, data?: CancelMetadataGenerationRunCommandOutput) => void
  ): void;
  cancelMetadataGenerationRun(
    args: CancelMetadataGenerationRunCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: CancelMetadataGenerationRunCommandOutput) => void
  ): void;

  /**
   * @see {@link CancelSubscriptionCommand}
   */
  cancelSubscription(
    args: CancelSubscriptionCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<CancelSubscriptionCommandOutput>;
  cancelSubscription(
    args: CancelSubscriptionCommandInput,
    cb: (err: any, data?: CancelSubscriptionCommandOutput) => void
  ): void;
  cancelSubscription(
    args: CancelSubscriptionCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: CancelSubscriptionCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateAccountPoolCommand}
   */
  createAccountPool(
    args: CreateAccountPoolCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<CreateAccountPoolCommandOutput>;
  createAccountPool(
    args: CreateAccountPoolCommandInput,
    cb: (err: any, data?: CreateAccountPoolCommandOutput) => void
  ): void;
  createAccountPool(
    args: CreateAccountPoolCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: CreateAccountPoolCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateAssetCommand}
   */
  createAsset(
    args: CreateAssetCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<CreateAssetCommandOutput>;
  createAsset(
    args: CreateAssetCommandInput,
    cb: (err: any, data?: CreateAssetCommandOutput) => void
  ): void;
  createAsset(
    args: CreateAssetCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: CreateAssetCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateAssetFilterCommand}
   */
  createAssetFilter(
    args: CreateAssetFilterCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<CreateAssetFilterCommandOutput>;
  createAssetFilter(
    args: CreateAssetFilterCommandInput,
    cb: (err: any, data?: CreateAssetFilterCommandOutput) => void
  ): void;
  createAssetFilter(
    args: CreateAssetFilterCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: CreateAssetFilterCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateAssetRevisionCommand}
   */
  createAssetRevision(
    args: CreateAssetRevisionCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<CreateAssetRevisionCommandOutput>;
  createAssetRevision(
    args: CreateAssetRevisionCommandInput,
    cb: (err: any, data?: CreateAssetRevisionCommandOutput) => void
  ): void;
  createAssetRevision(
    args: CreateAssetRevisionCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: CreateAssetRevisionCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateAssetTypeCommand}
   */
  createAssetType(
    args: CreateAssetTypeCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<CreateAssetTypeCommandOutput>;
  createAssetType(
    args: CreateAssetTypeCommandInput,
    cb: (err: any, data?: CreateAssetTypeCommandOutput) => void
  ): void;
  createAssetType(
    args: CreateAssetTypeCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: CreateAssetTypeCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateConnectionCommand}
   */
  createConnection(
    args: CreateConnectionCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<CreateConnectionCommandOutput>;
  createConnection(
    args: CreateConnectionCommandInput,
    cb: (err: any, data?: CreateConnectionCommandOutput) => void
  ): void;
  createConnection(
    args: CreateConnectionCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: CreateConnectionCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateDataProductCommand}
   */
  createDataProduct(
    args: CreateDataProductCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<CreateDataProductCommandOutput>;
  createDataProduct(
    args: CreateDataProductCommandInput,
    cb: (err: any, data?: CreateDataProductCommandOutput) => void
  ): void;
  createDataProduct(
    args: CreateDataProductCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: CreateDataProductCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateDataProductRevisionCommand}
   */
  createDataProductRevision(
    args: CreateDataProductRevisionCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<CreateDataProductRevisionCommandOutput>;
  createDataProductRevision(
    args: CreateDataProductRevisionCommandInput,
    cb: (err: any, data?: CreateDataProductRevisionCommandOutput) => void
  ): void;
  createDataProductRevision(
    args: CreateDataProductRevisionCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: CreateDataProductRevisionCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateDataSourceCommand}
   */
  createDataSource(
    args: CreateDataSourceCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<CreateDataSourceCommandOutput>;
  createDataSource(
    args: CreateDataSourceCommandInput,
    cb: (err: any, data?: CreateDataSourceCommandOutput) => void
  ): void;
  createDataSource(
    args: CreateDataSourceCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: CreateDataSourceCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateDesignationCommand}
   */
  createDesignation(
    args: CreateDesignationCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<CreateDesignationCommandOutput>;
  createDesignation(
    args: CreateDesignationCommandInput,
    cb: (err: any, data?: CreateDesignationCommandOutput) => void
  ): void;
  createDesignation(
    args: CreateDesignationCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: CreateDesignationCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateDomainCommand}
   */
  createDomain(
    args: CreateDomainCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<CreateDomainCommandOutput>;
  createDomain(
    args: CreateDomainCommandInput,
    cb: (err: any, data?: CreateDomainCommandOutput) => void
  ): void;
  createDomain(
    args: CreateDomainCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: CreateDomainCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateDomainUnitCommand}
   */
  createDomainUnit(
    args: CreateDomainUnitCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<CreateDomainUnitCommandOutput>;
  createDomainUnit(
    args: CreateDomainUnitCommandInput,
    cb: (err: any, data?: CreateDomainUnitCommandOutput) => void
  ): void;
  createDomainUnit(
    args: CreateDomainUnitCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: CreateDomainUnitCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateEnvironmentCommand}
   */
  createEnvironment(
    args: CreateEnvironmentCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<CreateEnvironmentCommandOutput>;
  createEnvironment(
    args: CreateEnvironmentCommandInput,
    cb: (err: any, data?: CreateEnvironmentCommandOutput) => void
  ): void;
  createEnvironment(
    args: CreateEnvironmentCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: CreateEnvironmentCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateEnvironmentActionCommand}
   */
  createEnvironmentAction(
    args: CreateEnvironmentActionCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<CreateEnvironmentActionCommandOutput>;
  createEnvironmentAction(
    args: CreateEnvironmentActionCommandInput,
    cb: (err: any, data?: CreateEnvironmentActionCommandOutput) => void
  ): void;
  createEnvironmentAction(
    args: CreateEnvironmentActionCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: CreateEnvironmentActionCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateEnvironmentBlueprintCommand}
   */
  createEnvironmentBlueprint(
    args: CreateEnvironmentBlueprintCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<CreateEnvironmentBlueprintCommandOutput>;
  createEnvironmentBlueprint(
    args: CreateEnvironmentBlueprintCommandInput,
    cb: (err: any, data?: CreateEnvironmentBlueprintCommandOutput) => void
  ): void;
  createEnvironmentBlueprint(
    args: CreateEnvironmentBlueprintCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: CreateEnvironmentBlueprintCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateEnvironmentProfileCommand}
   */
  createEnvironmentProfile(
    args: CreateEnvironmentProfileCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<CreateEnvironmentProfileCommandOutput>;
  createEnvironmentProfile(
    args: CreateEnvironmentProfileCommandInput,
    cb: (err: any, data?: CreateEnvironmentProfileCommandOutput) => void
  ): void;
  createEnvironmentProfile(
    args: CreateEnvironmentProfileCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: CreateEnvironmentProfileCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateFormTypeCommand}
   */
  createFormType(
    args: CreateFormTypeCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<CreateFormTypeCommandOutput>;
  createFormType(
    args: CreateFormTypeCommandInput,
    cb: (err: any, data?: CreateFormTypeCommandOutput) => void
  ): void;
  createFormType(
    args: CreateFormTypeCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: CreateFormTypeCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateGlossaryCommand}
   */
  createGlossary(
    args: CreateGlossaryCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<CreateGlossaryCommandOutput>;
  createGlossary(
    args: CreateGlossaryCommandInput,
    cb: (err: any, data?: CreateGlossaryCommandOutput) => void
  ): void;
  createGlossary(
    args: CreateGlossaryCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: CreateGlossaryCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateGlossaryTermCommand}
   */
  createGlossaryTerm(
    args: CreateGlossaryTermCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<CreateGlossaryTermCommandOutput>;
  createGlossaryTerm(
    args: CreateGlossaryTermCommandInput,
    cb: (err: any, data?: CreateGlossaryTermCommandOutput) => void
  ): void;
  createGlossaryTerm(
    args: CreateGlossaryTermCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: CreateGlossaryTermCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateGroupProfileCommand}
   */
  createGroupProfile(
    args: CreateGroupProfileCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<CreateGroupProfileCommandOutput>;
  createGroupProfile(
    args: CreateGroupProfileCommandInput,
    cb: (err: any, data?: CreateGroupProfileCommandOutput) => void
  ): void;
  createGroupProfile(
    args: CreateGroupProfileCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: CreateGroupProfileCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateListingChangeSetCommand}
   */
  createListingChangeSet(
    args: CreateListingChangeSetCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<CreateListingChangeSetCommandOutput>;
  createListingChangeSet(
    args: CreateListingChangeSetCommandInput,
    cb: (err: any, data?: CreateListingChangeSetCommandOutput) => void
  ): void;
  createListingChangeSet(
    args: CreateListingChangeSetCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: CreateListingChangeSetCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateNotebookCommand}
   */
  createNotebook(
    args: CreateNotebookCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<CreateNotebookCommandOutput>;
  createNotebook(
    args: CreateNotebookCommandInput,
    cb: (err: any, data?: CreateNotebookCommandOutput) => void
  ): void;
  createNotebook(
    args: CreateNotebookCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: CreateNotebookCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateProjectCommand}
   */
  createProject(
    args: CreateProjectCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<CreateProjectCommandOutput>;
  createProject(
    args: CreateProjectCommandInput,
    cb: (err: any, data?: CreateProjectCommandOutput) => void
  ): void;
  createProject(
    args: CreateProjectCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: CreateProjectCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateProjectMembershipCommand}
   */
  createProjectMembership(
    args: CreateProjectMembershipCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<CreateProjectMembershipCommandOutput>;
  createProjectMembership(
    args: CreateProjectMembershipCommandInput,
    cb: (err: any, data?: CreateProjectMembershipCommandOutput) => void
  ): void;
  createProjectMembership(
    args: CreateProjectMembershipCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: CreateProjectMembershipCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateProjectProfileCommand}
   */
  createProjectProfile(
    args: CreateProjectProfileCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<CreateProjectProfileCommandOutput>;
  createProjectProfile(
    args: CreateProjectProfileCommandInput,
    cb: (err: any, data?: CreateProjectProfileCommandOutput) => void
  ): void;
  createProjectProfile(
    args: CreateProjectProfileCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: CreateProjectProfileCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateRuleCommand}
   */
  createRule(
    args: CreateRuleCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<CreateRuleCommandOutput>;
  createRule(
    args: CreateRuleCommandInput,
    cb: (err: any, data?: CreateRuleCommandOutput) => void
  ): void;
  createRule(
    args: CreateRuleCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: CreateRuleCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateSubscriptionGrantCommand}
   */
  createSubscriptionGrant(
    args: CreateSubscriptionGrantCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<CreateSubscriptionGrantCommandOutput>;
  createSubscriptionGrant(
    args: CreateSubscriptionGrantCommandInput,
    cb: (err: any, data?: CreateSubscriptionGrantCommandOutput) => void
  ): void;
  createSubscriptionGrant(
    args: CreateSubscriptionGrantCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: CreateSubscriptionGrantCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateSubscriptionRequestCommand}
   */
  createSubscriptionRequest(
    args: CreateSubscriptionRequestCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<CreateSubscriptionRequestCommandOutput>;
  createSubscriptionRequest(
    args: CreateSubscriptionRequestCommandInput,
    cb: (err: any, data?: CreateSubscriptionRequestCommandOutput) => void
  ): void;
  createSubscriptionRequest(
    args: CreateSubscriptionRequestCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: CreateSubscriptionRequestCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateSubscriptionTargetCommand}
   */
  createSubscriptionTarget(
    args: CreateSubscriptionTargetCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<CreateSubscriptionTargetCommandOutput>;
  createSubscriptionTarget(
    args: CreateSubscriptionTargetCommandInput,
    cb: (err: any, data?: CreateSubscriptionTargetCommandOutput) => void
  ): void;
  createSubscriptionTarget(
    args: CreateSubscriptionTargetCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: CreateSubscriptionTargetCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateUserProfileCommand}
   */
  createUserProfile(
    args: CreateUserProfileCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<CreateUserProfileCommandOutput>;
  createUserProfile(
    args: CreateUserProfileCommandInput,
    cb: (err: any, data?: CreateUserProfileCommandOutput) => void
  ): void;
  createUserProfile(
    args: CreateUserProfileCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: CreateUserProfileCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteAccountPoolCommand}
   */
  deleteAccountPool(
    args: DeleteAccountPoolCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<DeleteAccountPoolCommandOutput>;
  deleteAccountPool(
    args: DeleteAccountPoolCommandInput,
    cb: (err: any, data?: DeleteAccountPoolCommandOutput) => void
  ): void;
  deleteAccountPool(
    args: DeleteAccountPoolCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: DeleteAccountPoolCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteAssetCommand}
   */
  deleteAsset(
    args: DeleteAssetCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<DeleteAssetCommandOutput>;
  deleteAsset(
    args: DeleteAssetCommandInput,
    cb: (err: any, data?: DeleteAssetCommandOutput) => void
  ): void;
  deleteAsset(
    args: DeleteAssetCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: DeleteAssetCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteAssetFilterCommand}
   */
  deleteAssetFilter(
    args: DeleteAssetFilterCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<DeleteAssetFilterCommandOutput>;
  deleteAssetFilter(
    args: DeleteAssetFilterCommandInput,
    cb: (err: any, data?: DeleteAssetFilterCommandOutput) => void
  ): void;
  deleteAssetFilter(
    args: DeleteAssetFilterCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: DeleteAssetFilterCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteAssetTypeCommand}
   */
  deleteAssetType(
    args: DeleteAssetTypeCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<DeleteAssetTypeCommandOutput>;
  deleteAssetType(
    args: DeleteAssetTypeCommandInput,
    cb: (err: any, data?: DeleteAssetTypeCommandOutput) => void
  ): void;
  deleteAssetType(
    args: DeleteAssetTypeCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: DeleteAssetTypeCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteConnectionCommand}
   */
  deleteConnection(
    args: DeleteConnectionCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<DeleteConnectionCommandOutput>;
  deleteConnection(
    args: DeleteConnectionCommandInput,
    cb: (err: any, data?: DeleteConnectionCommandOutput) => void
  ): void;
  deleteConnection(
    args: DeleteConnectionCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: DeleteConnectionCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteDataExportConfigurationCommand}
   */
  deleteDataExportConfiguration(
    args: DeleteDataExportConfigurationCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<DeleteDataExportConfigurationCommandOutput>;
  deleteDataExportConfiguration(
    args: DeleteDataExportConfigurationCommandInput,
    cb: (err: any, data?: DeleteDataExportConfigurationCommandOutput) => void
  ): void;
  deleteDataExportConfiguration(
    args: DeleteDataExportConfigurationCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: DeleteDataExportConfigurationCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteDataProductCommand}
   */
  deleteDataProduct(
    args: DeleteDataProductCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<DeleteDataProductCommandOutput>;
  deleteDataProduct(
    args: DeleteDataProductCommandInput,
    cb: (err: any, data?: DeleteDataProductCommandOutput) => void
  ): void;
  deleteDataProduct(
    args: DeleteDataProductCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: DeleteDataProductCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteDataSourceCommand}
   */
  deleteDataSource(
    args: DeleteDataSourceCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<DeleteDataSourceCommandOutput>;
  deleteDataSource(
    args: DeleteDataSourceCommandInput,
    cb: (err: any, data?: DeleteDataSourceCommandOutput) => void
  ): void;
  deleteDataSource(
    args: DeleteDataSourceCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: DeleteDataSourceCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteDesignationCommand}
   */
  deleteDesignation(
    args: DeleteDesignationCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<DeleteDesignationCommandOutput>;
  deleteDesignation(
    args: DeleteDesignationCommandInput,
    cb: (err: any, data?: DeleteDesignationCommandOutput) => void
  ): void;
  deleteDesignation(
    args: DeleteDesignationCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: DeleteDesignationCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteDomainCommand}
   */
  deleteDomain(
    args: DeleteDomainCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<DeleteDomainCommandOutput>;
  deleteDomain(
    args: DeleteDomainCommandInput,
    cb: (err: any, data?: DeleteDomainCommandOutput) => void
  ): void;
  deleteDomain(
    args: DeleteDomainCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: DeleteDomainCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteDomainUnitCommand}
   */
  deleteDomainUnit(
    args: DeleteDomainUnitCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<DeleteDomainUnitCommandOutput>;
  deleteDomainUnit(
    args: DeleteDomainUnitCommandInput,
    cb: (err: any, data?: DeleteDomainUnitCommandOutput) => void
  ): void;
  deleteDomainUnit(
    args: DeleteDomainUnitCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: DeleteDomainUnitCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteEnvironmentCommand}
   */
  deleteEnvironment(
    args: DeleteEnvironmentCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<DeleteEnvironmentCommandOutput>;
  deleteEnvironment(
    args: DeleteEnvironmentCommandInput,
    cb: (err: any, data?: DeleteEnvironmentCommandOutput) => void
  ): void;
  deleteEnvironment(
    args: DeleteEnvironmentCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: DeleteEnvironmentCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteEnvironmentActionCommand}
   */
  deleteEnvironmentAction(
    args: DeleteEnvironmentActionCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<DeleteEnvironmentActionCommandOutput>;
  deleteEnvironmentAction(
    args: DeleteEnvironmentActionCommandInput,
    cb: (err: any, data?: DeleteEnvironmentActionCommandOutput) => void
  ): void;
  deleteEnvironmentAction(
    args: DeleteEnvironmentActionCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: DeleteEnvironmentActionCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteEnvironmentBlueprintCommand}
   */
  deleteEnvironmentBlueprint(
    args: DeleteEnvironmentBlueprintCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<DeleteEnvironmentBlueprintCommandOutput>;
  deleteEnvironmentBlueprint(
    args: DeleteEnvironmentBlueprintCommandInput,
    cb: (err: any, data?: DeleteEnvironmentBlueprintCommandOutput) => void
  ): void;
  deleteEnvironmentBlueprint(
    args: DeleteEnvironmentBlueprintCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: DeleteEnvironmentBlueprintCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteEnvironmentBlueprintConfigurationCommand}
   */
  deleteEnvironmentBlueprintConfiguration(
    args: DeleteEnvironmentBlueprintConfigurationCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<DeleteEnvironmentBlueprintConfigurationCommandOutput>;
  deleteEnvironmentBlueprintConfiguration(
    args: DeleteEnvironmentBlueprintConfigurationCommandInput,
    cb: (err: any, data?: DeleteEnvironmentBlueprintConfigurationCommandOutput) => void
  ): void;
  deleteEnvironmentBlueprintConfiguration(
    args: DeleteEnvironmentBlueprintConfigurationCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: DeleteEnvironmentBlueprintConfigurationCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteEnvironmentProfileCommand}
   */
  deleteEnvironmentProfile(
    args: DeleteEnvironmentProfileCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<DeleteEnvironmentProfileCommandOutput>;
  deleteEnvironmentProfile(
    args: DeleteEnvironmentProfileCommandInput,
    cb: (err: any, data?: DeleteEnvironmentProfileCommandOutput) => void
  ): void;
  deleteEnvironmentProfile(
    args: DeleteEnvironmentProfileCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: DeleteEnvironmentProfileCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteFormTypeCommand}
   */
  deleteFormType(
    args: DeleteFormTypeCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<DeleteFormTypeCommandOutput>;
  deleteFormType(
    args: DeleteFormTypeCommandInput,
    cb: (err: any, data?: DeleteFormTypeCommandOutput) => void
  ): void;
  deleteFormType(
    args: DeleteFormTypeCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: DeleteFormTypeCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteGlossaryCommand}
   */
  deleteGlossary(
    args: DeleteGlossaryCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<DeleteGlossaryCommandOutput>;
  deleteGlossary(
    args: DeleteGlossaryCommandInput,
    cb: (err: any, data?: DeleteGlossaryCommandOutput) => void
  ): void;
  deleteGlossary(
    args: DeleteGlossaryCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: DeleteGlossaryCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteGlossaryTermCommand}
   */
  deleteGlossaryTerm(
    args: DeleteGlossaryTermCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<DeleteGlossaryTermCommandOutput>;
  deleteGlossaryTerm(
    args: DeleteGlossaryTermCommandInput,
    cb: (err: any, data?: DeleteGlossaryTermCommandOutput) => void
  ): void;
  deleteGlossaryTerm(
    args: DeleteGlossaryTermCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: DeleteGlossaryTermCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteLineageEventCommand}
   */
  deleteLineageEvent(
    args: DeleteLineageEventCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<DeleteLineageEventCommandOutput>;
  deleteLineageEvent(
    args: DeleteLineageEventCommandInput,
    cb: (err: any, data?: DeleteLineageEventCommandOutput) => void
  ): void;
  deleteLineageEvent(
    args: DeleteLineageEventCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: DeleteLineageEventCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteListingCommand}
   */
  deleteListing(
    args: DeleteListingCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<DeleteListingCommandOutput>;
  deleteListing(
    args: DeleteListingCommandInput,
    cb: (err: any, data?: DeleteListingCommandOutput) => void
  ): void;
  deleteListing(
    args: DeleteListingCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: DeleteListingCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteNotebookCommand}
   */
  deleteNotebook(
    args: DeleteNotebookCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<DeleteNotebookCommandOutput>;
  deleteNotebook(
    args: DeleteNotebookCommandInput,
    cb: (err: any, data?: DeleteNotebookCommandOutput) => void
  ): void;
  deleteNotebook(
    args: DeleteNotebookCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: DeleteNotebookCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteProjectCommand}
   */
  deleteProject(
    args: DeleteProjectCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<DeleteProjectCommandOutput>;
  deleteProject(
    args: DeleteProjectCommandInput,
    cb: (err: any, data?: DeleteProjectCommandOutput) => void
  ): void;
  deleteProject(
    args: DeleteProjectCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: DeleteProjectCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteProjectMembershipCommand}
   */
  deleteProjectMembership(
    args: DeleteProjectMembershipCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<DeleteProjectMembershipCommandOutput>;
  deleteProjectMembership(
    args: DeleteProjectMembershipCommandInput,
    cb: (err: any, data?: DeleteProjectMembershipCommandOutput) => void
  ): void;
  deleteProjectMembership(
    args: DeleteProjectMembershipCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: DeleteProjectMembershipCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteProjectProfileCommand}
   */
  deleteProjectProfile(
    args: DeleteProjectProfileCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<DeleteProjectProfileCommandOutput>;
  deleteProjectProfile(
    args: DeleteProjectProfileCommandInput,
    cb: (err: any, data?: DeleteProjectProfileCommandOutput) => void
  ): void;
  deleteProjectProfile(
    args: DeleteProjectProfileCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: DeleteProjectProfileCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteRuleCommand}
   */
  deleteRule(
    args: DeleteRuleCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<DeleteRuleCommandOutput>;
  deleteRule(
    args: DeleteRuleCommandInput,
    cb: (err: any, data?: DeleteRuleCommandOutput) => void
  ): void;
  deleteRule(
    args: DeleteRuleCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: DeleteRuleCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteSubscriptionGrantCommand}
   */
  deleteSubscriptionGrant(
    args: DeleteSubscriptionGrantCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<DeleteSubscriptionGrantCommandOutput>;
  deleteSubscriptionGrant(
    args: DeleteSubscriptionGrantCommandInput,
    cb: (err: any, data?: DeleteSubscriptionGrantCommandOutput) => void
  ): void;
  deleteSubscriptionGrant(
    args: DeleteSubscriptionGrantCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: DeleteSubscriptionGrantCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteSubscriptionRequestCommand}
   */
  deleteSubscriptionRequest(
    args: DeleteSubscriptionRequestCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<DeleteSubscriptionRequestCommandOutput>;
  deleteSubscriptionRequest(
    args: DeleteSubscriptionRequestCommandInput,
    cb: (err: any, data?: DeleteSubscriptionRequestCommandOutput) => void
  ): void;
  deleteSubscriptionRequest(
    args: DeleteSubscriptionRequestCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: DeleteSubscriptionRequestCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteSubscriptionTargetCommand}
   */
  deleteSubscriptionTarget(
    args: DeleteSubscriptionTargetCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<DeleteSubscriptionTargetCommandOutput>;
  deleteSubscriptionTarget(
    args: DeleteSubscriptionTargetCommandInput,
    cb: (err: any, data?: DeleteSubscriptionTargetCommandOutput) => void
  ): void;
  deleteSubscriptionTarget(
    args: DeleteSubscriptionTargetCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: DeleteSubscriptionTargetCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteTimeSeriesDataPointsCommand}
   */
  deleteTimeSeriesDataPoints(
    args: DeleteTimeSeriesDataPointsCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<DeleteTimeSeriesDataPointsCommandOutput>;
  deleteTimeSeriesDataPoints(
    args: DeleteTimeSeriesDataPointsCommandInput,
    cb: (err: any, data?: DeleteTimeSeriesDataPointsCommandOutput) => void
  ): void;
  deleteTimeSeriesDataPoints(
    args: DeleteTimeSeriesDataPointsCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: DeleteTimeSeriesDataPointsCommandOutput) => void
  ): void;

  /**
   * @see {@link DisassociateEnvironmentRoleCommand}
   */
  disassociateEnvironmentRole(
    args: DisassociateEnvironmentRoleCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<DisassociateEnvironmentRoleCommandOutput>;
  disassociateEnvironmentRole(
    args: DisassociateEnvironmentRoleCommandInput,
    cb: (err: any, data?: DisassociateEnvironmentRoleCommandOutput) => void
  ): void;
  disassociateEnvironmentRole(
    args: DisassociateEnvironmentRoleCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: DisassociateEnvironmentRoleCommandOutput) => void
  ): void;

  /**
   * @see {@link DisassociateGovernedTermsCommand}
   */
  disassociateGovernedTerms(
    args: DisassociateGovernedTermsCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<DisassociateGovernedTermsCommandOutput>;
  disassociateGovernedTerms(
    args: DisassociateGovernedTermsCommandInput,
    cb: (err: any, data?: DisassociateGovernedTermsCommandOutput) => void
  ): void;
  disassociateGovernedTerms(
    args: DisassociateGovernedTermsCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: DisassociateGovernedTermsCommandOutput) => void
  ): void;

  /**
   * @see {@link GetAccountPoolCommand}
   */
  getAccountPool(
    args: GetAccountPoolCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<GetAccountPoolCommandOutput>;
  getAccountPool(
    args: GetAccountPoolCommandInput,
    cb: (err: any, data?: GetAccountPoolCommandOutput) => void
  ): void;
  getAccountPool(
    args: GetAccountPoolCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: GetAccountPoolCommandOutput) => void
  ): void;

  /**
   * @see {@link GetAssetCommand}
   */
  getAsset(
    args: GetAssetCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<GetAssetCommandOutput>;
  getAsset(
    args: GetAssetCommandInput,
    cb: (err: any, data?: GetAssetCommandOutput) => void
  ): void;
  getAsset(
    args: GetAssetCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: GetAssetCommandOutput) => void
  ): void;

  /**
   * @see {@link GetAssetFilterCommand}
   */
  getAssetFilter(
    args: GetAssetFilterCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<GetAssetFilterCommandOutput>;
  getAssetFilter(
    args: GetAssetFilterCommandInput,
    cb: (err: any, data?: GetAssetFilterCommandOutput) => void
  ): void;
  getAssetFilter(
    args: GetAssetFilterCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: GetAssetFilterCommandOutput) => void
  ): void;

  /**
   * @see {@link GetAssetTypeCommand}
   */
  getAssetType(
    args: GetAssetTypeCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<GetAssetTypeCommandOutput>;
  getAssetType(
    args: GetAssetTypeCommandInput,
    cb: (err: any, data?: GetAssetTypeCommandOutput) => void
  ): void;
  getAssetType(
    args: GetAssetTypeCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: GetAssetTypeCommandOutput) => void
  ): void;

  /**
   * @see {@link GetConnectionCommand}
   */
  getConnection(
    args: GetConnectionCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<GetConnectionCommandOutput>;
  getConnection(
    args: GetConnectionCommandInput,
    cb: (err: any, data?: GetConnectionCommandOutput) => void
  ): void;
  getConnection(
    args: GetConnectionCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: GetConnectionCommandOutput) => void
  ): void;

  /**
   * @see {@link GetDataExportConfigurationCommand}
   */
  getDataExportConfiguration(
    args: GetDataExportConfigurationCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<GetDataExportConfigurationCommandOutput>;
  getDataExportConfiguration(
    args: GetDataExportConfigurationCommandInput,
    cb: (err: any, data?: GetDataExportConfigurationCommandOutput) => void
  ): void;
  getDataExportConfiguration(
    args: GetDataExportConfigurationCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: GetDataExportConfigurationCommandOutput) => void
  ): void;

  /**
   * @see {@link GetDataProductCommand}
   */
  getDataProduct(
    args: GetDataProductCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<GetDataProductCommandOutput>;
  getDataProduct(
    args: GetDataProductCommandInput,
    cb: (err: any, data?: GetDataProductCommandOutput) => void
  ): void;
  getDataProduct(
    args: GetDataProductCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: GetDataProductCommandOutput) => void
  ): void;

  /**
   * @see {@link GetDataSourceCommand}
   */
  getDataSource(
    args: GetDataSourceCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<GetDataSourceCommandOutput>;
  getDataSource(
    args: GetDataSourceCommandInput,
    cb: (err: any, data?: GetDataSourceCommandOutput) => void
  ): void;
  getDataSource(
    args: GetDataSourceCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: GetDataSourceCommandOutput) => void
  ): void;

  /**
   * @see {@link GetDataSourceRunCommand}
   */
  getDataSourceRun(
    args: GetDataSourceRunCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<GetDataSourceRunCommandOutput>;
  getDataSourceRun(
    args: GetDataSourceRunCommandInput,
    cb: (err: any, data?: GetDataSourceRunCommandOutput) => void
  ): void;
  getDataSourceRun(
    args: GetDataSourceRunCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: GetDataSourceRunCommandOutput) => void
  ): void;

  /**
   * @see {@link GetDesignationCommand}
   */
  getDesignation(
    args: GetDesignationCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<GetDesignationCommandOutput>;
  getDesignation(
    args: GetDesignationCommandInput,
    cb: (err: any, data?: GetDesignationCommandOutput) => void
  ): void;
  getDesignation(
    args: GetDesignationCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: GetDesignationCommandOutput) => void
  ): void;

  /**
   * @see {@link GetDomainCommand}
   */
  getDomain(
    args: GetDomainCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<GetDomainCommandOutput>;
  getDomain(
    args: GetDomainCommandInput,
    cb: (err: any, data?: GetDomainCommandOutput) => void
  ): void;
  getDomain(
    args: GetDomainCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: GetDomainCommandOutput) => void
  ): void;

  /**
   * @see {@link GetDomainUnitCommand}
   */
  getDomainUnit(
    args: GetDomainUnitCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<GetDomainUnitCommandOutput>;
  getDomainUnit(
    args: GetDomainUnitCommandInput,
    cb: (err: any, data?: GetDomainUnitCommandOutput) => void
  ): void;
  getDomainUnit(
    args: GetDomainUnitCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: GetDomainUnitCommandOutput) => void
  ): void;

  /**
   * @see {@link GetEnvironmentCommand}
   */
  getEnvironment(
    args: GetEnvironmentCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<GetEnvironmentCommandOutput>;
  getEnvironment(
    args: GetEnvironmentCommandInput,
    cb: (err: any, data?: GetEnvironmentCommandOutput) => void
  ): void;
  getEnvironment(
    args: GetEnvironmentCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: GetEnvironmentCommandOutput) => void
  ): void;

  /**
   * @see {@link GetEnvironmentActionCommand}
   */
  getEnvironmentAction(
    args: GetEnvironmentActionCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<GetEnvironmentActionCommandOutput>;
  getEnvironmentAction(
    args: GetEnvironmentActionCommandInput,
    cb: (err: any, data?: GetEnvironmentActionCommandOutput) => void
  ): void;
  getEnvironmentAction(
    args: GetEnvironmentActionCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: GetEnvironmentActionCommandOutput) => void
  ): void;

  /**
   * @see {@link GetEnvironmentBlueprintCommand}
   */
  getEnvironmentBlueprint(
    args: GetEnvironmentBlueprintCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<GetEnvironmentBlueprintCommandOutput>;
  getEnvironmentBlueprint(
    args: GetEnvironmentBlueprintCommandInput,
    cb: (err: any, data?: GetEnvironmentBlueprintCommandOutput) => void
  ): void;
  getEnvironmentBlueprint(
    args: GetEnvironmentBlueprintCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: GetEnvironmentBlueprintCommandOutput) => void
  ): void;

  /**
   * @see {@link GetEnvironmentBlueprintConfigurationCommand}
   */
  getEnvironmentBlueprintConfiguration(
    args: GetEnvironmentBlueprintConfigurationCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<GetEnvironmentBlueprintConfigurationCommandOutput>;
  getEnvironmentBlueprintConfiguration(
    args: GetEnvironmentBlueprintConfigurationCommandInput,
    cb: (err: any, data?: GetEnvironmentBlueprintConfigurationCommandOutput) => void
  ): void;
  getEnvironmentBlueprintConfiguration(
    args: GetEnvironmentBlueprintConfigurationCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: GetEnvironmentBlueprintConfigurationCommandOutput) => void
  ): void;

  /**
   * @see {@link GetEnvironmentCredentialsCommand}
   */
  getEnvironmentCredentials(
    args: GetEnvironmentCredentialsCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<GetEnvironmentCredentialsCommandOutput>;
  getEnvironmentCredentials(
    args: GetEnvironmentCredentialsCommandInput,
    cb: (err: any, data?: GetEnvironmentCredentialsCommandOutput) => void
  ): void;
  getEnvironmentCredentials(
    args: GetEnvironmentCredentialsCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: GetEnvironmentCredentialsCommandOutput) => void
  ): void;

  /**
   * @see {@link GetEnvironmentProfileCommand}
   */
  getEnvironmentProfile(
    args: GetEnvironmentProfileCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<GetEnvironmentProfileCommandOutput>;
  getEnvironmentProfile(
    args: GetEnvironmentProfileCommandInput,
    cb: (err: any, data?: GetEnvironmentProfileCommandOutput) => void
  ): void;
  getEnvironmentProfile(
    args: GetEnvironmentProfileCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: GetEnvironmentProfileCommandOutput) => void
  ): void;

  /**
   * @see {@link GetFormTypeCommand}
   */
  getFormType(
    args: GetFormTypeCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<GetFormTypeCommandOutput>;
  getFormType(
    args: GetFormTypeCommandInput,
    cb: (err: any, data?: GetFormTypeCommandOutput) => void
  ): void;
  getFormType(
    args: GetFormTypeCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: GetFormTypeCommandOutput) => void
  ): void;

  /**
   * @see {@link GetGlossaryCommand}
   */
  getGlossary(
    args: GetGlossaryCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<GetGlossaryCommandOutput>;
  getGlossary(
    args: GetGlossaryCommandInput,
    cb: (err: any, data?: GetGlossaryCommandOutput) => void
  ): void;
  getGlossary(
    args: GetGlossaryCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: GetGlossaryCommandOutput) => void
  ): void;

  /**
   * @see {@link GetGlossaryTermCommand}
   */
  getGlossaryTerm(
    args: GetGlossaryTermCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<GetGlossaryTermCommandOutput>;
  getGlossaryTerm(
    args: GetGlossaryTermCommandInput,
    cb: (err: any, data?: GetGlossaryTermCommandOutput) => void
  ): void;
  getGlossaryTerm(
    args: GetGlossaryTermCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: GetGlossaryTermCommandOutput) => void
  ): void;

  /**
   * @see {@link GetGroupProfileCommand}
   */
  getGroupProfile(
    args: GetGroupProfileCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<GetGroupProfileCommandOutput>;
  getGroupProfile(
    args: GetGroupProfileCommandInput,
    cb: (err: any, data?: GetGroupProfileCommandOutput) => void
  ): void;
  getGroupProfile(
    args: GetGroupProfileCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: GetGroupProfileCommandOutput) => void
  ): void;

  /**
   * @see {@link GetIamPortalLoginUrlCommand}
   */
  getIamPortalLoginUrl(
    args: GetIamPortalLoginUrlCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<GetIamPortalLoginUrlCommandOutput>;
  getIamPortalLoginUrl(
    args: GetIamPortalLoginUrlCommandInput,
    cb: (err: any, data?: GetIamPortalLoginUrlCommandOutput) => void
  ): void;
  getIamPortalLoginUrl(
    args: GetIamPortalLoginUrlCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: GetIamPortalLoginUrlCommandOutput) => void
  ): void;

  /**
   * @see {@link GetJobRunCommand}
   */
  getJobRun(
    args: GetJobRunCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<GetJobRunCommandOutput>;
  getJobRun(
    args: GetJobRunCommandInput,
    cb: (err: any, data?: GetJobRunCommandOutput) => void
  ): void;
  getJobRun(
    args: GetJobRunCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: GetJobRunCommandOutput) => void
  ): void;

  /**
   * @see {@link GetLineageEventCommand}
   */
  getLineageEvent(
    args: GetLineageEventCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<GetLineageEventCommandOutput>;
  getLineageEvent(
    args: GetLineageEventCommandInput,
    cb: (err: any, data?: GetLineageEventCommandOutput) => void
  ): void;
  getLineageEvent(
    args: GetLineageEventCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: GetLineageEventCommandOutput) => void
  ): void;

  /**
   * @see {@link GetLineageNodeCommand}
   */
  getLineageNode(
    args: GetLineageNodeCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<GetLineageNodeCommandOutput>;
  getLineageNode(
    args: GetLineageNodeCommandInput,
    cb: (err: any, data?: GetLineageNodeCommandOutput) => void
  ): void;
  getLineageNode(
    args: GetLineageNodeCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: GetLineageNodeCommandOutput) => void
  ): void;

  /**
   * @see {@link GetListingCommand}
   */
  getListing(
    args: GetListingCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<GetListingCommandOutput>;
  getListing(
    args: GetListingCommandInput,
    cb: (err: any, data?: GetListingCommandOutput) => void
  ): void;
  getListing(
    args: GetListingCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: GetListingCommandOutput) => void
  ): void;

  /**
   * @see {@link GetMetadataGenerationRunCommand}
   */
  getMetadataGenerationRun(
    args: GetMetadataGenerationRunCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<GetMetadataGenerationRunCommandOutput>;
  getMetadataGenerationRun(
    args: GetMetadataGenerationRunCommandInput,
    cb: (err: any, data?: GetMetadataGenerationRunCommandOutput) => void
  ): void;
  getMetadataGenerationRun(
    args: GetMetadataGenerationRunCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: GetMetadataGenerationRunCommandOutput) => void
  ): void;

  /**
   * @see {@link GetNotebookCommand}
   */
  getNotebook(
    args: GetNotebookCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<GetNotebookCommandOutput>;
  getNotebook(
    args: GetNotebookCommandInput,
    cb: (err: any, data?: GetNotebookCommandOutput) => void
  ): void;
  getNotebook(
    args: GetNotebookCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: GetNotebookCommandOutput) => void
  ): void;

  /**
   * @see {@link GetNotebookExportCommand}
   */
  getNotebookExport(
    args: GetNotebookExportCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<GetNotebookExportCommandOutput>;
  getNotebookExport(
    args: GetNotebookExportCommandInput,
    cb: (err: any, data?: GetNotebookExportCommandOutput) => void
  ): void;
  getNotebookExport(
    args: GetNotebookExportCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: GetNotebookExportCommandOutput) => void
  ): void;

  /**
   * @see {@link GetNotebookRunCommand}
   */
  getNotebookRun(
    args: GetNotebookRunCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<GetNotebookRunCommandOutput>;
  getNotebookRun(
    args: GetNotebookRunCommandInput,
    cb: (err: any, data?: GetNotebookRunCommandOutput) => void
  ): void;
  getNotebookRun(
    args: GetNotebookRunCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: GetNotebookRunCommandOutput) => void
  ): void;

  /**
   * @see {@link GetProjectCommand}
   */
  getProject(
    args: GetProjectCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<GetProjectCommandOutput>;
  getProject(
    args: GetProjectCommandInput,
    cb: (err: any, data?: GetProjectCommandOutput) => void
  ): void;
  getProject(
    args: GetProjectCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: GetProjectCommandOutput) => void
  ): void;

  /**
   * @see {@link GetProjectProfileCommand}
   */
  getProjectProfile(
    args: GetProjectProfileCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<GetProjectProfileCommandOutput>;
  getProjectProfile(
    args: GetProjectProfileCommandInput,
    cb: (err: any, data?: GetProjectProfileCommandOutput) => void
  ): void;
  getProjectProfile(
    args: GetProjectProfileCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: GetProjectProfileCommandOutput) => void
  ): void;

  /**
   * @see {@link GetRuleCommand}
   */
  getRule(
    args: GetRuleCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<GetRuleCommandOutput>;
  getRule(
    args: GetRuleCommandInput,
    cb: (err: any, data?: GetRuleCommandOutput) => void
  ): void;
  getRule(
    args: GetRuleCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: GetRuleCommandOutput) => void
  ): void;

  /**
   * @see {@link GetSubscriptionCommand}
   */
  getSubscription(
    args: GetSubscriptionCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<GetSubscriptionCommandOutput>;
  getSubscription(
    args: GetSubscriptionCommandInput,
    cb: (err: any, data?: GetSubscriptionCommandOutput) => void
  ): void;
  getSubscription(
    args: GetSubscriptionCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: GetSubscriptionCommandOutput) => void
  ): void;

  /**
   * @see {@link GetSubscriptionGrantCommand}
   */
  getSubscriptionGrant(
    args: GetSubscriptionGrantCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<GetSubscriptionGrantCommandOutput>;
  getSubscriptionGrant(
    args: GetSubscriptionGrantCommandInput,
    cb: (err: any, data?: GetSubscriptionGrantCommandOutput) => void
  ): void;
  getSubscriptionGrant(
    args: GetSubscriptionGrantCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: GetSubscriptionGrantCommandOutput) => void
  ): void;

  /**
   * @see {@link GetSubscriptionRequestDetailsCommand}
   */
  getSubscriptionRequestDetails(
    args: GetSubscriptionRequestDetailsCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<GetSubscriptionRequestDetailsCommandOutput>;
  getSubscriptionRequestDetails(
    args: GetSubscriptionRequestDetailsCommandInput,
    cb: (err: any, data?: GetSubscriptionRequestDetailsCommandOutput) => void
  ): void;
  getSubscriptionRequestDetails(
    args: GetSubscriptionRequestDetailsCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: GetSubscriptionRequestDetailsCommandOutput) => void
  ): void;

  /**
   * @see {@link GetSubscriptionTargetCommand}
   */
  getSubscriptionTarget(
    args: GetSubscriptionTargetCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<GetSubscriptionTargetCommandOutput>;
  getSubscriptionTarget(
    args: GetSubscriptionTargetCommandInput,
    cb: (err: any, data?: GetSubscriptionTargetCommandOutput) => void
  ): void;
  getSubscriptionTarget(
    args: GetSubscriptionTargetCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: GetSubscriptionTargetCommandOutput) => void
  ): void;

  /**
   * @see {@link GetTimeSeriesDataPointCommand}
   */
  getTimeSeriesDataPoint(
    args: GetTimeSeriesDataPointCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<GetTimeSeriesDataPointCommandOutput>;
  getTimeSeriesDataPoint(
    args: GetTimeSeriesDataPointCommandInput,
    cb: (err: any, data?: GetTimeSeriesDataPointCommandOutput) => void
  ): void;
  getTimeSeriesDataPoint(
    args: GetTimeSeriesDataPointCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: GetTimeSeriesDataPointCommandOutput) => void
  ): void;

  /**
   * @see {@link GetUserProfileCommand}
   */
  getUserProfile(
    args: GetUserProfileCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<GetUserProfileCommandOutput>;
  getUserProfile(
    args: GetUserProfileCommandInput,
    cb: (err: any, data?: GetUserProfileCommandOutput) => void
  ): void;
  getUserProfile(
    args: GetUserProfileCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: GetUserProfileCommandOutput) => void
  ): void;

  /**
   * @see {@link ListAccountPoolsCommand}
   */
  listAccountPools(
    args: ListAccountPoolsCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<ListAccountPoolsCommandOutput>;
  listAccountPools(
    args: ListAccountPoolsCommandInput,
    cb: (err: any, data?: ListAccountPoolsCommandOutput) => void
  ): void;
  listAccountPools(
    args: ListAccountPoolsCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: ListAccountPoolsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListAccountsInAccountPoolCommand}
   */
  listAccountsInAccountPool(
    args: ListAccountsInAccountPoolCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<ListAccountsInAccountPoolCommandOutput>;
  listAccountsInAccountPool(
    args: ListAccountsInAccountPoolCommandInput,
    cb: (err: any, data?: ListAccountsInAccountPoolCommandOutput) => void
  ): void;
  listAccountsInAccountPool(
    args: ListAccountsInAccountPoolCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: ListAccountsInAccountPoolCommandOutput) => void
  ): void;

  /**
   * @see {@link ListAssetFiltersCommand}
   */
  listAssetFilters(
    args: ListAssetFiltersCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<ListAssetFiltersCommandOutput>;
  listAssetFilters(
    args: ListAssetFiltersCommandInput,
    cb: (err: any, data?: ListAssetFiltersCommandOutput) => void
  ): void;
  listAssetFilters(
    args: ListAssetFiltersCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: ListAssetFiltersCommandOutput) => void
  ): void;

  /**
   * @see {@link ListAssetRevisionsCommand}
   */
  listAssetRevisions(
    args: ListAssetRevisionsCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<ListAssetRevisionsCommandOutput>;
  listAssetRevisions(
    args: ListAssetRevisionsCommandInput,
    cb: (err: any, data?: ListAssetRevisionsCommandOutput) => void
  ): void;
  listAssetRevisions(
    args: ListAssetRevisionsCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: ListAssetRevisionsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListConnectionsCommand}
   */
  listConnections(
    args: ListConnectionsCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<ListConnectionsCommandOutput>;
  listConnections(
    args: ListConnectionsCommandInput,
    cb: (err: any, data?: ListConnectionsCommandOutput) => void
  ): void;
  listConnections(
    args: ListConnectionsCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: ListConnectionsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListDataProductRevisionsCommand}
   */
  listDataProductRevisions(
    args: ListDataProductRevisionsCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<ListDataProductRevisionsCommandOutput>;
  listDataProductRevisions(
    args: ListDataProductRevisionsCommandInput,
    cb: (err: any, data?: ListDataProductRevisionsCommandOutput) => void
  ): void;
  listDataProductRevisions(
    args: ListDataProductRevisionsCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: ListDataProductRevisionsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListDataSourceRunActivitiesCommand}
   */
  listDataSourceRunActivities(
    args: ListDataSourceRunActivitiesCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<ListDataSourceRunActivitiesCommandOutput>;
  listDataSourceRunActivities(
    args: ListDataSourceRunActivitiesCommandInput,
    cb: (err: any, data?: ListDataSourceRunActivitiesCommandOutput) => void
  ): void;
  listDataSourceRunActivities(
    args: ListDataSourceRunActivitiesCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: ListDataSourceRunActivitiesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListDataSourceRunsCommand}
   */
  listDataSourceRuns(
    args: ListDataSourceRunsCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<ListDataSourceRunsCommandOutput>;
  listDataSourceRuns(
    args: ListDataSourceRunsCommandInput,
    cb: (err: any, data?: ListDataSourceRunsCommandOutput) => void
  ): void;
  listDataSourceRuns(
    args: ListDataSourceRunsCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: ListDataSourceRunsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListDataSourcesCommand}
   */
  listDataSources(
    args: ListDataSourcesCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<ListDataSourcesCommandOutput>;
  listDataSources(
    args: ListDataSourcesCommandInput,
    cb: (err: any, data?: ListDataSourcesCommandOutput) => void
  ): void;
  listDataSources(
    args: ListDataSourcesCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: ListDataSourcesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListDesignationsCommand}
   */
  listDesignations(
    args: ListDesignationsCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<ListDesignationsCommandOutput>;
  listDesignations(
    args: ListDesignationsCommandInput,
    cb: (err: any, data?: ListDesignationsCommandOutput) => void
  ): void;
  listDesignations(
    args: ListDesignationsCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: ListDesignationsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListDomainsCommand}
   */
  listDomains(): Promise<ListDomainsCommandOutput>;
  listDomains(
    args: ListDomainsCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<ListDomainsCommandOutput>;
  listDomains(
    args: ListDomainsCommandInput,
    cb: (err: any, data?: ListDomainsCommandOutput) => void
  ): void;
  listDomains(
    args: ListDomainsCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: ListDomainsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListDomainUnitsForParentCommand}
   */
  listDomainUnitsForParent(
    args: ListDomainUnitsForParentCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<ListDomainUnitsForParentCommandOutput>;
  listDomainUnitsForParent(
    args: ListDomainUnitsForParentCommandInput,
    cb: (err: any, data?: ListDomainUnitsForParentCommandOutput) => void
  ): void;
  listDomainUnitsForParent(
    args: ListDomainUnitsForParentCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: ListDomainUnitsForParentCommandOutput) => void
  ): void;

  /**
   * @see {@link ListEntityOwnersCommand}
   */
  listEntityOwners(
    args: ListEntityOwnersCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<ListEntityOwnersCommandOutput>;
  listEntityOwners(
    args: ListEntityOwnersCommandInput,
    cb: (err: any, data?: ListEntityOwnersCommandOutput) => void
  ): void;
  listEntityOwners(
    args: ListEntityOwnersCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: ListEntityOwnersCommandOutput) => void
  ): void;

  /**
   * @see {@link ListEnvironmentActionsCommand}
   */
  listEnvironmentActions(
    args: ListEnvironmentActionsCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<ListEnvironmentActionsCommandOutput>;
  listEnvironmentActions(
    args: ListEnvironmentActionsCommandInput,
    cb: (err: any, data?: ListEnvironmentActionsCommandOutput) => void
  ): void;
  listEnvironmentActions(
    args: ListEnvironmentActionsCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: ListEnvironmentActionsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListEnvironmentBlueprintConfigurationsCommand}
   */
  listEnvironmentBlueprintConfigurations(
    args: ListEnvironmentBlueprintConfigurationsCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<ListEnvironmentBlueprintConfigurationsCommandOutput>;
  listEnvironmentBlueprintConfigurations(
    args: ListEnvironmentBlueprintConfigurationsCommandInput,
    cb: (err: any, data?: ListEnvironmentBlueprintConfigurationsCommandOutput) => void
  ): void;
  listEnvironmentBlueprintConfigurations(
    args: ListEnvironmentBlueprintConfigurationsCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: ListEnvironmentBlueprintConfigurationsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListEnvironmentBlueprintsCommand}
   */
  listEnvironmentBlueprints(
    args: ListEnvironmentBlueprintsCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<ListEnvironmentBlueprintsCommandOutput>;
  listEnvironmentBlueprints(
    args: ListEnvironmentBlueprintsCommandInput,
    cb: (err: any, data?: ListEnvironmentBlueprintsCommandOutput) => void
  ): void;
  listEnvironmentBlueprints(
    args: ListEnvironmentBlueprintsCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: ListEnvironmentBlueprintsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListEnvironmentProfilesCommand}
   */
  listEnvironmentProfiles(
    args: ListEnvironmentProfilesCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<ListEnvironmentProfilesCommandOutput>;
  listEnvironmentProfiles(
    args: ListEnvironmentProfilesCommandInput,
    cb: (err: any, data?: ListEnvironmentProfilesCommandOutput) => void
  ): void;
  listEnvironmentProfiles(
    args: ListEnvironmentProfilesCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: ListEnvironmentProfilesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListEnvironmentsCommand}
   */
  listEnvironments(
    args: ListEnvironmentsCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<ListEnvironmentsCommandOutput>;
  listEnvironments(
    args: ListEnvironmentsCommandInput,
    cb: (err: any, data?: ListEnvironmentsCommandOutput) => void
  ): void;
  listEnvironments(
    args: ListEnvironmentsCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: ListEnvironmentsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListJobRunsCommand}
   */
  listJobRuns(
    args: ListJobRunsCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<ListJobRunsCommandOutput>;
  listJobRuns(
    args: ListJobRunsCommandInput,
    cb: (err: any, data?: ListJobRunsCommandOutput) => void
  ): void;
  listJobRuns(
    args: ListJobRunsCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: ListJobRunsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListLineageEventsCommand}
   */
  listLineageEvents(
    args: ListLineageEventsCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<ListLineageEventsCommandOutput>;
  listLineageEvents(
    args: ListLineageEventsCommandInput,
    cb: (err: any, data?: ListLineageEventsCommandOutput) => void
  ): void;
  listLineageEvents(
    args: ListLineageEventsCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: ListLineageEventsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListLineageNodeHistoryCommand}
   */
  listLineageNodeHistory(
    args: ListLineageNodeHistoryCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<ListLineageNodeHistoryCommandOutput>;
  listLineageNodeHistory(
    args: ListLineageNodeHistoryCommandInput,
    cb: (err: any, data?: ListLineageNodeHistoryCommandOutput) => void
  ): void;
  listLineageNodeHistory(
    args: ListLineageNodeHistoryCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: ListLineageNodeHistoryCommandOutput) => void
  ): void;

  /**
   * @see {@link ListMetadataGenerationRunsCommand}
   */
  listMetadataGenerationRuns(
    args: ListMetadataGenerationRunsCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<ListMetadataGenerationRunsCommandOutput>;
  listMetadataGenerationRuns(
    args: ListMetadataGenerationRunsCommandInput,
    cb: (err: any, data?: ListMetadataGenerationRunsCommandOutput) => void
  ): void;
  listMetadataGenerationRuns(
    args: ListMetadataGenerationRunsCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: ListMetadataGenerationRunsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListNotebookRunsCommand}
   */
  listNotebookRuns(
    args: ListNotebookRunsCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<ListNotebookRunsCommandOutput>;
  listNotebookRuns(
    args: ListNotebookRunsCommandInput,
    cb: (err: any, data?: ListNotebookRunsCommandOutput) => void
  ): void;
  listNotebookRuns(
    args: ListNotebookRunsCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: ListNotebookRunsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListNotebooksCommand}
   */
  listNotebooks(
    args: ListNotebooksCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<ListNotebooksCommandOutput>;
  listNotebooks(
    args: ListNotebooksCommandInput,
    cb: (err: any, data?: ListNotebooksCommandOutput) => void
  ): void;
  listNotebooks(
    args: ListNotebooksCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: ListNotebooksCommandOutput) => void
  ): void;

  /**
   * @see {@link ListNotificationsCommand}
   */
  listNotifications(
    args: ListNotificationsCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<ListNotificationsCommandOutput>;
  listNotifications(
    args: ListNotificationsCommandInput,
    cb: (err: any, data?: ListNotificationsCommandOutput) => void
  ): void;
  listNotifications(
    args: ListNotificationsCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: ListNotificationsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListPolicyGrantsCommand}
   */
  listPolicyGrants(
    args: ListPolicyGrantsCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<ListPolicyGrantsCommandOutput>;
  listPolicyGrants(
    args: ListPolicyGrantsCommandInput,
    cb: (err: any, data?: ListPolicyGrantsCommandOutput) => void
  ): void;
  listPolicyGrants(
    args: ListPolicyGrantsCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: ListPolicyGrantsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListProjectMembershipsCommand}
   */
  listProjectMemberships(
    args: ListProjectMembershipsCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<ListProjectMembershipsCommandOutput>;
  listProjectMemberships(
    args: ListProjectMembershipsCommandInput,
    cb: (err: any, data?: ListProjectMembershipsCommandOutput) => void
  ): void;
  listProjectMemberships(
    args: ListProjectMembershipsCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: ListProjectMembershipsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListProjectProfilesCommand}
   */
  listProjectProfiles(
    args: ListProjectProfilesCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<ListProjectProfilesCommandOutput>;
  listProjectProfiles(
    args: ListProjectProfilesCommandInput,
    cb: (err: any, data?: ListProjectProfilesCommandOutput) => void
  ): void;
  listProjectProfiles(
    args: ListProjectProfilesCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: ListProjectProfilesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListProjectsCommand}
   */
  listProjects(
    args: ListProjectsCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<ListProjectsCommandOutput>;
  listProjects(
    args: ListProjectsCommandInput,
    cb: (err: any, data?: ListProjectsCommandOutput) => void
  ): void;
  listProjects(
    args: ListProjectsCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: ListProjectsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListRulesCommand}
   */
  listRules(
    args: ListRulesCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<ListRulesCommandOutput>;
  listRules(
    args: ListRulesCommandInput,
    cb: (err: any, data?: ListRulesCommandOutput) => void
  ): void;
  listRules(
    args: ListRulesCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: ListRulesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListSubscriptionGrantsCommand}
   */
  listSubscriptionGrants(
    args: ListSubscriptionGrantsCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<ListSubscriptionGrantsCommandOutput>;
  listSubscriptionGrants(
    args: ListSubscriptionGrantsCommandInput,
    cb: (err: any, data?: ListSubscriptionGrantsCommandOutput) => void
  ): void;
  listSubscriptionGrants(
    args: ListSubscriptionGrantsCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: ListSubscriptionGrantsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListSubscriptionRequestsCommand}
   */
  listSubscriptionRequests(
    args: ListSubscriptionRequestsCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<ListSubscriptionRequestsCommandOutput>;
  listSubscriptionRequests(
    args: ListSubscriptionRequestsCommandInput,
    cb: (err: any, data?: ListSubscriptionRequestsCommandOutput) => void
  ): void;
  listSubscriptionRequests(
    args: ListSubscriptionRequestsCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: ListSubscriptionRequestsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListSubscriptionsCommand}
   */
  listSubscriptions(
    args: ListSubscriptionsCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<ListSubscriptionsCommandOutput>;
  listSubscriptions(
    args: ListSubscriptionsCommandInput,
    cb: (err: any, data?: ListSubscriptionsCommandOutput) => void
  ): void;
  listSubscriptions(
    args: ListSubscriptionsCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: ListSubscriptionsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListSubscriptionTargetsCommand}
   */
  listSubscriptionTargets(
    args: ListSubscriptionTargetsCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<ListSubscriptionTargetsCommandOutput>;
  listSubscriptionTargets(
    args: ListSubscriptionTargetsCommandInput,
    cb: (err: any, data?: ListSubscriptionTargetsCommandOutput) => void
  ): void;
  listSubscriptionTargets(
    args: ListSubscriptionTargetsCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: ListSubscriptionTargetsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListTagsForResourceCommand}
   */
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<ListTagsForResourceCommandOutput>;
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    cb: (err: any, data?: ListTagsForResourceCommandOutput) => void
  ): void;
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: ListTagsForResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link ListTimeSeriesDataPointsCommand}
   */
  listTimeSeriesDataPoints(
    args: ListTimeSeriesDataPointsCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<ListTimeSeriesDataPointsCommandOutput>;
  listTimeSeriesDataPoints(
    args: ListTimeSeriesDataPointsCommandInput,
    cb: (err: any, data?: ListTimeSeriesDataPointsCommandOutput) => void
  ): void;
  listTimeSeriesDataPoints(
    args: ListTimeSeriesDataPointsCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: ListTimeSeriesDataPointsCommandOutput) => void
  ): void;

  /**
   * @see {@link PostLineageEventCommand}
   */
  postLineageEvent(
    args: PostLineageEventCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<PostLineageEventCommandOutput>;
  postLineageEvent(
    args: PostLineageEventCommandInput,
    cb: (err: any, data?: PostLineageEventCommandOutput) => void
  ): void;
  postLineageEvent(
    args: PostLineageEventCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: PostLineageEventCommandOutput) => void
  ): void;

  /**
   * @see {@link PostTimeSeriesDataPointsCommand}
   */
  postTimeSeriesDataPoints(
    args: PostTimeSeriesDataPointsCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<PostTimeSeriesDataPointsCommandOutput>;
  postTimeSeriesDataPoints(
    args: PostTimeSeriesDataPointsCommandInput,
    cb: (err: any, data?: PostTimeSeriesDataPointsCommandOutput) => void
  ): void;
  postTimeSeriesDataPoints(
    args: PostTimeSeriesDataPointsCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: PostTimeSeriesDataPointsCommandOutput) => void
  ): void;

  /**
   * @see {@link PutDataExportConfigurationCommand}
   */
  putDataExportConfiguration(
    args: PutDataExportConfigurationCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<PutDataExportConfigurationCommandOutput>;
  putDataExportConfiguration(
    args: PutDataExportConfigurationCommandInput,
    cb: (err: any, data?: PutDataExportConfigurationCommandOutput) => void
  ): void;
  putDataExportConfiguration(
    args: PutDataExportConfigurationCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: PutDataExportConfigurationCommandOutput) => void
  ): void;

  /**
   * @see {@link PutEnvironmentBlueprintConfigurationCommand}
   */
  putEnvironmentBlueprintConfiguration(
    args: PutEnvironmentBlueprintConfigurationCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<PutEnvironmentBlueprintConfigurationCommandOutput>;
  putEnvironmentBlueprintConfiguration(
    args: PutEnvironmentBlueprintConfigurationCommandInput,
    cb: (err: any, data?: PutEnvironmentBlueprintConfigurationCommandOutput) => void
  ): void;
  putEnvironmentBlueprintConfiguration(
    args: PutEnvironmentBlueprintConfigurationCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: PutEnvironmentBlueprintConfigurationCommandOutput) => void
  ): void;

  /**
   * @see {@link QueryGraphCommand}
   */
  queryGraph(
    args: QueryGraphCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<QueryGraphCommandOutput>;
  queryGraph(
    args: QueryGraphCommandInput,
    cb: (err: any, data?: QueryGraphCommandOutput) => void
  ): void;
  queryGraph(
    args: QueryGraphCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: QueryGraphCommandOutput) => void
  ): void;

  /**
   * @see {@link RejectPredictionsCommand}
   */
  rejectPredictions(
    args: RejectPredictionsCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<RejectPredictionsCommandOutput>;
  rejectPredictions(
    args: RejectPredictionsCommandInput,
    cb: (err: any, data?: RejectPredictionsCommandOutput) => void
  ): void;
  rejectPredictions(
    args: RejectPredictionsCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: RejectPredictionsCommandOutput) => void
  ): void;

  /**
   * @see {@link RejectSubscriptionRequestCommand}
   */
  rejectSubscriptionRequest(
    args: RejectSubscriptionRequestCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<RejectSubscriptionRequestCommandOutput>;
  rejectSubscriptionRequest(
    args: RejectSubscriptionRequestCommandInput,
    cb: (err: any, data?: RejectSubscriptionRequestCommandOutput) => void
  ): void;
  rejectSubscriptionRequest(
    args: RejectSubscriptionRequestCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: RejectSubscriptionRequestCommandOutput) => void
  ): void;

  /**
   * @see {@link RemoveEntityOwnerCommand}
   */
  removeEntityOwner(
    args: RemoveEntityOwnerCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<RemoveEntityOwnerCommandOutput>;
  removeEntityOwner(
    args: RemoveEntityOwnerCommandInput,
    cb: (err: any, data?: RemoveEntityOwnerCommandOutput) => void
  ): void;
  removeEntityOwner(
    args: RemoveEntityOwnerCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: RemoveEntityOwnerCommandOutput) => void
  ): void;

  /**
   * @see {@link RemovePolicyGrantCommand}
   */
  removePolicyGrant(
    args: RemovePolicyGrantCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<RemovePolicyGrantCommandOutput>;
  removePolicyGrant(
    args: RemovePolicyGrantCommandInput,
    cb: (err: any, data?: RemovePolicyGrantCommandOutput) => void
  ): void;
  removePolicyGrant(
    args: RemovePolicyGrantCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: RemovePolicyGrantCommandOutput) => void
  ): void;

  /**
   * @see {@link RevokeSubscriptionCommand}
   */
  revokeSubscription(
    args: RevokeSubscriptionCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<RevokeSubscriptionCommandOutput>;
  revokeSubscription(
    args: RevokeSubscriptionCommandInput,
    cb: (err: any, data?: RevokeSubscriptionCommandOutput) => void
  ): void;
  revokeSubscription(
    args: RevokeSubscriptionCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: RevokeSubscriptionCommandOutput) => void
  ): void;

  /**
   * @see {@link SearchCommand}
   */
  search(
    args: SearchCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<SearchCommandOutput>;
  search(
    args: SearchCommandInput,
    cb: (err: any, data?: SearchCommandOutput) => void
  ): void;
  search(
    args: SearchCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: SearchCommandOutput) => void
  ): void;

  /**
   * @see {@link SearchGroupProfilesCommand}
   */
  searchGroupProfiles(
    args: SearchGroupProfilesCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<SearchGroupProfilesCommandOutput>;
  searchGroupProfiles(
    args: SearchGroupProfilesCommandInput,
    cb: (err: any, data?: SearchGroupProfilesCommandOutput) => void
  ): void;
  searchGroupProfiles(
    args: SearchGroupProfilesCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: SearchGroupProfilesCommandOutput) => void
  ): void;

  /**
   * @see {@link SearchListingsCommand}
   */
  searchListings(
    args: SearchListingsCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<SearchListingsCommandOutput>;
  searchListings(
    args: SearchListingsCommandInput,
    cb: (err: any, data?: SearchListingsCommandOutput) => void
  ): void;
  searchListings(
    args: SearchListingsCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: SearchListingsCommandOutput) => void
  ): void;

  /**
   * @see {@link SearchTypesCommand}
   */
  searchTypes(
    args: SearchTypesCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<SearchTypesCommandOutput>;
  searchTypes(
    args: SearchTypesCommandInput,
    cb: (err: any, data?: SearchTypesCommandOutput) => void
  ): void;
  searchTypes(
    args: SearchTypesCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: SearchTypesCommandOutput) => void
  ): void;

  /**
   * @see {@link SearchUserProfilesCommand}
   */
  searchUserProfiles(
    args: SearchUserProfilesCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<SearchUserProfilesCommandOutput>;
  searchUserProfiles(
    args: SearchUserProfilesCommandInput,
    cb: (err: any, data?: SearchUserProfilesCommandOutput) => void
  ): void;
  searchUserProfiles(
    args: SearchUserProfilesCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: SearchUserProfilesCommandOutput) => void
  ): void;

  /**
   * @see {@link StartDataSourceRunCommand}
   */
  startDataSourceRun(
    args: StartDataSourceRunCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<StartDataSourceRunCommandOutput>;
  startDataSourceRun(
    args: StartDataSourceRunCommandInput,
    cb: (err: any, data?: StartDataSourceRunCommandOutput) => void
  ): void;
  startDataSourceRun(
    args: StartDataSourceRunCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: StartDataSourceRunCommandOutput) => void
  ): void;

  /**
   * @see {@link StartMetadataGenerationRunCommand}
   */
  startMetadataGenerationRun(
    args: StartMetadataGenerationRunCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<StartMetadataGenerationRunCommandOutput>;
  startMetadataGenerationRun(
    args: StartMetadataGenerationRunCommandInput,
    cb: (err: any, data?: StartMetadataGenerationRunCommandOutput) => void
  ): void;
  startMetadataGenerationRun(
    args: StartMetadataGenerationRunCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: StartMetadataGenerationRunCommandOutput) => void
  ): void;

  /**
   * @see {@link StartNotebookExportCommand}
   */
  startNotebookExport(
    args: StartNotebookExportCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<StartNotebookExportCommandOutput>;
  startNotebookExport(
    args: StartNotebookExportCommandInput,
    cb: (err: any, data?: StartNotebookExportCommandOutput) => void
  ): void;
  startNotebookExport(
    args: StartNotebookExportCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: StartNotebookExportCommandOutput) => void
  ): void;

  /**
   * @see {@link StartNotebookImportCommand}
   */
  startNotebookImport(
    args: StartNotebookImportCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<StartNotebookImportCommandOutput>;
  startNotebookImport(
    args: StartNotebookImportCommandInput,
    cb: (err: any, data?: StartNotebookImportCommandOutput) => void
  ): void;
  startNotebookImport(
    args: StartNotebookImportCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: StartNotebookImportCommandOutput) => void
  ): void;

  /**
   * @see {@link StartNotebookRunCommand}
   */
  startNotebookRun(
    args: StartNotebookRunCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<StartNotebookRunCommandOutput>;
  startNotebookRun(
    args: StartNotebookRunCommandInput,
    cb: (err: any, data?: StartNotebookRunCommandOutput) => void
  ): void;
  startNotebookRun(
    args: StartNotebookRunCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: StartNotebookRunCommandOutput) => void
  ): void;

  /**
   * @see {@link StartNotebookSyncCommand}
   */
  startNotebookSync(
    args: StartNotebookSyncCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<StartNotebookSyncCommandOutput>;
  startNotebookSync(
    args: StartNotebookSyncCommandInput,
    cb: (err: any, data?: StartNotebookSyncCommandOutput) => void
  ): void;
  startNotebookSync(
    args: StartNotebookSyncCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: StartNotebookSyncCommandOutput) => void
  ): void;

  /**
   * @see {@link StopNotebookRunCommand}
   */
  stopNotebookRun(
    args: StopNotebookRunCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<StopNotebookRunCommandOutput>;
  stopNotebookRun(
    args: StopNotebookRunCommandInput,
    cb: (err: any, data?: StopNotebookRunCommandOutput) => void
  ): void;
  stopNotebookRun(
    args: StopNotebookRunCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: StopNotebookRunCommandOutput) => void
  ): void;

  /**
   * @see {@link TagResourceCommand}
   */
  tagResource(
    args: TagResourceCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<TagResourceCommandOutput>;
  tagResource(
    args: TagResourceCommandInput,
    cb: (err: any, data?: TagResourceCommandOutput) => void
  ): void;
  tagResource(
    args: TagResourceCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: TagResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link UntagResourceCommand}
   */
  untagResource(
    args: UntagResourceCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<UntagResourceCommandOutput>;
  untagResource(
    args: UntagResourceCommandInput,
    cb: (err: any, data?: UntagResourceCommandOutput) => void
  ): void;
  untagResource(
    args: UntagResourceCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: UntagResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateAccountPoolCommand}
   */
  updateAccountPool(
    args: UpdateAccountPoolCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<UpdateAccountPoolCommandOutput>;
  updateAccountPool(
    args: UpdateAccountPoolCommandInput,
    cb: (err: any, data?: UpdateAccountPoolCommandOutput) => void
  ): void;
  updateAccountPool(
    args: UpdateAccountPoolCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: UpdateAccountPoolCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateAssetFilterCommand}
   */
  updateAssetFilter(
    args: UpdateAssetFilterCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<UpdateAssetFilterCommandOutput>;
  updateAssetFilter(
    args: UpdateAssetFilterCommandInput,
    cb: (err: any, data?: UpdateAssetFilterCommandOutput) => void
  ): void;
  updateAssetFilter(
    args: UpdateAssetFilterCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: UpdateAssetFilterCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateAssetOwnerCommand}
   */
  updateAssetOwner(
    args: UpdateAssetOwnerCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<UpdateAssetOwnerCommandOutput>;
  updateAssetOwner(
    args: UpdateAssetOwnerCommandInput,
    cb: (err: any, data?: UpdateAssetOwnerCommandOutput) => void
  ): void;
  updateAssetOwner(
    args: UpdateAssetOwnerCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: UpdateAssetOwnerCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateConnectionCommand}
   */
  updateConnection(
    args: UpdateConnectionCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<UpdateConnectionCommandOutput>;
  updateConnection(
    args: UpdateConnectionCommandInput,
    cb: (err: any, data?: UpdateConnectionCommandOutput) => void
  ): void;
  updateConnection(
    args: UpdateConnectionCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: UpdateConnectionCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateDataSourceCommand}
   */
  updateDataSource(
    args: UpdateDataSourceCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<UpdateDataSourceCommandOutput>;
  updateDataSource(
    args: UpdateDataSourceCommandInput,
    cb: (err: any, data?: UpdateDataSourceCommandOutput) => void
  ): void;
  updateDataSource(
    args: UpdateDataSourceCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: UpdateDataSourceCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateDesignationCommand}
   */
  updateDesignation(
    args: UpdateDesignationCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<UpdateDesignationCommandOutput>;
  updateDesignation(
    args: UpdateDesignationCommandInput,
    cb: (err: any, data?: UpdateDesignationCommandOutput) => void
  ): void;
  updateDesignation(
    args: UpdateDesignationCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: UpdateDesignationCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateDomainCommand}
   */
  updateDomain(
    args: UpdateDomainCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<UpdateDomainCommandOutput>;
  updateDomain(
    args: UpdateDomainCommandInput,
    cb: (err: any, data?: UpdateDomainCommandOutput) => void
  ): void;
  updateDomain(
    args: UpdateDomainCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: UpdateDomainCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateDomainUnitCommand}
   */
  updateDomainUnit(
    args: UpdateDomainUnitCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<UpdateDomainUnitCommandOutput>;
  updateDomainUnit(
    args: UpdateDomainUnitCommandInput,
    cb: (err: any, data?: UpdateDomainUnitCommandOutput) => void
  ): void;
  updateDomainUnit(
    args: UpdateDomainUnitCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: UpdateDomainUnitCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateEnvironmentCommand}
   */
  updateEnvironment(
    args: UpdateEnvironmentCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<UpdateEnvironmentCommandOutput>;
  updateEnvironment(
    args: UpdateEnvironmentCommandInput,
    cb: (err: any, data?: UpdateEnvironmentCommandOutput) => void
  ): void;
  updateEnvironment(
    args: UpdateEnvironmentCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: UpdateEnvironmentCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateEnvironmentActionCommand}
   */
  updateEnvironmentAction(
    args: UpdateEnvironmentActionCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<UpdateEnvironmentActionCommandOutput>;
  updateEnvironmentAction(
    args: UpdateEnvironmentActionCommandInput,
    cb: (err: any, data?: UpdateEnvironmentActionCommandOutput) => void
  ): void;
  updateEnvironmentAction(
    args: UpdateEnvironmentActionCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: UpdateEnvironmentActionCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateEnvironmentBlueprintCommand}
   */
  updateEnvironmentBlueprint(
    args: UpdateEnvironmentBlueprintCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<UpdateEnvironmentBlueprintCommandOutput>;
  updateEnvironmentBlueprint(
    args: UpdateEnvironmentBlueprintCommandInput,
    cb: (err: any, data?: UpdateEnvironmentBlueprintCommandOutput) => void
  ): void;
  updateEnvironmentBlueprint(
    args: UpdateEnvironmentBlueprintCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: UpdateEnvironmentBlueprintCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateEnvironmentProfileCommand}
   */
  updateEnvironmentProfile(
    args: UpdateEnvironmentProfileCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<UpdateEnvironmentProfileCommandOutput>;
  updateEnvironmentProfile(
    args: UpdateEnvironmentProfileCommandInput,
    cb: (err: any, data?: UpdateEnvironmentProfileCommandOutput) => void
  ): void;
  updateEnvironmentProfile(
    args: UpdateEnvironmentProfileCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: UpdateEnvironmentProfileCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateGlossaryCommand}
   */
  updateGlossary(
    args: UpdateGlossaryCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<UpdateGlossaryCommandOutput>;
  updateGlossary(
    args: UpdateGlossaryCommandInput,
    cb: (err: any, data?: UpdateGlossaryCommandOutput) => void
  ): void;
  updateGlossary(
    args: UpdateGlossaryCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: UpdateGlossaryCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateGlossaryTermCommand}
   */
  updateGlossaryTerm(
    args: UpdateGlossaryTermCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<UpdateGlossaryTermCommandOutput>;
  updateGlossaryTerm(
    args: UpdateGlossaryTermCommandInput,
    cb: (err: any, data?: UpdateGlossaryTermCommandOutput) => void
  ): void;
  updateGlossaryTerm(
    args: UpdateGlossaryTermCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: UpdateGlossaryTermCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateGroupProfileCommand}
   */
  updateGroupProfile(
    args: UpdateGroupProfileCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<UpdateGroupProfileCommandOutput>;
  updateGroupProfile(
    args: UpdateGroupProfileCommandInput,
    cb: (err: any, data?: UpdateGroupProfileCommandOutput) => void
  ): void;
  updateGroupProfile(
    args: UpdateGroupProfileCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: UpdateGroupProfileCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateNotebookCommand}
   */
  updateNotebook(
    args: UpdateNotebookCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<UpdateNotebookCommandOutput>;
  updateNotebook(
    args: UpdateNotebookCommandInput,
    cb: (err: any, data?: UpdateNotebookCommandOutput) => void
  ): void;
  updateNotebook(
    args: UpdateNotebookCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: UpdateNotebookCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateProjectCommand}
   */
  updateProject(
    args: UpdateProjectCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<UpdateProjectCommandOutput>;
  updateProject(
    args: UpdateProjectCommandInput,
    cb: (err: any, data?: UpdateProjectCommandOutput) => void
  ): void;
  updateProject(
    args: UpdateProjectCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: UpdateProjectCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateProjectProfileCommand}
   */
  updateProjectProfile(
    args: UpdateProjectProfileCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<UpdateProjectProfileCommandOutput>;
  updateProjectProfile(
    args: UpdateProjectProfileCommandInput,
    cb: (err: any, data?: UpdateProjectProfileCommandOutput) => void
  ): void;
  updateProjectProfile(
    args: UpdateProjectProfileCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: UpdateProjectProfileCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateRootDomainUnitOwnerCommand}
   */
  updateRootDomainUnitOwner(
    args: UpdateRootDomainUnitOwnerCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<UpdateRootDomainUnitOwnerCommandOutput>;
  updateRootDomainUnitOwner(
    args: UpdateRootDomainUnitOwnerCommandInput,
    cb: (err: any, data?: UpdateRootDomainUnitOwnerCommandOutput) => void
  ): void;
  updateRootDomainUnitOwner(
    args: UpdateRootDomainUnitOwnerCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: UpdateRootDomainUnitOwnerCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateRuleCommand}
   */
  updateRule(
    args: UpdateRuleCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<UpdateRuleCommandOutput>;
  updateRule(
    args: UpdateRuleCommandInput,
    cb: (err: any, data?: UpdateRuleCommandOutput) => void
  ): void;
  updateRule(
    args: UpdateRuleCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: UpdateRuleCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateSubscriptionGrantStatusCommand}
   */
  updateSubscriptionGrantStatus(
    args: UpdateSubscriptionGrantStatusCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<UpdateSubscriptionGrantStatusCommandOutput>;
  updateSubscriptionGrantStatus(
    args: UpdateSubscriptionGrantStatusCommandInput,
    cb: (err: any, data?: UpdateSubscriptionGrantStatusCommandOutput) => void
  ): void;
  updateSubscriptionGrantStatus(
    args: UpdateSubscriptionGrantStatusCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: UpdateSubscriptionGrantStatusCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateSubscriptionRequestCommand}
   */
  updateSubscriptionRequest(
    args: UpdateSubscriptionRequestCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<UpdateSubscriptionRequestCommandOutput>;
  updateSubscriptionRequest(
    args: UpdateSubscriptionRequestCommandInput,
    cb: (err: any, data?: UpdateSubscriptionRequestCommandOutput) => void
  ): void;
  updateSubscriptionRequest(
    args: UpdateSubscriptionRequestCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: UpdateSubscriptionRequestCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateSubscriptionTargetCommand}
   */
  updateSubscriptionTarget(
    args: UpdateSubscriptionTargetCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<UpdateSubscriptionTargetCommandOutput>;
  updateSubscriptionTarget(
    args: UpdateSubscriptionTargetCommandInput,
    cb: (err: any, data?: UpdateSubscriptionTargetCommandOutput) => void
  ): void;
  updateSubscriptionTarget(
    args: UpdateSubscriptionTargetCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: UpdateSubscriptionTargetCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateUserProfileCommand}
   */
  updateUserProfile(
    args: UpdateUserProfileCommandInput,
    options?: DataZoneRequestOptions
  ): Promise<UpdateUserProfileCommandOutput>;
  updateUserProfile(
    args: UpdateUserProfileCommandInput,
    cb: (err: any, data?: UpdateUserProfileCommandOutput) => void
  ): void;
  updateUserProfile(
    args: UpdateUserProfileCommandInput,
    options: DataZoneRequestOptions,
    cb: (err: any, data?: UpdateUserProfileCommandOutput) => void
  ): void;

  /**
   * @see {@link ListAccountPoolsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListAccountPoolsCommandOutput}.
   */
  paginateListAccountPools(
    args: ListAccountPoolsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListAccountPoolsCommandOutput, NonNullable<ListAccountPoolsCommandOutput["items"]>[number]>;

  /**
   * @see {@link ListAccountsInAccountPoolCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListAccountsInAccountPoolCommandOutput}.
   */
  paginateListAccountsInAccountPool(
    args: ListAccountsInAccountPoolCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListAccountsInAccountPoolCommandOutput, NonNullable<ListAccountsInAccountPoolCommandOutput["items"]>[number]>;

  /**
   * @see {@link ListAssetFiltersCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListAssetFiltersCommandOutput}.
   */
  paginateListAssetFilters(
    args: ListAssetFiltersCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListAssetFiltersCommandOutput, NonNullable<ListAssetFiltersCommandOutput["items"]>[number]>;

  /**
   * @see {@link ListAssetRevisionsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListAssetRevisionsCommandOutput}.
   */
  paginateListAssetRevisions(
    args: ListAssetRevisionsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListAssetRevisionsCommandOutput, NonNullable<ListAssetRevisionsCommandOutput["items"]>[number]>;

  /**
   * @see {@link ListConnectionsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListConnectionsCommandOutput}.
   */
  paginateListConnections(
    args: ListConnectionsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListConnectionsCommandOutput, NonNullable<ListConnectionsCommandOutput["items"]>[number]>;

  /**
   * @see {@link ListDataProductRevisionsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListDataProductRevisionsCommandOutput}.
   */
  paginateListDataProductRevisions(
    args: ListDataProductRevisionsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListDataProductRevisionsCommandOutput, NonNullable<ListDataProductRevisionsCommandOutput["items"]>[number]>;

  /**
   * @see {@link ListDataSourceRunActivitiesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListDataSourceRunActivitiesCommandOutput}.
   */
  paginateListDataSourceRunActivities(
    args: ListDataSourceRunActivitiesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListDataSourceRunActivitiesCommandOutput, NonNullable<ListDataSourceRunActivitiesCommandOutput["items"]>[number]>;

  /**
   * @see {@link ListDataSourceRunsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListDataSourceRunsCommandOutput}.
   */
  paginateListDataSourceRuns(
    args: ListDataSourceRunsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListDataSourceRunsCommandOutput, NonNullable<ListDataSourceRunsCommandOutput["items"]>[number]>;

  /**
   * @see {@link ListDataSourcesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListDataSourcesCommandOutput}.
   */
  paginateListDataSources(
    args: ListDataSourcesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListDataSourcesCommandOutput, NonNullable<ListDataSourcesCommandOutput["items"]>[number]>;

  /**
   * @see {@link ListDesignationsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListDesignationsCommandOutput}.
   */
  paginateListDesignations(
    args: ListDesignationsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListDesignationsCommandOutput, NonNullable<ListDesignationsCommandOutput["items"]>[number]>;

  /**
   * @see {@link ListDomainsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListDomainsCommandOutput}.
   */
  paginateListDomains(
    args?: ListDomainsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListDomainsCommandOutput, NonNullable<ListDomainsCommandOutput["items"]>[number]>;

  /**
   * @see {@link ListDomainUnitsForParentCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListDomainUnitsForParentCommandOutput}.
   */
  paginateListDomainUnitsForParent(
    args: ListDomainUnitsForParentCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListDomainUnitsForParentCommandOutput, NonNullable<ListDomainUnitsForParentCommandOutput["items"]>[number]>;

  /**
   * @see {@link ListEntityOwnersCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListEntityOwnersCommandOutput}.
   */
  paginateListEntityOwners(
    args: ListEntityOwnersCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListEntityOwnersCommandOutput, NonNullable<ListEntityOwnersCommandOutput["owners"]>[number]>;

  /**
   * @see {@link ListEnvironmentActionsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListEnvironmentActionsCommandOutput}.
   */
  paginateListEnvironmentActions(
    args: ListEnvironmentActionsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListEnvironmentActionsCommandOutput, NonNullable<ListEnvironmentActionsCommandOutput["items"]>[number]>;

  /**
   * @see {@link ListEnvironmentBlueprintConfigurationsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListEnvironmentBlueprintConfigurationsCommandOutput}.
   */
  paginateListEnvironmentBlueprintConfigurations(
    args: ListEnvironmentBlueprintConfigurationsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListEnvironmentBlueprintConfigurationsCommandOutput, NonNullable<ListEnvironmentBlueprintConfigurationsCommandOutput["items"]>[number]>;

  /**
   * @see {@link ListEnvironmentBlueprintsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListEnvironmentBlueprintsCommandOutput}.
   */
  paginateListEnvironmentBlueprints(
    args: ListEnvironmentBlueprintsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListEnvironmentBlueprintsCommandOutput, NonNullable<ListEnvironmentBlueprintsCommandOutput["items"]>[number]>;

  /**
   * @see {@link ListEnvironmentProfilesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListEnvironmentProfilesCommandOutput}.
   */
  paginateListEnvironmentProfiles(
    args: ListEnvironmentProfilesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListEnvironmentProfilesCommandOutput, NonNullable<ListEnvironmentProfilesCommandOutput["items"]>[number]>;

  /**
   * @see {@link ListEnvironmentsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListEnvironmentsCommandOutput}.
   */
  paginateListEnvironments(
    args: ListEnvironmentsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListEnvironmentsCommandOutput, NonNullable<ListEnvironmentsCommandOutput["items"]>[number]>;

  /**
   * @see {@link ListJobRunsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListJobRunsCommandOutput}.
   */
  paginateListJobRuns(
    args: ListJobRunsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListJobRunsCommandOutput, NonNullable<ListJobRunsCommandOutput["items"]>[number]>;

  /**
   * @see {@link ListLineageEventsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListLineageEventsCommandOutput}.
   */
  paginateListLineageEvents(
    args: ListLineageEventsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListLineageEventsCommandOutput, NonNullable<ListLineageEventsCommandOutput["items"]>[number]>;

  /**
   * @see {@link ListLineageNodeHistoryCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListLineageNodeHistoryCommandOutput}.
   */
  paginateListLineageNodeHistory(
    args: ListLineageNodeHistoryCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListLineageNodeHistoryCommandOutput, NonNullable<ListLineageNodeHistoryCommandOutput["nodes"]>[number]>;

  /**
   * @see {@link ListMetadataGenerationRunsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListMetadataGenerationRunsCommandOutput}.
   */
  paginateListMetadataGenerationRuns(
    args: ListMetadataGenerationRunsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListMetadataGenerationRunsCommandOutput, NonNullable<ListMetadataGenerationRunsCommandOutput["items"]>[number]>;

  /**
   * @see {@link ListNotebookRunsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListNotebookRunsCommandOutput}.
   */
  paginateListNotebookRuns(
    args: ListNotebookRunsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListNotebookRunsCommandOutput, NonNullable<ListNotebookRunsCommandOutput["items"]>[number]>;

  /**
   * @see {@link ListNotebooksCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListNotebooksCommandOutput}.
   */
  paginateListNotebooks(
    args: ListNotebooksCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListNotebooksCommandOutput, NonNullable<ListNotebooksCommandOutput["items"]>[number]>;

  /**
   * @see {@link ListNotificationsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListNotificationsCommandOutput}.
   */
  paginateListNotifications(
    args: ListNotificationsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListNotificationsCommandOutput, NonNullable<ListNotificationsCommandOutput["notifications"]>[number]>;

  /**
   * @see {@link ListPolicyGrantsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListPolicyGrantsCommandOutput}.
   */
  paginateListPolicyGrants(
    args: ListPolicyGrantsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListPolicyGrantsCommandOutput, NonNullable<ListPolicyGrantsCommandOutput["grantList"]>[number]>;

  /**
   * @see {@link ListProjectMembershipsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListProjectMembershipsCommandOutput}.
   */
  paginateListProjectMemberships(
    args: ListProjectMembershipsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListProjectMembershipsCommandOutput, NonNullable<ListProjectMembershipsCommandOutput["members"]>[number]>;

  /**
   * @see {@link ListProjectProfilesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListProjectProfilesCommandOutput}.
   */
  paginateListProjectProfiles(
    args: ListProjectProfilesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListProjectProfilesCommandOutput, NonNullable<ListProjectProfilesCommandOutput["items"]>[number]>;

  /**
   * @see {@link ListProjectsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListProjectsCommandOutput}.
   */
  paginateListProjects(
    args: ListProjectsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListProjectsCommandOutput, NonNullable<ListProjectsCommandOutput["items"]>[number]>;

  /**
   * @see {@link ListRulesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListRulesCommandOutput}.
   */
  paginateListRules(
    args: ListRulesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListRulesCommandOutput, NonNullable<ListRulesCommandOutput["items"]>[number]>;

  /**
   * @see {@link ListSubscriptionGrantsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListSubscriptionGrantsCommandOutput}.
   */
  paginateListSubscriptionGrants(
    args: ListSubscriptionGrantsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListSubscriptionGrantsCommandOutput, NonNullable<ListSubscriptionGrantsCommandOutput["items"]>[number]>;

  /**
   * @see {@link ListSubscriptionRequestsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListSubscriptionRequestsCommandOutput}.
   */
  paginateListSubscriptionRequests(
    args: ListSubscriptionRequestsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListSubscriptionRequestsCommandOutput, NonNullable<ListSubscriptionRequestsCommandOutput["items"]>[number]>;

  /**
   * @see {@link ListSubscriptionsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListSubscriptionsCommandOutput}.
   */
  paginateListSubscriptions(
    args: ListSubscriptionsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListSubscriptionsCommandOutput, NonNullable<ListSubscriptionsCommandOutput["items"]>[number]>;

  /**
   * @see {@link ListSubscriptionTargetsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListSubscriptionTargetsCommandOutput}.
   */
  paginateListSubscriptionTargets(
    args: ListSubscriptionTargetsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListSubscriptionTargetsCommandOutput, NonNullable<ListSubscriptionTargetsCommandOutput["items"]>[number]>;

  /**
   * @see {@link ListTimeSeriesDataPointsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListTimeSeriesDataPointsCommandOutput}.
   */
  paginateListTimeSeriesDataPoints(
    args: ListTimeSeriesDataPointsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListTimeSeriesDataPointsCommandOutput, NonNullable<ListTimeSeriesDataPointsCommandOutput["items"]>[number]>;

  /**
   * @see {@link QueryGraphCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link QueryGraphCommandOutput}.
   */
  paginateQueryGraph(
    args: QueryGraphCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<QueryGraphCommandOutput, NonNullable<QueryGraphCommandOutput["items"]>[number]>;

  /**
   * @see {@link SearchCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link SearchCommandOutput}.
   */
  paginateSearch(
    args: SearchCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<SearchCommandOutput, NonNullable<SearchCommandOutput["items"]>[number]>;

  /**
   * @see {@link SearchGroupProfilesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link SearchGroupProfilesCommandOutput}.
   */
  paginateSearchGroupProfiles(
    args: SearchGroupProfilesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<SearchGroupProfilesCommandOutput, NonNullable<SearchGroupProfilesCommandOutput["items"]>[number]>;

  /**
   * @see {@link SearchListingsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link SearchListingsCommandOutput}.
   */
  paginateSearchListings(
    args: SearchListingsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<SearchListingsCommandOutput, NonNullable<SearchListingsCommandOutput["items"]>[number]>;

  /**
   * @see {@link SearchTypesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link SearchTypesCommandOutput}.
   */
  paginateSearchTypes(
    args: SearchTypesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<SearchTypesCommandOutput, NonNullable<SearchTypesCommandOutput["items"]>[number]>;

  /**
   * @see {@link SearchUserProfilesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link SearchUserProfilesCommandOutput}.
   */
  paginateSearchUserProfiles(
    args: SearchUserProfilesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<SearchUserProfilesCommandOutput, NonNullable<SearchUserProfilesCommandOutput["items"]>[number]>;
}

/**
 * Amazon DataZone is a data management service that enables you to catalog, discover, govern, share, and analyze your data. With Amazon
 * DataZone, you can share and access your data across accounts and supported regions. Amazon DataZone simplifies your experience across
 * Amazon Web Services services, including, but not limited to, Amazon Redshift, Amazon Athena, Amazon Web Services Glue, and Amazon Web
 * Services Lake Formation.
 *
 * @public
 */
export class DataZone extends DataZoneClient implements DataZone {}
createAggregatedClient(commands, DataZone, { paginators });
