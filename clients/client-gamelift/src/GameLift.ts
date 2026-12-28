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
  type AcceptMatchCommandInput,
  type AcceptMatchCommandOutput,
  AcceptMatchCommand,
} from "./commands/AcceptMatchCommand";
import {
  type ClaimGameServerCommandInput,
  type ClaimGameServerCommandOutput,
  ClaimGameServerCommand,
} from "./commands/ClaimGameServerCommand";
import {
  type CreateAliasCommandInput,
  type CreateAliasCommandOutput,
  CreateAliasCommand,
} from "./commands/CreateAliasCommand";
import {
  type CreateBuildCommandInput,
  type CreateBuildCommandOutput,
  CreateBuildCommand,
} from "./commands/CreateBuildCommand";
import {
  type CreateContainerFleetCommandInput,
  type CreateContainerFleetCommandOutput,
  CreateContainerFleetCommand,
} from "./commands/CreateContainerFleetCommand";
import {
  type CreateContainerGroupDefinitionCommandInput,
  type CreateContainerGroupDefinitionCommandOutput,
  CreateContainerGroupDefinitionCommand,
} from "./commands/CreateContainerGroupDefinitionCommand";
import {
  type CreateFleetCommandInput,
  type CreateFleetCommandOutput,
  CreateFleetCommand,
} from "./commands/CreateFleetCommand";
import {
  type CreateFleetLocationsCommandInput,
  type CreateFleetLocationsCommandOutput,
  CreateFleetLocationsCommand,
} from "./commands/CreateFleetLocationsCommand";
import {
  type CreateGameServerGroupCommandInput,
  type CreateGameServerGroupCommandOutput,
  CreateGameServerGroupCommand,
} from "./commands/CreateGameServerGroupCommand";
import {
  type CreateGameSessionCommandInput,
  type CreateGameSessionCommandOutput,
  CreateGameSessionCommand,
} from "./commands/CreateGameSessionCommand";
import {
  type CreateGameSessionQueueCommandInput,
  type CreateGameSessionQueueCommandOutput,
  CreateGameSessionQueueCommand,
} from "./commands/CreateGameSessionQueueCommand";
import {
  type CreateLocationCommandInput,
  type CreateLocationCommandOutput,
  CreateLocationCommand,
} from "./commands/CreateLocationCommand";
import {
  type CreateMatchmakingConfigurationCommandInput,
  type CreateMatchmakingConfigurationCommandOutput,
  CreateMatchmakingConfigurationCommand,
} from "./commands/CreateMatchmakingConfigurationCommand";
import {
  type CreateMatchmakingRuleSetCommandInput,
  type CreateMatchmakingRuleSetCommandOutput,
  CreateMatchmakingRuleSetCommand,
} from "./commands/CreateMatchmakingRuleSetCommand";
import {
  type CreatePlayerSessionCommandInput,
  type CreatePlayerSessionCommandOutput,
  CreatePlayerSessionCommand,
} from "./commands/CreatePlayerSessionCommand";
import {
  type CreatePlayerSessionsCommandInput,
  type CreatePlayerSessionsCommandOutput,
  CreatePlayerSessionsCommand,
} from "./commands/CreatePlayerSessionsCommand";
import {
  type CreateScriptCommandInput,
  type CreateScriptCommandOutput,
  CreateScriptCommand,
} from "./commands/CreateScriptCommand";
import {
  type CreateVpcPeeringAuthorizationCommandInput,
  type CreateVpcPeeringAuthorizationCommandOutput,
  CreateVpcPeeringAuthorizationCommand,
} from "./commands/CreateVpcPeeringAuthorizationCommand";
import {
  type CreateVpcPeeringConnectionCommandInput,
  type CreateVpcPeeringConnectionCommandOutput,
  CreateVpcPeeringConnectionCommand,
} from "./commands/CreateVpcPeeringConnectionCommand";
import {
  type DeleteAliasCommandInput,
  type DeleteAliasCommandOutput,
  DeleteAliasCommand,
} from "./commands/DeleteAliasCommand";
import {
  type DeleteBuildCommandInput,
  type DeleteBuildCommandOutput,
  DeleteBuildCommand,
} from "./commands/DeleteBuildCommand";
import {
  type DeleteContainerFleetCommandInput,
  type DeleteContainerFleetCommandOutput,
  DeleteContainerFleetCommand,
} from "./commands/DeleteContainerFleetCommand";
import {
  type DeleteContainerGroupDefinitionCommandInput,
  type DeleteContainerGroupDefinitionCommandOutput,
  DeleteContainerGroupDefinitionCommand,
} from "./commands/DeleteContainerGroupDefinitionCommand";
import {
  type DeleteFleetCommandInput,
  type DeleteFleetCommandOutput,
  DeleteFleetCommand,
} from "./commands/DeleteFleetCommand";
import {
  type DeleteFleetLocationsCommandInput,
  type DeleteFleetLocationsCommandOutput,
  DeleteFleetLocationsCommand,
} from "./commands/DeleteFleetLocationsCommand";
import {
  type DeleteGameServerGroupCommandInput,
  type DeleteGameServerGroupCommandOutput,
  DeleteGameServerGroupCommand,
} from "./commands/DeleteGameServerGroupCommand";
import {
  type DeleteGameSessionQueueCommandInput,
  type DeleteGameSessionQueueCommandOutput,
  DeleteGameSessionQueueCommand,
} from "./commands/DeleteGameSessionQueueCommand";
import {
  type DeleteLocationCommandInput,
  type DeleteLocationCommandOutput,
  DeleteLocationCommand,
} from "./commands/DeleteLocationCommand";
import {
  type DeleteMatchmakingConfigurationCommandInput,
  type DeleteMatchmakingConfigurationCommandOutput,
  DeleteMatchmakingConfigurationCommand,
} from "./commands/DeleteMatchmakingConfigurationCommand";
import {
  type DeleteMatchmakingRuleSetCommandInput,
  type DeleteMatchmakingRuleSetCommandOutput,
  DeleteMatchmakingRuleSetCommand,
} from "./commands/DeleteMatchmakingRuleSetCommand";
import {
  type DeleteScalingPolicyCommandInput,
  type DeleteScalingPolicyCommandOutput,
  DeleteScalingPolicyCommand,
} from "./commands/DeleteScalingPolicyCommand";
import {
  type DeleteScriptCommandInput,
  type DeleteScriptCommandOutput,
  DeleteScriptCommand,
} from "./commands/DeleteScriptCommand";
import {
  type DeleteVpcPeeringAuthorizationCommandInput,
  type DeleteVpcPeeringAuthorizationCommandOutput,
  DeleteVpcPeeringAuthorizationCommand,
} from "./commands/DeleteVpcPeeringAuthorizationCommand";
import {
  type DeleteVpcPeeringConnectionCommandInput,
  type DeleteVpcPeeringConnectionCommandOutput,
  DeleteVpcPeeringConnectionCommand,
} from "./commands/DeleteVpcPeeringConnectionCommand";
import {
  type DeregisterComputeCommandInput,
  type DeregisterComputeCommandOutput,
  DeregisterComputeCommand,
} from "./commands/DeregisterComputeCommand";
import {
  type DeregisterGameServerCommandInput,
  type DeregisterGameServerCommandOutput,
  DeregisterGameServerCommand,
} from "./commands/DeregisterGameServerCommand";
import {
  type DescribeAliasCommandInput,
  type DescribeAliasCommandOutput,
  DescribeAliasCommand,
} from "./commands/DescribeAliasCommand";
import {
  type DescribeBuildCommandInput,
  type DescribeBuildCommandOutput,
  DescribeBuildCommand,
} from "./commands/DescribeBuildCommand";
import {
  type DescribeComputeCommandInput,
  type DescribeComputeCommandOutput,
  DescribeComputeCommand,
} from "./commands/DescribeComputeCommand";
import {
  type DescribeContainerFleetCommandInput,
  type DescribeContainerFleetCommandOutput,
  DescribeContainerFleetCommand,
} from "./commands/DescribeContainerFleetCommand";
import {
  type DescribeContainerGroupDefinitionCommandInput,
  type DescribeContainerGroupDefinitionCommandOutput,
  DescribeContainerGroupDefinitionCommand,
} from "./commands/DescribeContainerGroupDefinitionCommand";
import {
  type DescribeContainerGroupPortMappingsCommandInput,
  type DescribeContainerGroupPortMappingsCommandOutput,
  DescribeContainerGroupPortMappingsCommand,
} from "./commands/DescribeContainerGroupPortMappingsCommand";
import {
  type DescribeEC2InstanceLimitsCommandInput,
  type DescribeEC2InstanceLimitsCommandOutput,
  DescribeEC2InstanceLimitsCommand,
} from "./commands/DescribeEC2InstanceLimitsCommand";
import {
  type DescribeFleetAttributesCommandInput,
  type DescribeFleetAttributesCommandOutput,
  DescribeFleetAttributesCommand,
} from "./commands/DescribeFleetAttributesCommand";
import {
  type DescribeFleetCapacityCommandInput,
  type DescribeFleetCapacityCommandOutput,
  DescribeFleetCapacityCommand,
} from "./commands/DescribeFleetCapacityCommand";
import {
  type DescribeFleetDeploymentCommandInput,
  type DescribeFleetDeploymentCommandOutput,
  DescribeFleetDeploymentCommand,
} from "./commands/DescribeFleetDeploymentCommand";
import {
  type DescribeFleetEventsCommandInput,
  type DescribeFleetEventsCommandOutput,
  DescribeFleetEventsCommand,
} from "./commands/DescribeFleetEventsCommand";
import {
  type DescribeFleetLocationAttributesCommandInput,
  type DescribeFleetLocationAttributesCommandOutput,
  DescribeFleetLocationAttributesCommand,
} from "./commands/DescribeFleetLocationAttributesCommand";
import {
  type DescribeFleetLocationCapacityCommandInput,
  type DescribeFleetLocationCapacityCommandOutput,
  DescribeFleetLocationCapacityCommand,
} from "./commands/DescribeFleetLocationCapacityCommand";
import {
  type DescribeFleetLocationUtilizationCommandInput,
  type DescribeFleetLocationUtilizationCommandOutput,
  DescribeFleetLocationUtilizationCommand,
} from "./commands/DescribeFleetLocationUtilizationCommand";
import {
  type DescribeFleetPortSettingsCommandInput,
  type DescribeFleetPortSettingsCommandOutput,
  DescribeFleetPortSettingsCommand,
} from "./commands/DescribeFleetPortSettingsCommand";
import {
  type DescribeFleetUtilizationCommandInput,
  type DescribeFleetUtilizationCommandOutput,
  DescribeFleetUtilizationCommand,
} from "./commands/DescribeFleetUtilizationCommand";
import {
  type DescribeGameServerCommandInput,
  type DescribeGameServerCommandOutput,
  DescribeGameServerCommand,
} from "./commands/DescribeGameServerCommand";
import {
  type DescribeGameServerGroupCommandInput,
  type DescribeGameServerGroupCommandOutput,
  DescribeGameServerGroupCommand,
} from "./commands/DescribeGameServerGroupCommand";
import {
  type DescribeGameServerInstancesCommandInput,
  type DescribeGameServerInstancesCommandOutput,
  DescribeGameServerInstancesCommand,
} from "./commands/DescribeGameServerInstancesCommand";
import {
  type DescribeGameSessionDetailsCommandInput,
  type DescribeGameSessionDetailsCommandOutput,
  DescribeGameSessionDetailsCommand,
} from "./commands/DescribeGameSessionDetailsCommand";
import {
  type DescribeGameSessionPlacementCommandInput,
  type DescribeGameSessionPlacementCommandOutput,
  DescribeGameSessionPlacementCommand,
} from "./commands/DescribeGameSessionPlacementCommand";
import {
  type DescribeGameSessionQueuesCommandInput,
  type DescribeGameSessionQueuesCommandOutput,
  DescribeGameSessionQueuesCommand,
} from "./commands/DescribeGameSessionQueuesCommand";
import {
  type DescribeGameSessionsCommandInput,
  type DescribeGameSessionsCommandOutput,
  DescribeGameSessionsCommand,
} from "./commands/DescribeGameSessionsCommand";
import {
  type DescribeInstancesCommandInput,
  type DescribeInstancesCommandOutput,
  DescribeInstancesCommand,
} from "./commands/DescribeInstancesCommand";
import {
  type DescribeMatchmakingCommandInput,
  type DescribeMatchmakingCommandOutput,
  DescribeMatchmakingCommand,
} from "./commands/DescribeMatchmakingCommand";
import {
  type DescribeMatchmakingConfigurationsCommandInput,
  type DescribeMatchmakingConfigurationsCommandOutput,
  DescribeMatchmakingConfigurationsCommand,
} from "./commands/DescribeMatchmakingConfigurationsCommand";
import {
  type DescribeMatchmakingRuleSetsCommandInput,
  type DescribeMatchmakingRuleSetsCommandOutput,
  DescribeMatchmakingRuleSetsCommand,
} from "./commands/DescribeMatchmakingRuleSetsCommand";
import {
  type DescribePlayerSessionsCommandInput,
  type DescribePlayerSessionsCommandOutput,
  DescribePlayerSessionsCommand,
} from "./commands/DescribePlayerSessionsCommand";
import {
  type DescribeRuntimeConfigurationCommandInput,
  type DescribeRuntimeConfigurationCommandOutput,
  DescribeRuntimeConfigurationCommand,
} from "./commands/DescribeRuntimeConfigurationCommand";
import {
  type DescribeScalingPoliciesCommandInput,
  type DescribeScalingPoliciesCommandOutput,
  DescribeScalingPoliciesCommand,
} from "./commands/DescribeScalingPoliciesCommand";
import {
  type DescribeScriptCommandInput,
  type DescribeScriptCommandOutput,
  DescribeScriptCommand,
} from "./commands/DescribeScriptCommand";
import {
  type DescribeVpcPeeringAuthorizationsCommandInput,
  type DescribeVpcPeeringAuthorizationsCommandOutput,
  DescribeVpcPeeringAuthorizationsCommand,
} from "./commands/DescribeVpcPeeringAuthorizationsCommand";
import {
  type DescribeVpcPeeringConnectionsCommandInput,
  type DescribeVpcPeeringConnectionsCommandOutput,
  DescribeVpcPeeringConnectionsCommand,
} from "./commands/DescribeVpcPeeringConnectionsCommand";
import {
  type GetComputeAccessCommandInput,
  type GetComputeAccessCommandOutput,
  GetComputeAccessCommand,
} from "./commands/GetComputeAccessCommand";
import {
  type GetComputeAuthTokenCommandInput,
  type GetComputeAuthTokenCommandOutput,
  GetComputeAuthTokenCommand,
} from "./commands/GetComputeAuthTokenCommand";
import {
  type GetGameSessionLogUrlCommandInput,
  type GetGameSessionLogUrlCommandOutput,
  GetGameSessionLogUrlCommand,
} from "./commands/GetGameSessionLogUrlCommand";
import {
  type GetInstanceAccessCommandInput,
  type GetInstanceAccessCommandOutput,
  GetInstanceAccessCommand,
} from "./commands/GetInstanceAccessCommand";
import {
  type GetPlayerConnectionDetailsCommandInput,
  type GetPlayerConnectionDetailsCommandOutput,
  GetPlayerConnectionDetailsCommand,
} from "./commands/GetPlayerConnectionDetailsCommand";
import {
  type ListAliasesCommandInput,
  type ListAliasesCommandOutput,
  ListAliasesCommand,
} from "./commands/ListAliasesCommand";
import {
  type ListBuildsCommandInput,
  type ListBuildsCommandOutput,
  ListBuildsCommand,
} from "./commands/ListBuildsCommand";
import {
  type ListComputeCommandInput,
  type ListComputeCommandOutput,
  ListComputeCommand,
} from "./commands/ListComputeCommand";
import {
  type ListContainerFleetsCommandInput,
  type ListContainerFleetsCommandOutput,
  ListContainerFleetsCommand,
} from "./commands/ListContainerFleetsCommand";
import {
  type ListContainerGroupDefinitionsCommandInput,
  type ListContainerGroupDefinitionsCommandOutput,
  ListContainerGroupDefinitionsCommand,
} from "./commands/ListContainerGroupDefinitionsCommand";
import {
  type ListContainerGroupDefinitionVersionsCommandInput,
  type ListContainerGroupDefinitionVersionsCommandOutput,
  ListContainerGroupDefinitionVersionsCommand,
} from "./commands/ListContainerGroupDefinitionVersionsCommand";
import {
  type ListFleetDeploymentsCommandInput,
  type ListFleetDeploymentsCommandOutput,
  ListFleetDeploymentsCommand,
} from "./commands/ListFleetDeploymentsCommand";
import {
  type ListFleetsCommandInput,
  type ListFleetsCommandOutput,
  ListFleetsCommand,
} from "./commands/ListFleetsCommand";
import {
  type ListGameServerGroupsCommandInput,
  type ListGameServerGroupsCommandOutput,
  ListGameServerGroupsCommand,
} from "./commands/ListGameServerGroupsCommand";
import {
  type ListGameServersCommandInput,
  type ListGameServersCommandOutput,
  ListGameServersCommand,
} from "./commands/ListGameServersCommand";
import {
  type ListLocationsCommandInput,
  type ListLocationsCommandOutput,
  ListLocationsCommand,
} from "./commands/ListLocationsCommand";
import {
  type ListScriptsCommandInput,
  type ListScriptsCommandOutput,
  ListScriptsCommand,
} from "./commands/ListScriptsCommand";
import {
  type ListTagsForResourceCommandInput,
  type ListTagsForResourceCommandOutput,
  ListTagsForResourceCommand,
} from "./commands/ListTagsForResourceCommand";
import {
  type PutScalingPolicyCommandInput,
  type PutScalingPolicyCommandOutput,
  PutScalingPolicyCommand,
} from "./commands/PutScalingPolicyCommand";
import {
  type RegisterComputeCommandInput,
  type RegisterComputeCommandOutput,
  RegisterComputeCommand,
} from "./commands/RegisterComputeCommand";
import {
  type RegisterGameServerCommandInput,
  type RegisterGameServerCommandOutput,
  RegisterGameServerCommand,
} from "./commands/RegisterGameServerCommand";
import {
  type RequestUploadCredentialsCommandInput,
  type RequestUploadCredentialsCommandOutput,
  RequestUploadCredentialsCommand,
} from "./commands/RequestUploadCredentialsCommand";
import {
  type ResolveAliasCommandInput,
  type ResolveAliasCommandOutput,
  ResolveAliasCommand,
} from "./commands/ResolveAliasCommand";
import {
  type ResumeGameServerGroupCommandInput,
  type ResumeGameServerGroupCommandOutput,
  ResumeGameServerGroupCommand,
} from "./commands/ResumeGameServerGroupCommand";
import {
  type SearchGameSessionsCommandInput,
  type SearchGameSessionsCommandOutput,
  SearchGameSessionsCommand,
} from "./commands/SearchGameSessionsCommand";
import {
  type StartFleetActionsCommandInput,
  type StartFleetActionsCommandOutput,
  StartFleetActionsCommand,
} from "./commands/StartFleetActionsCommand";
import {
  type StartGameSessionPlacementCommandInput,
  type StartGameSessionPlacementCommandOutput,
  StartGameSessionPlacementCommand,
} from "./commands/StartGameSessionPlacementCommand";
import {
  type StartMatchBackfillCommandInput,
  type StartMatchBackfillCommandOutput,
  StartMatchBackfillCommand,
} from "./commands/StartMatchBackfillCommand";
import {
  type StartMatchmakingCommandInput,
  type StartMatchmakingCommandOutput,
  StartMatchmakingCommand,
} from "./commands/StartMatchmakingCommand";
import {
  type StopFleetActionsCommandInput,
  type StopFleetActionsCommandOutput,
  StopFleetActionsCommand,
} from "./commands/StopFleetActionsCommand";
import {
  type StopGameSessionPlacementCommandInput,
  type StopGameSessionPlacementCommandOutput,
  StopGameSessionPlacementCommand,
} from "./commands/StopGameSessionPlacementCommand";
import {
  type StopMatchmakingCommandInput,
  type StopMatchmakingCommandOutput,
  StopMatchmakingCommand,
} from "./commands/StopMatchmakingCommand";
import {
  type SuspendGameServerGroupCommandInput,
  type SuspendGameServerGroupCommandOutput,
  SuspendGameServerGroupCommand,
} from "./commands/SuspendGameServerGroupCommand";
import {
  type TagResourceCommandInput,
  type TagResourceCommandOutput,
  TagResourceCommand,
} from "./commands/TagResourceCommand";
import {
  type TerminateGameSessionCommandInput,
  type TerminateGameSessionCommandOutput,
  TerminateGameSessionCommand,
} from "./commands/TerminateGameSessionCommand";
import {
  type UntagResourceCommandInput,
  type UntagResourceCommandOutput,
  UntagResourceCommand,
} from "./commands/UntagResourceCommand";
import {
  type UpdateAliasCommandInput,
  type UpdateAliasCommandOutput,
  UpdateAliasCommand,
} from "./commands/UpdateAliasCommand";
import {
  type UpdateBuildCommandInput,
  type UpdateBuildCommandOutput,
  UpdateBuildCommand,
} from "./commands/UpdateBuildCommand";
import {
  type UpdateContainerFleetCommandInput,
  type UpdateContainerFleetCommandOutput,
  UpdateContainerFleetCommand,
} from "./commands/UpdateContainerFleetCommand";
import {
  type UpdateContainerGroupDefinitionCommandInput,
  type UpdateContainerGroupDefinitionCommandOutput,
  UpdateContainerGroupDefinitionCommand,
} from "./commands/UpdateContainerGroupDefinitionCommand";
import {
  type UpdateFleetAttributesCommandInput,
  type UpdateFleetAttributesCommandOutput,
  UpdateFleetAttributesCommand,
} from "./commands/UpdateFleetAttributesCommand";
import {
  type UpdateFleetCapacityCommandInput,
  type UpdateFleetCapacityCommandOutput,
  UpdateFleetCapacityCommand,
} from "./commands/UpdateFleetCapacityCommand";
import {
  type UpdateFleetPortSettingsCommandInput,
  type UpdateFleetPortSettingsCommandOutput,
  UpdateFleetPortSettingsCommand,
} from "./commands/UpdateFleetPortSettingsCommand";
import {
  type UpdateGameServerCommandInput,
  type UpdateGameServerCommandOutput,
  UpdateGameServerCommand,
} from "./commands/UpdateGameServerCommand";
import {
  type UpdateGameServerGroupCommandInput,
  type UpdateGameServerGroupCommandOutput,
  UpdateGameServerGroupCommand,
} from "./commands/UpdateGameServerGroupCommand";
import {
  type UpdateGameSessionCommandInput,
  type UpdateGameSessionCommandOutput,
  UpdateGameSessionCommand,
} from "./commands/UpdateGameSessionCommand";
import {
  type UpdateGameSessionQueueCommandInput,
  type UpdateGameSessionQueueCommandOutput,
  UpdateGameSessionQueueCommand,
} from "./commands/UpdateGameSessionQueueCommand";
import {
  type UpdateMatchmakingConfigurationCommandInput,
  type UpdateMatchmakingConfigurationCommandOutput,
  UpdateMatchmakingConfigurationCommand,
} from "./commands/UpdateMatchmakingConfigurationCommand";
import {
  type UpdateRuntimeConfigurationCommandInput,
  type UpdateRuntimeConfigurationCommandOutput,
  UpdateRuntimeConfigurationCommand,
} from "./commands/UpdateRuntimeConfigurationCommand";
import {
  type UpdateScriptCommandInput,
  type UpdateScriptCommandOutput,
  UpdateScriptCommand,
} from "./commands/UpdateScriptCommand";
import {
  type ValidateMatchmakingRuleSetCommandInput,
  type ValidateMatchmakingRuleSetCommandOutput,
  ValidateMatchmakingRuleSetCommand,
} from "./commands/ValidateMatchmakingRuleSetCommand";
import { GameLiftClient } from "./GameLiftClient";
import { paginateDescribeFleetAttributes } from "./pagination/DescribeFleetAttributesPaginator";
import { paginateDescribeFleetCapacity } from "./pagination/DescribeFleetCapacityPaginator";
import { paginateDescribeFleetEvents } from "./pagination/DescribeFleetEventsPaginator";
import { paginateDescribeFleetLocationAttributes } from "./pagination/DescribeFleetLocationAttributesPaginator";
import { paginateDescribeFleetUtilization } from "./pagination/DescribeFleetUtilizationPaginator";
import { paginateDescribeGameServerInstances } from "./pagination/DescribeGameServerInstancesPaginator";
import { paginateDescribeGameSessionDetails } from "./pagination/DescribeGameSessionDetailsPaginator";
import { paginateDescribeGameSessionQueues } from "./pagination/DescribeGameSessionQueuesPaginator";
import { paginateDescribeGameSessions } from "./pagination/DescribeGameSessionsPaginator";
import { paginateDescribeInstances } from "./pagination/DescribeInstancesPaginator";
import { paginateDescribeMatchmakingConfigurations } from "./pagination/DescribeMatchmakingConfigurationsPaginator";
import { paginateDescribeMatchmakingRuleSets } from "./pagination/DescribeMatchmakingRuleSetsPaginator";
import { paginateDescribePlayerSessions } from "./pagination/DescribePlayerSessionsPaginator";
import { paginateDescribeScalingPolicies } from "./pagination/DescribeScalingPoliciesPaginator";
import { paginateListAliases } from "./pagination/ListAliasesPaginator";
import { paginateListBuilds } from "./pagination/ListBuildsPaginator";
import { paginateListCompute } from "./pagination/ListComputePaginator";
import { paginateListContainerFleets } from "./pagination/ListContainerFleetsPaginator";
import { paginateListContainerGroupDefinitions } from "./pagination/ListContainerGroupDefinitionsPaginator";
import {
  paginateListContainerGroupDefinitionVersions,
} from "./pagination/ListContainerGroupDefinitionVersionsPaginator";
import { paginateListFleetDeployments } from "./pagination/ListFleetDeploymentsPaginator";
import { paginateListFleets } from "./pagination/ListFleetsPaginator";
import { paginateListGameServerGroups } from "./pagination/ListGameServerGroupsPaginator";
import { paginateListGameServers } from "./pagination/ListGameServersPaginator";
import { paginateListLocations } from "./pagination/ListLocationsPaginator";
import { paginateListScripts } from "./pagination/ListScriptsPaginator";
import { paginateSearchGameSessions } from "./pagination/SearchGameSessionsPaginator";

const commands = {
  AcceptMatchCommand,
  ClaimGameServerCommand,
  CreateAliasCommand,
  CreateBuildCommand,
  CreateContainerFleetCommand,
  CreateContainerGroupDefinitionCommand,
  CreateFleetCommand,
  CreateFleetLocationsCommand,
  CreateGameServerGroupCommand,
  CreateGameSessionCommand,
  CreateGameSessionQueueCommand,
  CreateLocationCommand,
  CreateMatchmakingConfigurationCommand,
  CreateMatchmakingRuleSetCommand,
  CreatePlayerSessionCommand,
  CreatePlayerSessionsCommand,
  CreateScriptCommand,
  CreateVpcPeeringAuthorizationCommand,
  CreateVpcPeeringConnectionCommand,
  DeleteAliasCommand,
  DeleteBuildCommand,
  DeleteContainerFleetCommand,
  DeleteContainerGroupDefinitionCommand,
  DeleteFleetCommand,
  DeleteFleetLocationsCommand,
  DeleteGameServerGroupCommand,
  DeleteGameSessionQueueCommand,
  DeleteLocationCommand,
  DeleteMatchmakingConfigurationCommand,
  DeleteMatchmakingRuleSetCommand,
  DeleteScalingPolicyCommand,
  DeleteScriptCommand,
  DeleteVpcPeeringAuthorizationCommand,
  DeleteVpcPeeringConnectionCommand,
  DeregisterComputeCommand,
  DeregisterGameServerCommand,
  DescribeAliasCommand,
  DescribeBuildCommand,
  DescribeComputeCommand,
  DescribeContainerFleetCommand,
  DescribeContainerGroupDefinitionCommand,
  DescribeContainerGroupPortMappingsCommand,
  DescribeEC2InstanceLimitsCommand,
  DescribeFleetAttributesCommand,
  DescribeFleetCapacityCommand,
  DescribeFleetDeploymentCommand,
  DescribeFleetEventsCommand,
  DescribeFleetLocationAttributesCommand,
  DescribeFleetLocationCapacityCommand,
  DescribeFleetLocationUtilizationCommand,
  DescribeFleetPortSettingsCommand,
  DescribeFleetUtilizationCommand,
  DescribeGameServerCommand,
  DescribeGameServerGroupCommand,
  DescribeGameServerInstancesCommand,
  DescribeGameSessionDetailsCommand,
  DescribeGameSessionPlacementCommand,
  DescribeGameSessionQueuesCommand,
  DescribeGameSessionsCommand,
  DescribeInstancesCommand,
  DescribeMatchmakingCommand,
  DescribeMatchmakingConfigurationsCommand,
  DescribeMatchmakingRuleSetsCommand,
  DescribePlayerSessionsCommand,
  DescribeRuntimeConfigurationCommand,
  DescribeScalingPoliciesCommand,
  DescribeScriptCommand,
  DescribeVpcPeeringAuthorizationsCommand,
  DescribeVpcPeeringConnectionsCommand,
  GetComputeAccessCommand,
  GetComputeAuthTokenCommand,
  GetGameSessionLogUrlCommand,
  GetInstanceAccessCommand,
  GetPlayerConnectionDetailsCommand,
  ListAliasesCommand,
  ListBuildsCommand,
  ListComputeCommand,
  ListContainerFleetsCommand,
  ListContainerGroupDefinitionsCommand,
  ListContainerGroupDefinitionVersionsCommand,
  ListFleetDeploymentsCommand,
  ListFleetsCommand,
  ListGameServerGroupsCommand,
  ListGameServersCommand,
  ListLocationsCommand,
  ListScriptsCommand,
  ListTagsForResourceCommand,
  PutScalingPolicyCommand,
  RegisterComputeCommand,
  RegisterGameServerCommand,
  RequestUploadCredentialsCommand,
  ResolveAliasCommand,
  ResumeGameServerGroupCommand,
  SearchGameSessionsCommand,
  StartFleetActionsCommand,
  StartGameSessionPlacementCommand,
  StartMatchBackfillCommand,
  StartMatchmakingCommand,
  StopFleetActionsCommand,
  StopGameSessionPlacementCommand,
  StopMatchmakingCommand,
  SuspendGameServerGroupCommand,
  TagResourceCommand,
  TerminateGameSessionCommand,
  UntagResourceCommand,
  UpdateAliasCommand,
  UpdateBuildCommand,
  UpdateContainerFleetCommand,
  UpdateContainerGroupDefinitionCommand,
  UpdateFleetAttributesCommand,
  UpdateFleetCapacityCommand,
  UpdateFleetPortSettingsCommand,
  UpdateGameServerCommand,
  UpdateGameServerGroupCommand,
  UpdateGameSessionCommand,
  UpdateGameSessionQueueCommand,
  UpdateMatchmakingConfigurationCommand,
  UpdateRuntimeConfigurationCommand,
  UpdateScriptCommand,
  ValidateMatchmakingRuleSetCommand,
};
const paginators = {
  paginateDescribeFleetAttributes,
  paginateDescribeFleetCapacity,
  paginateDescribeFleetEvents,
  paginateDescribeFleetLocationAttributes,
  paginateDescribeFleetUtilization,
  paginateDescribeGameServerInstances,
  paginateDescribeGameSessionDetails,
  paginateDescribeGameSessionQueues,
  paginateDescribeGameSessions,
  paginateDescribeInstances,
  paginateDescribeMatchmakingConfigurations,
  paginateDescribeMatchmakingRuleSets,
  paginateDescribePlayerSessions,
  paginateDescribeScalingPolicies,
  paginateListAliases,
  paginateListBuilds,
  paginateListCompute,
  paginateListContainerFleets,
  paginateListContainerGroupDefinitions,
  paginateListContainerGroupDefinitionVersions,
  paginateListFleetDeployments,
  paginateListFleets,
  paginateListGameServerGroups,
  paginateListGameServers,
  paginateListLocations,
  paginateListScripts,
  paginateSearchGameSessions,
};

/**
 * @public
 */
export interface GameLiftRequestOptions extends __HttpHandlerOptions {
  metricsRecorder?: __MetricsRecorder<unknown>;
}

export interface GameLift {
  /**
   * @see {@link AcceptMatchCommand}
   */
  acceptMatch(
    args: AcceptMatchCommandInput,
    options?: GameLiftRequestOptions
  ): Promise<AcceptMatchCommandOutput>;
  acceptMatch(
    args: AcceptMatchCommandInput,
    cb: (err: any, data?: AcceptMatchCommandOutput) => void
  ): void;
  acceptMatch(
    args: AcceptMatchCommandInput,
    options: GameLiftRequestOptions,
    cb: (err: any, data?: AcceptMatchCommandOutput) => void
  ): void;

  /**
   * @see {@link ClaimGameServerCommand}
   */
  claimGameServer(
    args: ClaimGameServerCommandInput,
    options?: GameLiftRequestOptions
  ): Promise<ClaimGameServerCommandOutput>;
  claimGameServer(
    args: ClaimGameServerCommandInput,
    cb: (err: any, data?: ClaimGameServerCommandOutput) => void
  ): void;
  claimGameServer(
    args: ClaimGameServerCommandInput,
    options: GameLiftRequestOptions,
    cb: (err: any, data?: ClaimGameServerCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateAliasCommand}
   */
  createAlias(
    args: CreateAliasCommandInput,
    options?: GameLiftRequestOptions
  ): Promise<CreateAliasCommandOutput>;
  createAlias(
    args: CreateAliasCommandInput,
    cb: (err: any, data?: CreateAliasCommandOutput) => void
  ): void;
  createAlias(
    args: CreateAliasCommandInput,
    options: GameLiftRequestOptions,
    cb: (err: any, data?: CreateAliasCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateBuildCommand}
   */
  createBuild(): Promise<CreateBuildCommandOutput>;
  createBuild(
    args: CreateBuildCommandInput,
    options?: GameLiftRequestOptions
  ): Promise<CreateBuildCommandOutput>;
  createBuild(
    args: CreateBuildCommandInput,
    cb: (err: any, data?: CreateBuildCommandOutput) => void
  ): void;
  createBuild(
    args: CreateBuildCommandInput,
    options: GameLiftRequestOptions,
    cb: (err: any, data?: CreateBuildCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateContainerFleetCommand}
   */
  createContainerFleet(
    args: CreateContainerFleetCommandInput,
    options?: GameLiftRequestOptions
  ): Promise<CreateContainerFleetCommandOutput>;
  createContainerFleet(
    args: CreateContainerFleetCommandInput,
    cb: (err: any, data?: CreateContainerFleetCommandOutput) => void
  ): void;
  createContainerFleet(
    args: CreateContainerFleetCommandInput,
    options: GameLiftRequestOptions,
    cb: (err: any, data?: CreateContainerFleetCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateContainerGroupDefinitionCommand}
   */
  createContainerGroupDefinition(
    args: CreateContainerGroupDefinitionCommandInput,
    options?: GameLiftRequestOptions
  ): Promise<CreateContainerGroupDefinitionCommandOutput>;
  createContainerGroupDefinition(
    args: CreateContainerGroupDefinitionCommandInput,
    cb: (err: any, data?: CreateContainerGroupDefinitionCommandOutput) => void
  ): void;
  createContainerGroupDefinition(
    args: CreateContainerGroupDefinitionCommandInput,
    options: GameLiftRequestOptions,
    cb: (err: any, data?: CreateContainerGroupDefinitionCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateFleetCommand}
   */
  createFleet(
    args: CreateFleetCommandInput,
    options?: GameLiftRequestOptions
  ): Promise<CreateFleetCommandOutput>;
  createFleet(
    args: CreateFleetCommandInput,
    cb: (err: any, data?: CreateFleetCommandOutput) => void
  ): void;
  createFleet(
    args: CreateFleetCommandInput,
    options: GameLiftRequestOptions,
    cb: (err: any, data?: CreateFleetCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateFleetLocationsCommand}
   */
  createFleetLocations(
    args: CreateFleetLocationsCommandInput,
    options?: GameLiftRequestOptions
  ): Promise<CreateFleetLocationsCommandOutput>;
  createFleetLocations(
    args: CreateFleetLocationsCommandInput,
    cb: (err: any, data?: CreateFleetLocationsCommandOutput) => void
  ): void;
  createFleetLocations(
    args: CreateFleetLocationsCommandInput,
    options: GameLiftRequestOptions,
    cb: (err: any, data?: CreateFleetLocationsCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateGameServerGroupCommand}
   */
  createGameServerGroup(
    args: CreateGameServerGroupCommandInput,
    options?: GameLiftRequestOptions
  ): Promise<CreateGameServerGroupCommandOutput>;
  createGameServerGroup(
    args: CreateGameServerGroupCommandInput,
    cb: (err: any, data?: CreateGameServerGroupCommandOutput) => void
  ): void;
  createGameServerGroup(
    args: CreateGameServerGroupCommandInput,
    options: GameLiftRequestOptions,
    cb: (err: any, data?: CreateGameServerGroupCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateGameSessionCommand}
   */
  createGameSession(
    args: CreateGameSessionCommandInput,
    options?: GameLiftRequestOptions
  ): Promise<CreateGameSessionCommandOutput>;
  createGameSession(
    args: CreateGameSessionCommandInput,
    cb: (err: any, data?: CreateGameSessionCommandOutput) => void
  ): void;
  createGameSession(
    args: CreateGameSessionCommandInput,
    options: GameLiftRequestOptions,
    cb: (err: any, data?: CreateGameSessionCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateGameSessionQueueCommand}
   */
  createGameSessionQueue(
    args: CreateGameSessionQueueCommandInput,
    options?: GameLiftRequestOptions
  ): Promise<CreateGameSessionQueueCommandOutput>;
  createGameSessionQueue(
    args: CreateGameSessionQueueCommandInput,
    cb: (err: any, data?: CreateGameSessionQueueCommandOutput) => void
  ): void;
  createGameSessionQueue(
    args: CreateGameSessionQueueCommandInput,
    options: GameLiftRequestOptions,
    cb: (err: any, data?: CreateGameSessionQueueCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateLocationCommand}
   */
  createLocation(
    args: CreateLocationCommandInput,
    options?: GameLiftRequestOptions
  ): Promise<CreateLocationCommandOutput>;
  createLocation(
    args: CreateLocationCommandInput,
    cb: (err: any, data?: CreateLocationCommandOutput) => void
  ): void;
  createLocation(
    args: CreateLocationCommandInput,
    options: GameLiftRequestOptions,
    cb: (err: any, data?: CreateLocationCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateMatchmakingConfigurationCommand}
   */
  createMatchmakingConfiguration(
    args: CreateMatchmakingConfigurationCommandInput,
    options?: GameLiftRequestOptions
  ): Promise<CreateMatchmakingConfigurationCommandOutput>;
  createMatchmakingConfiguration(
    args: CreateMatchmakingConfigurationCommandInput,
    cb: (err: any, data?: CreateMatchmakingConfigurationCommandOutput) => void
  ): void;
  createMatchmakingConfiguration(
    args: CreateMatchmakingConfigurationCommandInput,
    options: GameLiftRequestOptions,
    cb: (err: any, data?: CreateMatchmakingConfigurationCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateMatchmakingRuleSetCommand}
   */
  createMatchmakingRuleSet(
    args: CreateMatchmakingRuleSetCommandInput,
    options?: GameLiftRequestOptions
  ): Promise<CreateMatchmakingRuleSetCommandOutput>;
  createMatchmakingRuleSet(
    args: CreateMatchmakingRuleSetCommandInput,
    cb: (err: any, data?: CreateMatchmakingRuleSetCommandOutput) => void
  ): void;
  createMatchmakingRuleSet(
    args: CreateMatchmakingRuleSetCommandInput,
    options: GameLiftRequestOptions,
    cb: (err: any, data?: CreateMatchmakingRuleSetCommandOutput) => void
  ): void;

  /**
   * @see {@link CreatePlayerSessionCommand}
   */
  createPlayerSession(
    args: CreatePlayerSessionCommandInput,
    options?: GameLiftRequestOptions
  ): Promise<CreatePlayerSessionCommandOutput>;
  createPlayerSession(
    args: CreatePlayerSessionCommandInput,
    cb: (err: any, data?: CreatePlayerSessionCommandOutput) => void
  ): void;
  createPlayerSession(
    args: CreatePlayerSessionCommandInput,
    options: GameLiftRequestOptions,
    cb: (err: any, data?: CreatePlayerSessionCommandOutput) => void
  ): void;

  /**
   * @see {@link CreatePlayerSessionsCommand}
   */
  createPlayerSessions(
    args: CreatePlayerSessionsCommandInput,
    options?: GameLiftRequestOptions
  ): Promise<CreatePlayerSessionsCommandOutput>;
  createPlayerSessions(
    args: CreatePlayerSessionsCommandInput,
    cb: (err: any, data?: CreatePlayerSessionsCommandOutput) => void
  ): void;
  createPlayerSessions(
    args: CreatePlayerSessionsCommandInput,
    options: GameLiftRequestOptions,
    cb: (err: any, data?: CreatePlayerSessionsCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateScriptCommand}
   */
  createScript(): Promise<CreateScriptCommandOutput>;
  createScript(
    args: CreateScriptCommandInput,
    options?: GameLiftRequestOptions
  ): Promise<CreateScriptCommandOutput>;
  createScript(
    args: CreateScriptCommandInput,
    cb: (err: any, data?: CreateScriptCommandOutput) => void
  ): void;
  createScript(
    args: CreateScriptCommandInput,
    options: GameLiftRequestOptions,
    cb: (err: any, data?: CreateScriptCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateVpcPeeringAuthorizationCommand}
   */
  createVpcPeeringAuthorization(
    args: CreateVpcPeeringAuthorizationCommandInput,
    options?: GameLiftRequestOptions
  ): Promise<CreateVpcPeeringAuthorizationCommandOutput>;
  createVpcPeeringAuthorization(
    args: CreateVpcPeeringAuthorizationCommandInput,
    cb: (err: any, data?: CreateVpcPeeringAuthorizationCommandOutput) => void
  ): void;
  createVpcPeeringAuthorization(
    args: CreateVpcPeeringAuthorizationCommandInput,
    options: GameLiftRequestOptions,
    cb: (err: any, data?: CreateVpcPeeringAuthorizationCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateVpcPeeringConnectionCommand}
   */
  createVpcPeeringConnection(
    args: CreateVpcPeeringConnectionCommandInput,
    options?: GameLiftRequestOptions
  ): Promise<CreateVpcPeeringConnectionCommandOutput>;
  createVpcPeeringConnection(
    args: CreateVpcPeeringConnectionCommandInput,
    cb: (err: any, data?: CreateVpcPeeringConnectionCommandOutput) => void
  ): void;
  createVpcPeeringConnection(
    args: CreateVpcPeeringConnectionCommandInput,
    options: GameLiftRequestOptions,
    cb: (err: any, data?: CreateVpcPeeringConnectionCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteAliasCommand}
   */
  deleteAlias(
    args: DeleteAliasCommandInput,
    options?: GameLiftRequestOptions
  ): Promise<DeleteAliasCommandOutput>;
  deleteAlias(
    args: DeleteAliasCommandInput,
    cb: (err: any, data?: DeleteAliasCommandOutput) => void
  ): void;
  deleteAlias(
    args: DeleteAliasCommandInput,
    options: GameLiftRequestOptions,
    cb: (err: any, data?: DeleteAliasCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteBuildCommand}
   */
  deleteBuild(
    args: DeleteBuildCommandInput,
    options?: GameLiftRequestOptions
  ): Promise<DeleteBuildCommandOutput>;
  deleteBuild(
    args: DeleteBuildCommandInput,
    cb: (err: any, data?: DeleteBuildCommandOutput) => void
  ): void;
  deleteBuild(
    args: DeleteBuildCommandInput,
    options: GameLiftRequestOptions,
    cb: (err: any, data?: DeleteBuildCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteContainerFleetCommand}
   */
  deleteContainerFleet(
    args: DeleteContainerFleetCommandInput,
    options?: GameLiftRequestOptions
  ): Promise<DeleteContainerFleetCommandOutput>;
  deleteContainerFleet(
    args: DeleteContainerFleetCommandInput,
    cb: (err: any, data?: DeleteContainerFleetCommandOutput) => void
  ): void;
  deleteContainerFleet(
    args: DeleteContainerFleetCommandInput,
    options: GameLiftRequestOptions,
    cb: (err: any, data?: DeleteContainerFleetCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteContainerGroupDefinitionCommand}
   */
  deleteContainerGroupDefinition(
    args: DeleteContainerGroupDefinitionCommandInput,
    options?: GameLiftRequestOptions
  ): Promise<DeleteContainerGroupDefinitionCommandOutput>;
  deleteContainerGroupDefinition(
    args: DeleteContainerGroupDefinitionCommandInput,
    cb: (err: any, data?: DeleteContainerGroupDefinitionCommandOutput) => void
  ): void;
  deleteContainerGroupDefinition(
    args: DeleteContainerGroupDefinitionCommandInput,
    options: GameLiftRequestOptions,
    cb: (err: any, data?: DeleteContainerGroupDefinitionCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteFleetCommand}
   */
  deleteFleet(
    args: DeleteFleetCommandInput,
    options?: GameLiftRequestOptions
  ): Promise<DeleteFleetCommandOutput>;
  deleteFleet(
    args: DeleteFleetCommandInput,
    cb: (err: any, data?: DeleteFleetCommandOutput) => void
  ): void;
  deleteFleet(
    args: DeleteFleetCommandInput,
    options: GameLiftRequestOptions,
    cb: (err: any, data?: DeleteFleetCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteFleetLocationsCommand}
   */
  deleteFleetLocations(
    args: DeleteFleetLocationsCommandInput,
    options?: GameLiftRequestOptions
  ): Promise<DeleteFleetLocationsCommandOutput>;
  deleteFleetLocations(
    args: DeleteFleetLocationsCommandInput,
    cb: (err: any, data?: DeleteFleetLocationsCommandOutput) => void
  ): void;
  deleteFleetLocations(
    args: DeleteFleetLocationsCommandInput,
    options: GameLiftRequestOptions,
    cb: (err: any, data?: DeleteFleetLocationsCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteGameServerGroupCommand}
   */
  deleteGameServerGroup(
    args: DeleteGameServerGroupCommandInput,
    options?: GameLiftRequestOptions
  ): Promise<DeleteGameServerGroupCommandOutput>;
  deleteGameServerGroup(
    args: DeleteGameServerGroupCommandInput,
    cb: (err: any, data?: DeleteGameServerGroupCommandOutput) => void
  ): void;
  deleteGameServerGroup(
    args: DeleteGameServerGroupCommandInput,
    options: GameLiftRequestOptions,
    cb: (err: any, data?: DeleteGameServerGroupCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteGameSessionQueueCommand}
   */
  deleteGameSessionQueue(
    args: DeleteGameSessionQueueCommandInput,
    options?: GameLiftRequestOptions
  ): Promise<DeleteGameSessionQueueCommandOutput>;
  deleteGameSessionQueue(
    args: DeleteGameSessionQueueCommandInput,
    cb: (err: any, data?: DeleteGameSessionQueueCommandOutput) => void
  ): void;
  deleteGameSessionQueue(
    args: DeleteGameSessionQueueCommandInput,
    options: GameLiftRequestOptions,
    cb: (err: any, data?: DeleteGameSessionQueueCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteLocationCommand}
   */
  deleteLocation(
    args: DeleteLocationCommandInput,
    options?: GameLiftRequestOptions
  ): Promise<DeleteLocationCommandOutput>;
  deleteLocation(
    args: DeleteLocationCommandInput,
    cb: (err: any, data?: DeleteLocationCommandOutput) => void
  ): void;
  deleteLocation(
    args: DeleteLocationCommandInput,
    options: GameLiftRequestOptions,
    cb: (err: any, data?: DeleteLocationCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteMatchmakingConfigurationCommand}
   */
  deleteMatchmakingConfiguration(
    args: DeleteMatchmakingConfigurationCommandInput,
    options?: GameLiftRequestOptions
  ): Promise<DeleteMatchmakingConfigurationCommandOutput>;
  deleteMatchmakingConfiguration(
    args: DeleteMatchmakingConfigurationCommandInput,
    cb: (err: any, data?: DeleteMatchmakingConfigurationCommandOutput) => void
  ): void;
  deleteMatchmakingConfiguration(
    args: DeleteMatchmakingConfigurationCommandInput,
    options: GameLiftRequestOptions,
    cb: (err: any, data?: DeleteMatchmakingConfigurationCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteMatchmakingRuleSetCommand}
   */
  deleteMatchmakingRuleSet(
    args: DeleteMatchmakingRuleSetCommandInput,
    options?: GameLiftRequestOptions
  ): Promise<DeleteMatchmakingRuleSetCommandOutput>;
  deleteMatchmakingRuleSet(
    args: DeleteMatchmakingRuleSetCommandInput,
    cb: (err: any, data?: DeleteMatchmakingRuleSetCommandOutput) => void
  ): void;
  deleteMatchmakingRuleSet(
    args: DeleteMatchmakingRuleSetCommandInput,
    options: GameLiftRequestOptions,
    cb: (err: any, data?: DeleteMatchmakingRuleSetCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteScalingPolicyCommand}
   */
  deleteScalingPolicy(
    args: DeleteScalingPolicyCommandInput,
    options?: GameLiftRequestOptions
  ): Promise<DeleteScalingPolicyCommandOutput>;
  deleteScalingPolicy(
    args: DeleteScalingPolicyCommandInput,
    cb: (err: any, data?: DeleteScalingPolicyCommandOutput) => void
  ): void;
  deleteScalingPolicy(
    args: DeleteScalingPolicyCommandInput,
    options: GameLiftRequestOptions,
    cb: (err: any, data?: DeleteScalingPolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteScriptCommand}
   */
  deleteScript(
    args: DeleteScriptCommandInput,
    options?: GameLiftRequestOptions
  ): Promise<DeleteScriptCommandOutput>;
  deleteScript(
    args: DeleteScriptCommandInput,
    cb: (err: any, data?: DeleteScriptCommandOutput) => void
  ): void;
  deleteScript(
    args: DeleteScriptCommandInput,
    options: GameLiftRequestOptions,
    cb: (err: any, data?: DeleteScriptCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteVpcPeeringAuthorizationCommand}
   */
  deleteVpcPeeringAuthorization(
    args: DeleteVpcPeeringAuthorizationCommandInput,
    options?: GameLiftRequestOptions
  ): Promise<DeleteVpcPeeringAuthorizationCommandOutput>;
  deleteVpcPeeringAuthorization(
    args: DeleteVpcPeeringAuthorizationCommandInput,
    cb: (err: any, data?: DeleteVpcPeeringAuthorizationCommandOutput) => void
  ): void;
  deleteVpcPeeringAuthorization(
    args: DeleteVpcPeeringAuthorizationCommandInput,
    options: GameLiftRequestOptions,
    cb: (err: any, data?: DeleteVpcPeeringAuthorizationCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteVpcPeeringConnectionCommand}
   */
  deleteVpcPeeringConnection(
    args: DeleteVpcPeeringConnectionCommandInput,
    options?: GameLiftRequestOptions
  ): Promise<DeleteVpcPeeringConnectionCommandOutput>;
  deleteVpcPeeringConnection(
    args: DeleteVpcPeeringConnectionCommandInput,
    cb: (err: any, data?: DeleteVpcPeeringConnectionCommandOutput) => void
  ): void;
  deleteVpcPeeringConnection(
    args: DeleteVpcPeeringConnectionCommandInput,
    options: GameLiftRequestOptions,
    cb: (err: any, data?: DeleteVpcPeeringConnectionCommandOutput) => void
  ): void;

  /**
   * @see {@link DeregisterComputeCommand}
   */
  deregisterCompute(
    args: DeregisterComputeCommandInput,
    options?: GameLiftRequestOptions
  ): Promise<DeregisterComputeCommandOutput>;
  deregisterCompute(
    args: DeregisterComputeCommandInput,
    cb: (err: any, data?: DeregisterComputeCommandOutput) => void
  ): void;
  deregisterCompute(
    args: DeregisterComputeCommandInput,
    options: GameLiftRequestOptions,
    cb: (err: any, data?: DeregisterComputeCommandOutput) => void
  ): void;

  /**
   * @see {@link DeregisterGameServerCommand}
   */
  deregisterGameServer(
    args: DeregisterGameServerCommandInput,
    options?: GameLiftRequestOptions
  ): Promise<DeregisterGameServerCommandOutput>;
  deregisterGameServer(
    args: DeregisterGameServerCommandInput,
    cb: (err: any, data?: DeregisterGameServerCommandOutput) => void
  ): void;
  deregisterGameServer(
    args: DeregisterGameServerCommandInput,
    options: GameLiftRequestOptions,
    cb: (err: any, data?: DeregisterGameServerCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeAliasCommand}
   */
  describeAlias(
    args: DescribeAliasCommandInput,
    options?: GameLiftRequestOptions
  ): Promise<DescribeAliasCommandOutput>;
  describeAlias(
    args: DescribeAliasCommandInput,
    cb: (err: any, data?: DescribeAliasCommandOutput) => void
  ): void;
  describeAlias(
    args: DescribeAliasCommandInput,
    options: GameLiftRequestOptions,
    cb: (err: any, data?: DescribeAliasCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeBuildCommand}
   */
  describeBuild(
    args: DescribeBuildCommandInput,
    options?: GameLiftRequestOptions
  ): Promise<DescribeBuildCommandOutput>;
  describeBuild(
    args: DescribeBuildCommandInput,
    cb: (err: any, data?: DescribeBuildCommandOutput) => void
  ): void;
  describeBuild(
    args: DescribeBuildCommandInput,
    options: GameLiftRequestOptions,
    cb: (err: any, data?: DescribeBuildCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeComputeCommand}
   */
  describeCompute(
    args: DescribeComputeCommandInput,
    options?: GameLiftRequestOptions
  ): Promise<DescribeComputeCommandOutput>;
  describeCompute(
    args: DescribeComputeCommandInput,
    cb: (err: any, data?: DescribeComputeCommandOutput) => void
  ): void;
  describeCompute(
    args: DescribeComputeCommandInput,
    options: GameLiftRequestOptions,
    cb: (err: any, data?: DescribeComputeCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeContainerFleetCommand}
   */
  describeContainerFleet(
    args: DescribeContainerFleetCommandInput,
    options?: GameLiftRequestOptions
  ): Promise<DescribeContainerFleetCommandOutput>;
  describeContainerFleet(
    args: DescribeContainerFleetCommandInput,
    cb: (err: any, data?: DescribeContainerFleetCommandOutput) => void
  ): void;
  describeContainerFleet(
    args: DescribeContainerFleetCommandInput,
    options: GameLiftRequestOptions,
    cb: (err: any, data?: DescribeContainerFleetCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeContainerGroupDefinitionCommand}
   */
  describeContainerGroupDefinition(
    args: DescribeContainerGroupDefinitionCommandInput,
    options?: GameLiftRequestOptions
  ): Promise<DescribeContainerGroupDefinitionCommandOutput>;
  describeContainerGroupDefinition(
    args: DescribeContainerGroupDefinitionCommandInput,
    cb: (err: any, data?: DescribeContainerGroupDefinitionCommandOutput) => void
  ): void;
  describeContainerGroupDefinition(
    args: DescribeContainerGroupDefinitionCommandInput,
    options: GameLiftRequestOptions,
    cb: (err: any, data?: DescribeContainerGroupDefinitionCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeContainerGroupPortMappingsCommand}
   */
  describeContainerGroupPortMappings(
    args: DescribeContainerGroupPortMappingsCommandInput,
    options?: GameLiftRequestOptions
  ): Promise<DescribeContainerGroupPortMappingsCommandOutput>;
  describeContainerGroupPortMappings(
    args: DescribeContainerGroupPortMappingsCommandInput,
    cb: (err: any, data?: DescribeContainerGroupPortMappingsCommandOutput) => void
  ): void;
  describeContainerGroupPortMappings(
    args: DescribeContainerGroupPortMappingsCommandInput,
    options: GameLiftRequestOptions,
    cb: (err: any, data?: DescribeContainerGroupPortMappingsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeEC2InstanceLimitsCommand}
   */
  describeEC2InstanceLimits(): Promise<DescribeEC2InstanceLimitsCommandOutput>;
  describeEC2InstanceLimits(
    args: DescribeEC2InstanceLimitsCommandInput,
    options?: GameLiftRequestOptions
  ): Promise<DescribeEC2InstanceLimitsCommandOutput>;
  describeEC2InstanceLimits(
    args: DescribeEC2InstanceLimitsCommandInput,
    cb: (err: any, data?: DescribeEC2InstanceLimitsCommandOutput) => void
  ): void;
  describeEC2InstanceLimits(
    args: DescribeEC2InstanceLimitsCommandInput,
    options: GameLiftRequestOptions,
    cb: (err: any, data?: DescribeEC2InstanceLimitsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeFleetAttributesCommand}
   */
  describeFleetAttributes(): Promise<DescribeFleetAttributesCommandOutput>;
  describeFleetAttributes(
    args: DescribeFleetAttributesCommandInput,
    options?: GameLiftRequestOptions
  ): Promise<DescribeFleetAttributesCommandOutput>;
  describeFleetAttributes(
    args: DescribeFleetAttributesCommandInput,
    cb: (err: any, data?: DescribeFleetAttributesCommandOutput) => void
  ): void;
  describeFleetAttributes(
    args: DescribeFleetAttributesCommandInput,
    options: GameLiftRequestOptions,
    cb: (err: any, data?: DescribeFleetAttributesCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeFleetCapacityCommand}
   */
  describeFleetCapacity(): Promise<DescribeFleetCapacityCommandOutput>;
  describeFleetCapacity(
    args: DescribeFleetCapacityCommandInput,
    options?: GameLiftRequestOptions
  ): Promise<DescribeFleetCapacityCommandOutput>;
  describeFleetCapacity(
    args: DescribeFleetCapacityCommandInput,
    cb: (err: any, data?: DescribeFleetCapacityCommandOutput) => void
  ): void;
  describeFleetCapacity(
    args: DescribeFleetCapacityCommandInput,
    options: GameLiftRequestOptions,
    cb: (err: any, data?: DescribeFleetCapacityCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeFleetDeploymentCommand}
   */
  describeFleetDeployment(
    args: DescribeFleetDeploymentCommandInput,
    options?: GameLiftRequestOptions
  ): Promise<DescribeFleetDeploymentCommandOutput>;
  describeFleetDeployment(
    args: DescribeFleetDeploymentCommandInput,
    cb: (err: any, data?: DescribeFleetDeploymentCommandOutput) => void
  ): void;
  describeFleetDeployment(
    args: DescribeFleetDeploymentCommandInput,
    options: GameLiftRequestOptions,
    cb: (err: any, data?: DescribeFleetDeploymentCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeFleetEventsCommand}
   */
  describeFleetEvents(
    args: DescribeFleetEventsCommandInput,
    options?: GameLiftRequestOptions
  ): Promise<DescribeFleetEventsCommandOutput>;
  describeFleetEvents(
    args: DescribeFleetEventsCommandInput,
    cb: (err: any, data?: DescribeFleetEventsCommandOutput) => void
  ): void;
  describeFleetEvents(
    args: DescribeFleetEventsCommandInput,
    options: GameLiftRequestOptions,
    cb: (err: any, data?: DescribeFleetEventsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeFleetLocationAttributesCommand}
   */
  describeFleetLocationAttributes(
    args: DescribeFleetLocationAttributesCommandInput,
    options?: GameLiftRequestOptions
  ): Promise<DescribeFleetLocationAttributesCommandOutput>;
  describeFleetLocationAttributes(
    args: DescribeFleetLocationAttributesCommandInput,
    cb: (err: any, data?: DescribeFleetLocationAttributesCommandOutput) => void
  ): void;
  describeFleetLocationAttributes(
    args: DescribeFleetLocationAttributesCommandInput,
    options: GameLiftRequestOptions,
    cb: (err: any, data?: DescribeFleetLocationAttributesCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeFleetLocationCapacityCommand}
   */
  describeFleetLocationCapacity(
    args: DescribeFleetLocationCapacityCommandInput,
    options?: GameLiftRequestOptions
  ): Promise<DescribeFleetLocationCapacityCommandOutput>;
  describeFleetLocationCapacity(
    args: DescribeFleetLocationCapacityCommandInput,
    cb: (err: any, data?: DescribeFleetLocationCapacityCommandOutput) => void
  ): void;
  describeFleetLocationCapacity(
    args: DescribeFleetLocationCapacityCommandInput,
    options: GameLiftRequestOptions,
    cb: (err: any, data?: DescribeFleetLocationCapacityCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeFleetLocationUtilizationCommand}
   */
  describeFleetLocationUtilization(
    args: DescribeFleetLocationUtilizationCommandInput,
    options?: GameLiftRequestOptions
  ): Promise<DescribeFleetLocationUtilizationCommandOutput>;
  describeFleetLocationUtilization(
    args: DescribeFleetLocationUtilizationCommandInput,
    cb: (err: any, data?: DescribeFleetLocationUtilizationCommandOutput) => void
  ): void;
  describeFleetLocationUtilization(
    args: DescribeFleetLocationUtilizationCommandInput,
    options: GameLiftRequestOptions,
    cb: (err: any, data?: DescribeFleetLocationUtilizationCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeFleetPortSettingsCommand}
   */
  describeFleetPortSettings(
    args: DescribeFleetPortSettingsCommandInput,
    options?: GameLiftRequestOptions
  ): Promise<DescribeFleetPortSettingsCommandOutput>;
  describeFleetPortSettings(
    args: DescribeFleetPortSettingsCommandInput,
    cb: (err: any, data?: DescribeFleetPortSettingsCommandOutput) => void
  ): void;
  describeFleetPortSettings(
    args: DescribeFleetPortSettingsCommandInput,
    options: GameLiftRequestOptions,
    cb: (err: any, data?: DescribeFleetPortSettingsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeFleetUtilizationCommand}
   */
  describeFleetUtilization(): Promise<DescribeFleetUtilizationCommandOutput>;
  describeFleetUtilization(
    args: DescribeFleetUtilizationCommandInput,
    options?: GameLiftRequestOptions
  ): Promise<DescribeFleetUtilizationCommandOutput>;
  describeFleetUtilization(
    args: DescribeFleetUtilizationCommandInput,
    cb: (err: any, data?: DescribeFleetUtilizationCommandOutput) => void
  ): void;
  describeFleetUtilization(
    args: DescribeFleetUtilizationCommandInput,
    options: GameLiftRequestOptions,
    cb: (err: any, data?: DescribeFleetUtilizationCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeGameServerCommand}
   */
  describeGameServer(
    args: DescribeGameServerCommandInput,
    options?: GameLiftRequestOptions
  ): Promise<DescribeGameServerCommandOutput>;
  describeGameServer(
    args: DescribeGameServerCommandInput,
    cb: (err: any, data?: DescribeGameServerCommandOutput) => void
  ): void;
  describeGameServer(
    args: DescribeGameServerCommandInput,
    options: GameLiftRequestOptions,
    cb: (err: any, data?: DescribeGameServerCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeGameServerGroupCommand}
   */
  describeGameServerGroup(
    args: DescribeGameServerGroupCommandInput,
    options?: GameLiftRequestOptions
  ): Promise<DescribeGameServerGroupCommandOutput>;
  describeGameServerGroup(
    args: DescribeGameServerGroupCommandInput,
    cb: (err: any, data?: DescribeGameServerGroupCommandOutput) => void
  ): void;
  describeGameServerGroup(
    args: DescribeGameServerGroupCommandInput,
    options: GameLiftRequestOptions,
    cb: (err: any, data?: DescribeGameServerGroupCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeGameServerInstancesCommand}
   */
  describeGameServerInstances(
    args: DescribeGameServerInstancesCommandInput,
    options?: GameLiftRequestOptions
  ): Promise<DescribeGameServerInstancesCommandOutput>;
  describeGameServerInstances(
    args: DescribeGameServerInstancesCommandInput,
    cb: (err: any, data?: DescribeGameServerInstancesCommandOutput) => void
  ): void;
  describeGameServerInstances(
    args: DescribeGameServerInstancesCommandInput,
    options: GameLiftRequestOptions,
    cb: (err: any, data?: DescribeGameServerInstancesCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeGameSessionDetailsCommand}
   */
  describeGameSessionDetails(): Promise<DescribeGameSessionDetailsCommandOutput>;
  describeGameSessionDetails(
    args: DescribeGameSessionDetailsCommandInput,
    options?: GameLiftRequestOptions
  ): Promise<DescribeGameSessionDetailsCommandOutput>;
  describeGameSessionDetails(
    args: DescribeGameSessionDetailsCommandInput,
    cb: (err: any, data?: DescribeGameSessionDetailsCommandOutput) => void
  ): void;
  describeGameSessionDetails(
    args: DescribeGameSessionDetailsCommandInput,
    options: GameLiftRequestOptions,
    cb: (err: any, data?: DescribeGameSessionDetailsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeGameSessionPlacementCommand}
   */
  describeGameSessionPlacement(
    args: DescribeGameSessionPlacementCommandInput,
    options?: GameLiftRequestOptions
  ): Promise<DescribeGameSessionPlacementCommandOutput>;
  describeGameSessionPlacement(
    args: DescribeGameSessionPlacementCommandInput,
    cb: (err: any, data?: DescribeGameSessionPlacementCommandOutput) => void
  ): void;
  describeGameSessionPlacement(
    args: DescribeGameSessionPlacementCommandInput,
    options: GameLiftRequestOptions,
    cb: (err: any, data?: DescribeGameSessionPlacementCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeGameSessionQueuesCommand}
   */
  describeGameSessionQueues(): Promise<DescribeGameSessionQueuesCommandOutput>;
  describeGameSessionQueues(
    args: DescribeGameSessionQueuesCommandInput,
    options?: GameLiftRequestOptions
  ): Promise<DescribeGameSessionQueuesCommandOutput>;
  describeGameSessionQueues(
    args: DescribeGameSessionQueuesCommandInput,
    cb: (err: any, data?: DescribeGameSessionQueuesCommandOutput) => void
  ): void;
  describeGameSessionQueues(
    args: DescribeGameSessionQueuesCommandInput,
    options: GameLiftRequestOptions,
    cb: (err: any, data?: DescribeGameSessionQueuesCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeGameSessionsCommand}
   */
  describeGameSessions(): Promise<DescribeGameSessionsCommandOutput>;
  describeGameSessions(
    args: DescribeGameSessionsCommandInput,
    options?: GameLiftRequestOptions
  ): Promise<DescribeGameSessionsCommandOutput>;
  describeGameSessions(
    args: DescribeGameSessionsCommandInput,
    cb: (err: any, data?: DescribeGameSessionsCommandOutput) => void
  ): void;
  describeGameSessions(
    args: DescribeGameSessionsCommandInput,
    options: GameLiftRequestOptions,
    cb: (err: any, data?: DescribeGameSessionsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeInstancesCommand}
   */
  describeInstances(
    args: DescribeInstancesCommandInput,
    options?: GameLiftRequestOptions
  ): Promise<DescribeInstancesCommandOutput>;
  describeInstances(
    args: DescribeInstancesCommandInput,
    cb: (err: any, data?: DescribeInstancesCommandOutput) => void
  ): void;
  describeInstances(
    args: DescribeInstancesCommandInput,
    options: GameLiftRequestOptions,
    cb: (err: any, data?: DescribeInstancesCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeMatchmakingCommand}
   */
  describeMatchmaking(
    args: DescribeMatchmakingCommandInput,
    options?: GameLiftRequestOptions
  ): Promise<DescribeMatchmakingCommandOutput>;
  describeMatchmaking(
    args: DescribeMatchmakingCommandInput,
    cb: (err: any, data?: DescribeMatchmakingCommandOutput) => void
  ): void;
  describeMatchmaking(
    args: DescribeMatchmakingCommandInput,
    options: GameLiftRequestOptions,
    cb: (err: any, data?: DescribeMatchmakingCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeMatchmakingConfigurationsCommand}
   */
  describeMatchmakingConfigurations(): Promise<DescribeMatchmakingConfigurationsCommandOutput>;
  describeMatchmakingConfigurations(
    args: DescribeMatchmakingConfigurationsCommandInput,
    options?: GameLiftRequestOptions
  ): Promise<DescribeMatchmakingConfigurationsCommandOutput>;
  describeMatchmakingConfigurations(
    args: DescribeMatchmakingConfigurationsCommandInput,
    cb: (err: any, data?: DescribeMatchmakingConfigurationsCommandOutput) => void
  ): void;
  describeMatchmakingConfigurations(
    args: DescribeMatchmakingConfigurationsCommandInput,
    options: GameLiftRequestOptions,
    cb: (err: any, data?: DescribeMatchmakingConfigurationsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeMatchmakingRuleSetsCommand}
   */
  describeMatchmakingRuleSets(): Promise<DescribeMatchmakingRuleSetsCommandOutput>;
  describeMatchmakingRuleSets(
    args: DescribeMatchmakingRuleSetsCommandInput,
    options?: GameLiftRequestOptions
  ): Promise<DescribeMatchmakingRuleSetsCommandOutput>;
  describeMatchmakingRuleSets(
    args: DescribeMatchmakingRuleSetsCommandInput,
    cb: (err: any, data?: DescribeMatchmakingRuleSetsCommandOutput) => void
  ): void;
  describeMatchmakingRuleSets(
    args: DescribeMatchmakingRuleSetsCommandInput,
    options: GameLiftRequestOptions,
    cb: (err: any, data?: DescribeMatchmakingRuleSetsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribePlayerSessionsCommand}
   */
  describePlayerSessions(): Promise<DescribePlayerSessionsCommandOutput>;
  describePlayerSessions(
    args: DescribePlayerSessionsCommandInput,
    options?: GameLiftRequestOptions
  ): Promise<DescribePlayerSessionsCommandOutput>;
  describePlayerSessions(
    args: DescribePlayerSessionsCommandInput,
    cb: (err: any, data?: DescribePlayerSessionsCommandOutput) => void
  ): void;
  describePlayerSessions(
    args: DescribePlayerSessionsCommandInput,
    options: GameLiftRequestOptions,
    cb: (err: any, data?: DescribePlayerSessionsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeRuntimeConfigurationCommand}
   */
  describeRuntimeConfiguration(
    args: DescribeRuntimeConfigurationCommandInput,
    options?: GameLiftRequestOptions
  ): Promise<DescribeRuntimeConfigurationCommandOutput>;
  describeRuntimeConfiguration(
    args: DescribeRuntimeConfigurationCommandInput,
    cb: (err: any, data?: DescribeRuntimeConfigurationCommandOutput) => void
  ): void;
  describeRuntimeConfiguration(
    args: DescribeRuntimeConfigurationCommandInput,
    options: GameLiftRequestOptions,
    cb: (err: any, data?: DescribeRuntimeConfigurationCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeScalingPoliciesCommand}
   */
  describeScalingPolicies(
    args: DescribeScalingPoliciesCommandInput,
    options?: GameLiftRequestOptions
  ): Promise<DescribeScalingPoliciesCommandOutput>;
  describeScalingPolicies(
    args: DescribeScalingPoliciesCommandInput,
    cb: (err: any, data?: DescribeScalingPoliciesCommandOutput) => void
  ): void;
  describeScalingPolicies(
    args: DescribeScalingPoliciesCommandInput,
    options: GameLiftRequestOptions,
    cb: (err: any, data?: DescribeScalingPoliciesCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeScriptCommand}
   */
  describeScript(
    args: DescribeScriptCommandInput,
    options?: GameLiftRequestOptions
  ): Promise<DescribeScriptCommandOutput>;
  describeScript(
    args: DescribeScriptCommandInput,
    cb: (err: any, data?: DescribeScriptCommandOutput) => void
  ): void;
  describeScript(
    args: DescribeScriptCommandInput,
    options: GameLiftRequestOptions,
    cb: (err: any, data?: DescribeScriptCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeVpcPeeringAuthorizationsCommand}
   */
  describeVpcPeeringAuthorizations(): Promise<DescribeVpcPeeringAuthorizationsCommandOutput>;
  describeVpcPeeringAuthorizations(
    args: DescribeVpcPeeringAuthorizationsCommandInput,
    options?: GameLiftRequestOptions
  ): Promise<DescribeVpcPeeringAuthorizationsCommandOutput>;
  describeVpcPeeringAuthorizations(
    args: DescribeVpcPeeringAuthorizationsCommandInput,
    cb: (err: any, data?: DescribeVpcPeeringAuthorizationsCommandOutput) => void
  ): void;
  describeVpcPeeringAuthorizations(
    args: DescribeVpcPeeringAuthorizationsCommandInput,
    options: GameLiftRequestOptions,
    cb: (err: any, data?: DescribeVpcPeeringAuthorizationsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeVpcPeeringConnectionsCommand}
   */
  describeVpcPeeringConnections(): Promise<DescribeVpcPeeringConnectionsCommandOutput>;
  describeVpcPeeringConnections(
    args: DescribeVpcPeeringConnectionsCommandInput,
    options?: GameLiftRequestOptions
  ): Promise<DescribeVpcPeeringConnectionsCommandOutput>;
  describeVpcPeeringConnections(
    args: DescribeVpcPeeringConnectionsCommandInput,
    cb: (err: any, data?: DescribeVpcPeeringConnectionsCommandOutput) => void
  ): void;
  describeVpcPeeringConnections(
    args: DescribeVpcPeeringConnectionsCommandInput,
    options: GameLiftRequestOptions,
    cb: (err: any, data?: DescribeVpcPeeringConnectionsCommandOutput) => void
  ): void;

  /**
   * @see {@link GetComputeAccessCommand}
   */
  getComputeAccess(
    args: GetComputeAccessCommandInput,
    options?: GameLiftRequestOptions
  ): Promise<GetComputeAccessCommandOutput>;
  getComputeAccess(
    args: GetComputeAccessCommandInput,
    cb: (err: any, data?: GetComputeAccessCommandOutput) => void
  ): void;
  getComputeAccess(
    args: GetComputeAccessCommandInput,
    options: GameLiftRequestOptions,
    cb: (err: any, data?: GetComputeAccessCommandOutput) => void
  ): void;

  /**
   * @see {@link GetComputeAuthTokenCommand}
   */
  getComputeAuthToken(
    args: GetComputeAuthTokenCommandInput,
    options?: GameLiftRequestOptions
  ): Promise<GetComputeAuthTokenCommandOutput>;
  getComputeAuthToken(
    args: GetComputeAuthTokenCommandInput,
    cb: (err: any, data?: GetComputeAuthTokenCommandOutput) => void
  ): void;
  getComputeAuthToken(
    args: GetComputeAuthTokenCommandInput,
    options: GameLiftRequestOptions,
    cb: (err: any, data?: GetComputeAuthTokenCommandOutput) => void
  ): void;

  /**
   * @see {@link GetGameSessionLogUrlCommand}
   */
  getGameSessionLogUrl(
    args: GetGameSessionLogUrlCommandInput,
    options?: GameLiftRequestOptions
  ): Promise<GetGameSessionLogUrlCommandOutput>;
  getGameSessionLogUrl(
    args: GetGameSessionLogUrlCommandInput,
    cb: (err: any, data?: GetGameSessionLogUrlCommandOutput) => void
  ): void;
  getGameSessionLogUrl(
    args: GetGameSessionLogUrlCommandInput,
    options: GameLiftRequestOptions,
    cb: (err: any, data?: GetGameSessionLogUrlCommandOutput) => void
  ): void;

  /**
   * @see {@link GetInstanceAccessCommand}
   */
  getInstanceAccess(
    args: GetInstanceAccessCommandInput,
    options?: GameLiftRequestOptions
  ): Promise<GetInstanceAccessCommandOutput>;
  getInstanceAccess(
    args: GetInstanceAccessCommandInput,
    cb: (err: any, data?: GetInstanceAccessCommandOutput) => void
  ): void;
  getInstanceAccess(
    args: GetInstanceAccessCommandInput,
    options: GameLiftRequestOptions,
    cb: (err: any, data?: GetInstanceAccessCommandOutput) => void
  ): void;

  /**
   * @see {@link GetPlayerConnectionDetailsCommand}
   */
  getPlayerConnectionDetails(
    args: GetPlayerConnectionDetailsCommandInput,
    options?: GameLiftRequestOptions
  ): Promise<GetPlayerConnectionDetailsCommandOutput>;
  getPlayerConnectionDetails(
    args: GetPlayerConnectionDetailsCommandInput,
    cb: (err: any, data?: GetPlayerConnectionDetailsCommandOutput) => void
  ): void;
  getPlayerConnectionDetails(
    args: GetPlayerConnectionDetailsCommandInput,
    options: GameLiftRequestOptions,
    cb: (err: any, data?: GetPlayerConnectionDetailsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListAliasesCommand}
   */
  listAliases(): Promise<ListAliasesCommandOutput>;
  listAliases(
    args: ListAliasesCommandInput,
    options?: GameLiftRequestOptions
  ): Promise<ListAliasesCommandOutput>;
  listAliases(
    args: ListAliasesCommandInput,
    cb: (err: any, data?: ListAliasesCommandOutput) => void
  ): void;
  listAliases(
    args: ListAliasesCommandInput,
    options: GameLiftRequestOptions,
    cb: (err: any, data?: ListAliasesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListBuildsCommand}
   */
  listBuilds(): Promise<ListBuildsCommandOutput>;
  listBuilds(
    args: ListBuildsCommandInput,
    options?: GameLiftRequestOptions
  ): Promise<ListBuildsCommandOutput>;
  listBuilds(
    args: ListBuildsCommandInput,
    cb: (err: any, data?: ListBuildsCommandOutput) => void
  ): void;
  listBuilds(
    args: ListBuildsCommandInput,
    options: GameLiftRequestOptions,
    cb: (err: any, data?: ListBuildsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListComputeCommand}
   */
  listCompute(
    args: ListComputeCommandInput,
    options?: GameLiftRequestOptions
  ): Promise<ListComputeCommandOutput>;
  listCompute(
    args: ListComputeCommandInput,
    cb: (err: any, data?: ListComputeCommandOutput) => void
  ): void;
  listCompute(
    args: ListComputeCommandInput,
    options: GameLiftRequestOptions,
    cb: (err: any, data?: ListComputeCommandOutput) => void
  ): void;

  /**
   * @see {@link ListContainerFleetsCommand}
   */
  listContainerFleets(): Promise<ListContainerFleetsCommandOutput>;
  listContainerFleets(
    args: ListContainerFleetsCommandInput,
    options?: GameLiftRequestOptions
  ): Promise<ListContainerFleetsCommandOutput>;
  listContainerFleets(
    args: ListContainerFleetsCommandInput,
    cb: (err: any, data?: ListContainerFleetsCommandOutput) => void
  ): void;
  listContainerFleets(
    args: ListContainerFleetsCommandInput,
    options: GameLiftRequestOptions,
    cb: (err: any, data?: ListContainerFleetsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListContainerGroupDefinitionsCommand}
   */
  listContainerGroupDefinitions(): Promise<ListContainerGroupDefinitionsCommandOutput>;
  listContainerGroupDefinitions(
    args: ListContainerGroupDefinitionsCommandInput,
    options?: GameLiftRequestOptions
  ): Promise<ListContainerGroupDefinitionsCommandOutput>;
  listContainerGroupDefinitions(
    args: ListContainerGroupDefinitionsCommandInput,
    cb: (err: any, data?: ListContainerGroupDefinitionsCommandOutput) => void
  ): void;
  listContainerGroupDefinitions(
    args: ListContainerGroupDefinitionsCommandInput,
    options: GameLiftRequestOptions,
    cb: (err: any, data?: ListContainerGroupDefinitionsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListContainerGroupDefinitionVersionsCommand}
   */
  listContainerGroupDefinitionVersions(
    args: ListContainerGroupDefinitionVersionsCommandInput,
    options?: GameLiftRequestOptions
  ): Promise<ListContainerGroupDefinitionVersionsCommandOutput>;
  listContainerGroupDefinitionVersions(
    args: ListContainerGroupDefinitionVersionsCommandInput,
    cb: (err: any, data?: ListContainerGroupDefinitionVersionsCommandOutput) => void
  ): void;
  listContainerGroupDefinitionVersions(
    args: ListContainerGroupDefinitionVersionsCommandInput,
    options: GameLiftRequestOptions,
    cb: (err: any, data?: ListContainerGroupDefinitionVersionsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListFleetDeploymentsCommand}
   */
  listFleetDeployments(): Promise<ListFleetDeploymentsCommandOutput>;
  listFleetDeployments(
    args: ListFleetDeploymentsCommandInput,
    options?: GameLiftRequestOptions
  ): Promise<ListFleetDeploymentsCommandOutput>;
  listFleetDeployments(
    args: ListFleetDeploymentsCommandInput,
    cb: (err: any, data?: ListFleetDeploymentsCommandOutput) => void
  ): void;
  listFleetDeployments(
    args: ListFleetDeploymentsCommandInput,
    options: GameLiftRequestOptions,
    cb: (err: any, data?: ListFleetDeploymentsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListFleetsCommand}
   */
  listFleets(): Promise<ListFleetsCommandOutput>;
  listFleets(
    args: ListFleetsCommandInput,
    options?: GameLiftRequestOptions
  ): Promise<ListFleetsCommandOutput>;
  listFleets(
    args: ListFleetsCommandInput,
    cb: (err: any, data?: ListFleetsCommandOutput) => void
  ): void;
  listFleets(
    args: ListFleetsCommandInput,
    options: GameLiftRequestOptions,
    cb: (err: any, data?: ListFleetsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListGameServerGroupsCommand}
   */
  listGameServerGroups(): Promise<ListGameServerGroupsCommandOutput>;
  listGameServerGroups(
    args: ListGameServerGroupsCommandInput,
    options?: GameLiftRequestOptions
  ): Promise<ListGameServerGroupsCommandOutput>;
  listGameServerGroups(
    args: ListGameServerGroupsCommandInput,
    cb: (err: any, data?: ListGameServerGroupsCommandOutput) => void
  ): void;
  listGameServerGroups(
    args: ListGameServerGroupsCommandInput,
    options: GameLiftRequestOptions,
    cb: (err: any, data?: ListGameServerGroupsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListGameServersCommand}
   */
  listGameServers(
    args: ListGameServersCommandInput,
    options?: GameLiftRequestOptions
  ): Promise<ListGameServersCommandOutput>;
  listGameServers(
    args: ListGameServersCommandInput,
    cb: (err: any, data?: ListGameServersCommandOutput) => void
  ): void;
  listGameServers(
    args: ListGameServersCommandInput,
    options: GameLiftRequestOptions,
    cb: (err: any, data?: ListGameServersCommandOutput) => void
  ): void;

  /**
   * @see {@link ListLocationsCommand}
   */
  listLocations(): Promise<ListLocationsCommandOutput>;
  listLocations(
    args: ListLocationsCommandInput,
    options?: GameLiftRequestOptions
  ): Promise<ListLocationsCommandOutput>;
  listLocations(
    args: ListLocationsCommandInput,
    cb: (err: any, data?: ListLocationsCommandOutput) => void
  ): void;
  listLocations(
    args: ListLocationsCommandInput,
    options: GameLiftRequestOptions,
    cb: (err: any, data?: ListLocationsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListScriptsCommand}
   */
  listScripts(): Promise<ListScriptsCommandOutput>;
  listScripts(
    args: ListScriptsCommandInput,
    options?: GameLiftRequestOptions
  ): Promise<ListScriptsCommandOutput>;
  listScripts(
    args: ListScriptsCommandInput,
    cb: (err: any, data?: ListScriptsCommandOutput) => void
  ): void;
  listScripts(
    args: ListScriptsCommandInput,
    options: GameLiftRequestOptions,
    cb: (err: any, data?: ListScriptsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListTagsForResourceCommand}
   */
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    options?: GameLiftRequestOptions
  ): Promise<ListTagsForResourceCommandOutput>;
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    cb: (err: any, data?: ListTagsForResourceCommandOutput) => void
  ): void;
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    options: GameLiftRequestOptions,
    cb: (err: any, data?: ListTagsForResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link PutScalingPolicyCommand}
   */
  putScalingPolicy(
    args: PutScalingPolicyCommandInput,
    options?: GameLiftRequestOptions
  ): Promise<PutScalingPolicyCommandOutput>;
  putScalingPolicy(
    args: PutScalingPolicyCommandInput,
    cb: (err: any, data?: PutScalingPolicyCommandOutput) => void
  ): void;
  putScalingPolicy(
    args: PutScalingPolicyCommandInput,
    options: GameLiftRequestOptions,
    cb: (err: any, data?: PutScalingPolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link RegisterComputeCommand}
   */
  registerCompute(
    args: RegisterComputeCommandInput,
    options?: GameLiftRequestOptions
  ): Promise<RegisterComputeCommandOutput>;
  registerCompute(
    args: RegisterComputeCommandInput,
    cb: (err: any, data?: RegisterComputeCommandOutput) => void
  ): void;
  registerCompute(
    args: RegisterComputeCommandInput,
    options: GameLiftRequestOptions,
    cb: (err: any, data?: RegisterComputeCommandOutput) => void
  ): void;

  /**
   * @see {@link RegisterGameServerCommand}
   */
  registerGameServer(
    args: RegisterGameServerCommandInput,
    options?: GameLiftRequestOptions
  ): Promise<RegisterGameServerCommandOutput>;
  registerGameServer(
    args: RegisterGameServerCommandInput,
    cb: (err: any, data?: RegisterGameServerCommandOutput) => void
  ): void;
  registerGameServer(
    args: RegisterGameServerCommandInput,
    options: GameLiftRequestOptions,
    cb: (err: any, data?: RegisterGameServerCommandOutput) => void
  ): void;

  /**
   * @see {@link RequestUploadCredentialsCommand}
   */
  requestUploadCredentials(
    args: RequestUploadCredentialsCommandInput,
    options?: GameLiftRequestOptions
  ): Promise<RequestUploadCredentialsCommandOutput>;
  requestUploadCredentials(
    args: RequestUploadCredentialsCommandInput,
    cb: (err: any, data?: RequestUploadCredentialsCommandOutput) => void
  ): void;
  requestUploadCredentials(
    args: RequestUploadCredentialsCommandInput,
    options: GameLiftRequestOptions,
    cb: (err: any, data?: RequestUploadCredentialsCommandOutput) => void
  ): void;

  /**
   * @see {@link ResolveAliasCommand}
   */
  resolveAlias(
    args: ResolveAliasCommandInput,
    options?: GameLiftRequestOptions
  ): Promise<ResolveAliasCommandOutput>;
  resolveAlias(
    args: ResolveAliasCommandInput,
    cb: (err: any, data?: ResolveAliasCommandOutput) => void
  ): void;
  resolveAlias(
    args: ResolveAliasCommandInput,
    options: GameLiftRequestOptions,
    cb: (err: any, data?: ResolveAliasCommandOutput) => void
  ): void;

  /**
   * @see {@link ResumeGameServerGroupCommand}
   */
  resumeGameServerGroup(
    args: ResumeGameServerGroupCommandInput,
    options?: GameLiftRequestOptions
  ): Promise<ResumeGameServerGroupCommandOutput>;
  resumeGameServerGroup(
    args: ResumeGameServerGroupCommandInput,
    cb: (err: any, data?: ResumeGameServerGroupCommandOutput) => void
  ): void;
  resumeGameServerGroup(
    args: ResumeGameServerGroupCommandInput,
    options: GameLiftRequestOptions,
    cb: (err: any, data?: ResumeGameServerGroupCommandOutput) => void
  ): void;

  /**
   * @see {@link SearchGameSessionsCommand}
   */
  searchGameSessions(): Promise<SearchGameSessionsCommandOutput>;
  searchGameSessions(
    args: SearchGameSessionsCommandInput,
    options?: GameLiftRequestOptions
  ): Promise<SearchGameSessionsCommandOutput>;
  searchGameSessions(
    args: SearchGameSessionsCommandInput,
    cb: (err: any, data?: SearchGameSessionsCommandOutput) => void
  ): void;
  searchGameSessions(
    args: SearchGameSessionsCommandInput,
    options: GameLiftRequestOptions,
    cb: (err: any, data?: SearchGameSessionsCommandOutput) => void
  ): void;

  /**
   * @see {@link StartFleetActionsCommand}
   */
  startFleetActions(
    args: StartFleetActionsCommandInput,
    options?: GameLiftRequestOptions
  ): Promise<StartFleetActionsCommandOutput>;
  startFleetActions(
    args: StartFleetActionsCommandInput,
    cb: (err: any, data?: StartFleetActionsCommandOutput) => void
  ): void;
  startFleetActions(
    args: StartFleetActionsCommandInput,
    options: GameLiftRequestOptions,
    cb: (err: any, data?: StartFleetActionsCommandOutput) => void
  ): void;

  /**
   * @see {@link StartGameSessionPlacementCommand}
   */
  startGameSessionPlacement(
    args: StartGameSessionPlacementCommandInput,
    options?: GameLiftRequestOptions
  ): Promise<StartGameSessionPlacementCommandOutput>;
  startGameSessionPlacement(
    args: StartGameSessionPlacementCommandInput,
    cb: (err: any, data?: StartGameSessionPlacementCommandOutput) => void
  ): void;
  startGameSessionPlacement(
    args: StartGameSessionPlacementCommandInput,
    options: GameLiftRequestOptions,
    cb: (err: any, data?: StartGameSessionPlacementCommandOutput) => void
  ): void;

  /**
   * @see {@link StartMatchBackfillCommand}
   */
  startMatchBackfill(
    args: StartMatchBackfillCommandInput,
    options?: GameLiftRequestOptions
  ): Promise<StartMatchBackfillCommandOutput>;
  startMatchBackfill(
    args: StartMatchBackfillCommandInput,
    cb: (err: any, data?: StartMatchBackfillCommandOutput) => void
  ): void;
  startMatchBackfill(
    args: StartMatchBackfillCommandInput,
    options: GameLiftRequestOptions,
    cb: (err: any, data?: StartMatchBackfillCommandOutput) => void
  ): void;

  /**
   * @see {@link StartMatchmakingCommand}
   */
  startMatchmaking(
    args: StartMatchmakingCommandInput,
    options?: GameLiftRequestOptions
  ): Promise<StartMatchmakingCommandOutput>;
  startMatchmaking(
    args: StartMatchmakingCommandInput,
    cb: (err: any, data?: StartMatchmakingCommandOutput) => void
  ): void;
  startMatchmaking(
    args: StartMatchmakingCommandInput,
    options: GameLiftRequestOptions,
    cb: (err: any, data?: StartMatchmakingCommandOutput) => void
  ): void;

  /**
   * @see {@link StopFleetActionsCommand}
   */
  stopFleetActions(
    args: StopFleetActionsCommandInput,
    options?: GameLiftRequestOptions
  ): Promise<StopFleetActionsCommandOutput>;
  stopFleetActions(
    args: StopFleetActionsCommandInput,
    cb: (err: any, data?: StopFleetActionsCommandOutput) => void
  ): void;
  stopFleetActions(
    args: StopFleetActionsCommandInput,
    options: GameLiftRequestOptions,
    cb: (err: any, data?: StopFleetActionsCommandOutput) => void
  ): void;

  /**
   * @see {@link StopGameSessionPlacementCommand}
   */
  stopGameSessionPlacement(
    args: StopGameSessionPlacementCommandInput,
    options?: GameLiftRequestOptions
  ): Promise<StopGameSessionPlacementCommandOutput>;
  stopGameSessionPlacement(
    args: StopGameSessionPlacementCommandInput,
    cb: (err: any, data?: StopGameSessionPlacementCommandOutput) => void
  ): void;
  stopGameSessionPlacement(
    args: StopGameSessionPlacementCommandInput,
    options: GameLiftRequestOptions,
    cb: (err: any, data?: StopGameSessionPlacementCommandOutput) => void
  ): void;

  /**
   * @see {@link StopMatchmakingCommand}
   */
  stopMatchmaking(
    args: StopMatchmakingCommandInput,
    options?: GameLiftRequestOptions
  ): Promise<StopMatchmakingCommandOutput>;
  stopMatchmaking(
    args: StopMatchmakingCommandInput,
    cb: (err: any, data?: StopMatchmakingCommandOutput) => void
  ): void;
  stopMatchmaking(
    args: StopMatchmakingCommandInput,
    options: GameLiftRequestOptions,
    cb: (err: any, data?: StopMatchmakingCommandOutput) => void
  ): void;

  /**
   * @see {@link SuspendGameServerGroupCommand}
   */
  suspendGameServerGroup(
    args: SuspendGameServerGroupCommandInput,
    options?: GameLiftRequestOptions
  ): Promise<SuspendGameServerGroupCommandOutput>;
  suspendGameServerGroup(
    args: SuspendGameServerGroupCommandInput,
    cb: (err: any, data?: SuspendGameServerGroupCommandOutput) => void
  ): void;
  suspendGameServerGroup(
    args: SuspendGameServerGroupCommandInput,
    options: GameLiftRequestOptions,
    cb: (err: any, data?: SuspendGameServerGroupCommandOutput) => void
  ): void;

  /**
   * @see {@link TagResourceCommand}
   */
  tagResource(
    args: TagResourceCommandInput,
    options?: GameLiftRequestOptions
  ): Promise<TagResourceCommandOutput>;
  tagResource(
    args: TagResourceCommandInput,
    cb: (err: any, data?: TagResourceCommandOutput) => void
  ): void;
  tagResource(
    args: TagResourceCommandInput,
    options: GameLiftRequestOptions,
    cb: (err: any, data?: TagResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link TerminateGameSessionCommand}
   */
  terminateGameSession(
    args: TerminateGameSessionCommandInput,
    options?: GameLiftRequestOptions
  ): Promise<TerminateGameSessionCommandOutput>;
  terminateGameSession(
    args: TerminateGameSessionCommandInput,
    cb: (err: any, data?: TerminateGameSessionCommandOutput) => void
  ): void;
  terminateGameSession(
    args: TerminateGameSessionCommandInput,
    options: GameLiftRequestOptions,
    cb: (err: any, data?: TerminateGameSessionCommandOutput) => void
  ): void;

  /**
   * @see {@link UntagResourceCommand}
   */
  untagResource(
    args: UntagResourceCommandInput,
    options?: GameLiftRequestOptions
  ): Promise<UntagResourceCommandOutput>;
  untagResource(
    args: UntagResourceCommandInput,
    cb: (err: any, data?: UntagResourceCommandOutput) => void
  ): void;
  untagResource(
    args: UntagResourceCommandInput,
    options: GameLiftRequestOptions,
    cb: (err: any, data?: UntagResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateAliasCommand}
   */
  updateAlias(
    args: UpdateAliasCommandInput,
    options?: GameLiftRequestOptions
  ): Promise<UpdateAliasCommandOutput>;
  updateAlias(
    args: UpdateAliasCommandInput,
    cb: (err: any, data?: UpdateAliasCommandOutput) => void
  ): void;
  updateAlias(
    args: UpdateAliasCommandInput,
    options: GameLiftRequestOptions,
    cb: (err: any, data?: UpdateAliasCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateBuildCommand}
   */
  updateBuild(
    args: UpdateBuildCommandInput,
    options?: GameLiftRequestOptions
  ): Promise<UpdateBuildCommandOutput>;
  updateBuild(
    args: UpdateBuildCommandInput,
    cb: (err: any, data?: UpdateBuildCommandOutput) => void
  ): void;
  updateBuild(
    args: UpdateBuildCommandInput,
    options: GameLiftRequestOptions,
    cb: (err: any, data?: UpdateBuildCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateContainerFleetCommand}
   */
  updateContainerFleet(
    args: UpdateContainerFleetCommandInput,
    options?: GameLiftRequestOptions
  ): Promise<UpdateContainerFleetCommandOutput>;
  updateContainerFleet(
    args: UpdateContainerFleetCommandInput,
    cb: (err: any, data?: UpdateContainerFleetCommandOutput) => void
  ): void;
  updateContainerFleet(
    args: UpdateContainerFleetCommandInput,
    options: GameLiftRequestOptions,
    cb: (err: any, data?: UpdateContainerFleetCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateContainerGroupDefinitionCommand}
   */
  updateContainerGroupDefinition(
    args: UpdateContainerGroupDefinitionCommandInput,
    options?: GameLiftRequestOptions
  ): Promise<UpdateContainerGroupDefinitionCommandOutput>;
  updateContainerGroupDefinition(
    args: UpdateContainerGroupDefinitionCommandInput,
    cb: (err: any, data?: UpdateContainerGroupDefinitionCommandOutput) => void
  ): void;
  updateContainerGroupDefinition(
    args: UpdateContainerGroupDefinitionCommandInput,
    options: GameLiftRequestOptions,
    cb: (err: any, data?: UpdateContainerGroupDefinitionCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateFleetAttributesCommand}
   */
  updateFleetAttributes(
    args: UpdateFleetAttributesCommandInput,
    options?: GameLiftRequestOptions
  ): Promise<UpdateFleetAttributesCommandOutput>;
  updateFleetAttributes(
    args: UpdateFleetAttributesCommandInput,
    cb: (err: any, data?: UpdateFleetAttributesCommandOutput) => void
  ): void;
  updateFleetAttributes(
    args: UpdateFleetAttributesCommandInput,
    options: GameLiftRequestOptions,
    cb: (err: any, data?: UpdateFleetAttributesCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateFleetCapacityCommand}
   */
  updateFleetCapacity(
    args: UpdateFleetCapacityCommandInput,
    options?: GameLiftRequestOptions
  ): Promise<UpdateFleetCapacityCommandOutput>;
  updateFleetCapacity(
    args: UpdateFleetCapacityCommandInput,
    cb: (err: any, data?: UpdateFleetCapacityCommandOutput) => void
  ): void;
  updateFleetCapacity(
    args: UpdateFleetCapacityCommandInput,
    options: GameLiftRequestOptions,
    cb: (err: any, data?: UpdateFleetCapacityCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateFleetPortSettingsCommand}
   */
  updateFleetPortSettings(
    args: UpdateFleetPortSettingsCommandInput,
    options?: GameLiftRequestOptions
  ): Promise<UpdateFleetPortSettingsCommandOutput>;
  updateFleetPortSettings(
    args: UpdateFleetPortSettingsCommandInput,
    cb: (err: any, data?: UpdateFleetPortSettingsCommandOutput) => void
  ): void;
  updateFleetPortSettings(
    args: UpdateFleetPortSettingsCommandInput,
    options: GameLiftRequestOptions,
    cb: (err: any, data?: UpdateFleetPortSettingsCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateGameServerCommand}
   */
  updateGameServer(
    args: UpdateGameServerCommandInput,
    options?: GameLiftRequestOptions
  ): Promise<UpdateGameServerCommandOutput>;
  updateGameServer(
    args: UpdateGameServerCommandInput,
    cb: (err: any, data?: UpdateGameServerCommandOutput) => void
  ): void;
  updateGameServer(
    args: UpdateGameServerCommandInput,
    options: GameLiftRequestOptions,
    cb: (err: any, data?: UpdateGameServerCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateGameServerGroupCommand}
   */
  updateGameServerGroup(
    args: UpdateGameServerGroupCommandInput,
    options?: GameLiftRequestOptions
  ): Promise<UpdateGameServerGroupCommandOutput>;
  updateGameServerGroup(
    args: UpdateGameServerGroupCommandInput,
    cb: (err: any, data?: UpdateGameServerGroupCommandOutput) => void
  ): void;
  updateGameServerGroup(
    args: UpdateGameServerGroupCommandInput,
    options: GameLiftRequestOptions,
    cb: (err: any, data?: UpdateGameServerGroupCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateGameSessionCommand}
   */
  updateGameSession(
    args: UpdateGameSessionCommandInput,
    options?: GameLiftRequestOptions
  ): Promise<UpdateGameSessionCommandOutput>;
  updateGameSession(
    args: UpdateGameSessionCommandInput,
    cb: (err: any, data?: UpdateGameSessionCommandOutput) => void
  ): void;
  updateGameSession(
    args: UpdateGameSessionCommandInput,
    options: GameLiftRequestOptions,
    cb: (err: any, data?: UpdateGameSessionCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateGameSessionQueueCommand}
   */
  updateGameSessionQueue(
    args: UpdateGameSessionQueueCommandInput,
    options?: GameLiftRequestOptions
  ): Promise<UpdateGameSessionQueueCommandOutput>;
  updateGameSessionQueue(
    args: UpdateGameSessionQueueCommandInput,
    cb: (err: any, data?: UpdateGameSessionQueueCommandOutput) => void
  ): void;
  updateGameSessionQueue(
    args: UpdateGameSessionQueueCommandInput,
    options: GameLiftRequestOptions,
    cb: (err: any, data?: UpdateGameSessionQueueCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateMatchmakingConfigurationCommand}
   */
  updateMatchmakingConfiguration(
    args: UpdateMatchmakingConfigurationCommandInput,
    options?: GameLiftRequestOptions
  ): Promise<UpdateMatchmakingConfigurationCommandOutput>;
  updateMatchmakingConfiguration(
    args: UpdateMatchmakingConfigurationCommandInput,
    cb: (err: any, data?: UpdateMatchmakingConfigurationCommandOutput) => void
  ): void;
  updateMatchmakingConfiguration(
    args: UpdateMatchmakingConfigurationCommandInput,
    options: GameLiftRequestOptions,
    cb: (err: any, data?: UpdateMatchmakingConfigurationCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateRuntimeConfigurationCommand}
   */
  updateRuntimeConfiguration(
    args: UpdateRuntimeConfigurationCommandInput,
    options?: GameLiftRequestOptions
  ): Promise<UpdateRuntimeConfigurationCommandOutput>;
  updateRuntimeConfiguration(
    args: UpdateRuntimeConfigurationCommandInput,
    cb: (err: any, data?: UpdateRuntimeConfigurationCommandOutput) => void
  ): void;
  updateRuntimeConfiguration(
    args: UpdateRuntimeConfigurationCommandInput,
    options: GameLiftRequestOptions,
    cb: (err: any, data?: UpdateRuntimeConfigurationCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateScriptCommand}
   */
  updateScript(
    args: UpdateScriptCommandInput,
    options?: GameLiftRequestOptions
  ): Promise<UpdateScriptCommandOutput>;
  updateScript(
    args: UpdateScriptCommandInput,
    cb: (err: any, data?: UpdateScriptCommandOutput) => void
  ): void;
  updateScript(
    args: UpdateScriptCommandInput,
    options: GameLiftRequestOptions,
    cb: (err: any, data?: UpdateScriptCommandOutput) => void
  ): void;

  /**
   * @see {@link ValidateMatchmakingRuleSetCommand}
   */
  validateMatchmakingRuleSet(
    args: ValidateMatchmakingRuleSetCommandInput,
    options?: GameLiftRequestOptions
  ): Promise<ValidateMatchmakingRuleSetCommandOutput>;
  validateMatchmakingRuleSet(
    args: ValidateMatchmakingRuleSetCommandInput,
    cb: (err: any, data?: ValidateMatchmakingRuleSetCommandOutput) => void
  ): void;
  validateMatchmakingRuleSet(
    args: ValidateMatchmakingRuleSetCommandInput,
    options: GameLiftRequestOptions,
    cb: (err: any, data?: ValidateMatchmakingRuleSetCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeFleetAttributesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeFleetAttributesCommandOutput}.
   */
  paginateDescribeFleetAttributes(
    args?: DescribeFleetAttributesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeFleetAttributesCommandOutput, NonNullable<DescribeFleetAttributesCommandOutput["FleetAttributes"]>[number]>;

  /**
   * @see {@link DescribeFleetCapacityCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeFleetCapacityCommandOutput}.
   */
  paginateDescribeFleetCapacity(
    args?: DescribeFleetCapacityCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeFleetCapacityCommandOutput, NonNullable<DescribeFleetCapacityCommandOutput["FleetCapacity"]>[number]>;

  /**
   * @see {@link DescribeFleetEventsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeFleetEventsCommandOutput}.
   */
  paginateDescribeFleetEvents(
    args: DescribeFleetEventsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeFleetEventsCommandOutput, NonNullable<DescribeFleetEventsCommandOutput["Events"]>[number]>;

  /**
   * @see {@link DescribeFleetLocationAttributesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeFleetLocationAttributesCommandOutput}.
   */
  paginateDescribeFleetLocationAttributes(
    args: DescribeFleetLocationAttributesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<DescribeFleetLocationAttributesCommandOutput>;

  /**
   * @see {@link DescribeFleetUtilizationCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeFleetUtilizationCommandOutput}.
   */
  paginateDescribeFleetUtilization(
    args?: DescribeFleetUtilizationCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeFleetUtilizationCommandOutput, NonNullable<DescribeFleetUtilizationCommandOutput["FleetUtilization"]>[number]>;

  /**
   * @see {@link DescribeGameServerInstancesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeGameServerInstancesCommandOutput}.
   */
  paginateDescribeGameServerInstances(
    args: DescribeGameServerInstancesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeGameServerInstancesCommandOutput, NonNullable<DescribeGameServerInstancesCommandOutput["GameServerInstances"]>[number]>;

  /**
   * @see {@link DescribeGameSessionDetailsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeGameSessionDetailsCommandOutput}.
   */
  paginateDescribeGameSessionDetails(
    args?: DescribeGameSessionDetailsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeGameSessionDetailsCommandOutput, NonNullable<DescribeGameSessionDetailsCommandOutput["GameSessionDetails"]>[number]>;

  /**
   * @see {@link DescribeGameSessionQueuesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeGameSessionQueuesCommandOutput}.
   */
  paginateDescribeGameSessionQueues(
    args?: DescribeGameSessionQueuesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeGameSessionQueuesCommandOutput, NonNullable<DescribeGameSessionQueuesCommandOutput["GameSessionQueues"]>[number]>;

  /**
   * @see {@link DescribeGameSessionsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeGameSessionsCommandOutput}.
   */
  paginateDescribeGameSessions(
    args?: DescribeGameSessionsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeGameSessionsCommandOutput, NonNullable<DescribeGameSessionsCommandOutput["GameSessions"]>[number]>;

  /**
   * @see {@link DescribeInstancesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeInstancesCommandOutput}.
   */
  paginateDescribeInstances(
    args: DescribeInstancesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeInstancesCommandOutput, NonNullable<DescribeInstancesCommandOutput["Instances"]>[number]>;

  /**
   * @see {@link DescribeMatchmakingConfigurationsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeMatchmakingConfigurationsCommandOutput}.
   */
  paginateDescribeMatchmakingConfigurations(
    args?: DescribeMatchmakingConfigurationsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeMatchmakingConfigurationsCommandOutput, NonNullable<DescribeMatchmakingConfigurationsCommandOutput["Configurations"]>[number]>;

  /**
   * @see {@link DescribeMatchmakingRuleSetsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeMatchmakingRuleSetsCommandOutput}.
   */
  paginateDescribeMatchmakingRuleSets(
    args?: DescribeMatchmakingRuleSetsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeMatchmakingRuleSetsCommandOutput, NonNullable<DescribeMatchmakingRuleSetsCommandOutput["RuleSets"]>[number]>;

  /**
   * @see {@link DescribePlayerSessionsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribePlayerSessionsCommandOutput}.
   */
  paginateDescribePlayerSessions(
    args?: DescribePlayerSessionsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribePlayerSessionsCommandOutput, NonNullable<DescribePlayerSessionsCommandOutput["PlayerSessions"]>[number]>;

  /**
   * @see {@link DescribeScalingPoliciesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeScalingPoliciesCommandOutput}.
   */
  paginateDescribeScalingPolicies(
    args: DescribeScalingPoliciesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeScalingPoliciesCommandOutput, NonNullable<DescribeScalingPoliciesCommandOutput["ScalingPolicies"]>[number]>;

  /**
   * @see {@link ListAliasesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListAliasesCommandOutput}.
   */
  paginateListAliases(
    args?: ListAliasesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListAliasesCommandOutput, NonNullable<ListAliasesCommandOutput["Aliases"]>[number]>;

  /**
   * @see {@link ListBuildsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListBuildsCommandOutput}.
   */
  paginateListBuilds(
    args?: ListBuildsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListBuildsCommandOutput, NonNullable<ListBuildsCommandOutput["Builds"]>[number]>;

  /**
   * @see {@link ListComputeCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListComputeCommandOutput}.
   */
  paginateListCompute(
    args: ListComputeCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListComputeCommandOutput, NonNullable<ListComputeCommandOutput["ComputeList"]>[number]>;

  /**
   * @see {@link ListContainerFleetsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListContainerFleetsCommandOutput}.
   */
  paginateListContainerFleets(
    args?: ListContainerFleetsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListContainerFleetsCommandOutput, NonNullable<ListContainerFleetsCommandOutput["ContainerFleets"]>[number]>;

  /**
   * @see {@link ListContainerGroupDefinitionsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListContainerGroupDefinitionsCommandOutput}.
   */
  paginateListContainerGroupDefinitions(
    args?: ListContainerGroupDefinitionsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListContainerGroupDefinitionsCommandOutput, NonNullable<ListContainerGroupDefinitionsCommandOutput["ContainerGroupDefinitions"]>[number]>;

  /**
   * @see {@link ListContainerGroupDefinitionVersionsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListContainerGroupDefinitionVersionsCommandOutput}.
   */
  paginateListContainerGroupDefinitionVersions(
    args: ListContainerGroupDefinitionVersionsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListContainerGroupDefinitionVersionsCommandOutput, NonNullable<ListContainerGroupDefinitionVersionsCommandOutput["ContainerGroupDefinitions"]>[number]>;

  /**
   * @see {@link ListFleetDeploymentsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListFleetDeploymentsCommandOutput}.
   */
  paginateListFleetDeployments(
    args?: ListFleetDeploymentsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListFleetDeploymentsCommandOutput, NonNullable<ListFleetDeploymentsCommandOutput["FleetDeployments"]>[number]>;

  /**
   * @see {@link ListFleetsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListFleetsCommandOutput}.
   */
  paginateListFleets(
    args?: ListFleetsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListFleetsCommandOutput, NonNullable<ListFleetsCommandOutput["FleetIds"]>[number]>;

  /**
   * @see {@link ListGameServerGroupsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListGameServerGroupsCommandOutput}.
   */
  paginateListGameServerGroups(
    args?: ListGameServerGroupsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListGameServerGroupsCommandOutput, NonNullable<ListGameServerGroupsCommandOutput["GameServerGroups"]>[number]>;

  /**
   * @see {@link ListGameServersCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListGameServersCommandOutput}.
   */
  paginateListGameServers(
    args: ListGameServersCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListGameServersCommandOutput, NonNullable<ListGameServersCommandOutput["GameServers"]>[number]>;

  /**
   * @see {@link ListLocationsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListLocationsCommandOutput}.
   */
  paginateListLocations(
    args?: ListLocationsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListLocationsCommandOutput, NonNullable<ListLocationsCommandOutput["Locations"]>[number]>;

  /**
   * @see {@link ListScriptsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListScriptsCommandOutput}.
   */
  paginateListScripts(
    args?: ListScriptsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListScriptsCommandOutput, NonNullable<ListScriptsCommandOutput["Scripts"]>[number]>;

  /**
   * @see {@link SearchGameSessionsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link SearchGameSessionsCommandOutput}.
   */
  paginateSearchGameSessions(
    args?: SearchGameSessionsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<SearchGameSessionsCommandOutput, NonNullable<SearchGameSessionsCommandOutput["GameSessions"]>[number]>;
}

/**
 * Amazon GameLift Servers provides solutions for hosting session-based multiplayer game servers in the cloud, including tools for
 * deploying, operating, and scaling game servers. Built on Amazon Web Services global computing infrastructure, GameLift helps you
 * deliver high-performance, high-reliability, low-cost game servers while dynamically scaling your resource usage to meet player demand.
 *
 * **About Amazon GameLift Servers solutions**
 *
 * Get more information on these Amazon GameLift Servers solutions in the [Amazon GameLift Servers Developer
 * Guide](https://docs.aws.amazon.com/gamelift/latest/developerguide/).
 *
 * - Amazon GameLift Servers managed hosting -- Amazon GameLift Servers offers a fully managed service to set up and maintain computing
 *   machines for hosting, manage game session and player session life cycle, and handle security, storage, and performance tracking. You
 *   can use automatic scaling tools to balance player demand and hosting costs, configure your game session management to minimize player
 *   latency, and add FlexMatch for matchmaking.
 * - Managed hosting with Amazon GameLift Servers Realtime -- With Amazon GameLift Servers Amazon GameLift Servers Realtime, you can
 *   quickly configure and set up ready-to-go game servers for your game. Amazon GameLift Servers Realtime provides a game server
 *   framework with core Amazon GameLift Servers infrastructure already built in. Then use the full range of Amazon GameLift Servers
 *   managed hosting features, including FlexMatch, for your game.
 * - Amazon GameLift Servers FleetIQ -- Use Amazon GameLift Servers FleetIQ as a standalone service while hosting your games using EC2
 *   instances and Auto Scaling groups. Amazon GameLift Servers FleetIQ provides optimizations for game hosting, including boosting the
 *   viability of low-cost Spot Instances gaming. For a complete solution, pair the Amazon GameLift Servers FleetIQ and FlexMatch
 *   standalone services.
 * - Amazon GameLift Servers FlexMatch -- Add matchmaking to your game hosting solution. FlexMatch is a customizable matchmaking service
 *   for multiplayer games. Use FlexMatch as integrated with Amazon GameLift Servers managed hosting or incorporate FlexMatch as a
 *   standalone service into your own hosting solution.
 *
 * **About this API Reference**
 *
 * This reference guide describes the low-level service API for Amazon GameLift Servers. With each topic in this guide, you can find links
 * to language-specific SDK guides and the Amazon Web Services CLI reference. Useful links:
 *
 * - [Amazon GameLift Servers API operations listed by
 *   tasks](https://docs.aws.amazon.com/gamelift/latest/developerguide/reference-awssdk.html)
 * - [Amazon GameLift Servers tools and resources](https://docs.aws.amazon.com/gamelift/latest/developerguide/gamelift-components.html)
 *
 * @public
 */
export class GameLift extends GameLiftClient implements GameLift {}
createAggregatedClient(commands, GameLift, { paginators });
