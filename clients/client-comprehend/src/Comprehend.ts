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
  type BatchDetectDominantLanguageCommandInput,
  type BatchDetectDominantLanguageCommandOutput,
  BatchDetectDominantLanguageCommand,
} from "./commands/BatchDetectDominantLanguageCommand";
import {
  type BatchDetectEntitiesCommandInput,
  type BatchDetectEntitiesCommandOutput,
  BatchDetectEntitiesCommand,
} from "./commands/BatchDetectEntitiesCommand";
import {
  type BatchDetectKeyPhrasesCommandInput,
  type BatchDetectKeyPhrasesCommandOutput,
  BatchDetectKeyPhrasesCommand,
} from "./commands/BatchDetectKeyPhrasesCommand";
import {
  type BatchDetectSentimentCommandInput,
  type BatchDetectSentimentCommandOutput,
  BatchDetectSentimentCommand,
} from "./commands/BatchDetectSentimentCommand";
import {
  type BatchDetectSyntaxCommandInput,
  type BatchDetectSyntaxCommandOutput,
  BatchDetectSyntaxCommand,
} from "./commands/BatchDetectSyntaxCommand";
import {
  type BatchDetectTargetedSentimentCommandInput,
  type BatchDetectTargetedSentimentCommandOutput,
  BatchDetectTargetedSentimentCommand,
} from "./commands/BatchDetectTargetedSentimentCommand";
import {
  type ClassifyDocumentCommandInput,
  type ClassifyDocumentCommandOutput,
  ClassifyDocumentCommand,
} from "./commands/ClassifyDocumentCommand";
import {
  type ContainsPiiEntitiesCommandInput,
  type ContainsPiiEntitiesCommandOutput,
  ContainsPiiEntitiesCommand,
} from "./commands/ContainsPiiEntitiesCommand";
import {
  type CreateDatasetCommandInput,
  type CreateDatasetCommandOutput,
  CreateDatasetCommand,
} from "./commands/CreateDatasetCommand";
import {
  type CreateDocumentClassifierCommandInput,
  type CreateDocumentClassifierCommandOutput,
  CreateDocumentClassifierCommand,
} from "./commands/CreateDocumentClassifierCommand";
import {
  type CreateEndpointCommandInput,
  type CreateEndpointCommandOutput,
  CreateEndpointCommand,
} from "./commands/CreateEndpointCommand";
import {
  type CreateEntityRecognizerCommandInput,
  type CreateEntityRecognizerCommandOutput,
  CreateEntityRecognizerCommand,
} from "./commands/CreateEntityRecognizerCommand";
import {
  type CreateFlywheelCommandInput,
  type CreateFlywheelCommandOutput,
  CreateFlywheelCommand,
} from "./commands/CreateFlywheelCommand";
import {
  type DeleteDocumentClassifierCommandInput,
  type DeleteDocumentClassifierCommandOutput,
  DeleteDocumentClassifierCommand,
} from "./commands/DeleteDocumentClassifierCommand";
import {
  type DeleteEndpointCommandInput,
  type DeleteEndpointCommandOutput,
  DeleteEndpointCommand,
} from "./commands/DeleteEndpointCommand";
import {
  type DeleteEntityRecognizerCommandInput,
  type DeleteEntityRecognizerCommandOutput,
  DeleteEntityRecognizerCommand,
} from "./commands/DeleteEntityRecognizerCommand";
import {
  type DeleteFlywheelCommandInput,
  type DeleteFlywheelCommandOutput,
  DeleteFlywheelCommand,
} from "./commands/DeleteFlywheelCommand";
import {
  type DeleteResourcePolicyCommandInput,
  type DeleteResourcePolicyCommandOutput,
  DeleteResourcePolicyCommand,
} from "./commands/DeleteResourcePolicyCommand";
import {
  type DescribeDatasetCommandInput,
  type DescribeDatasetCommandOutput,
  DescribeDatasetCommand,
} from "./commands/DescribeDatasetCommand";
import {
  type DescribeDocumentClassificationJobCommandInput,
  type DescribeDocumentClassificationJobCommandOutput,
  DescribeDocumentClassificationJobCommand,
} from "./commands/DescribeDocumentClassificationJobCommand";
import {
  type DescribeDocumentClassifierCommandInput,
  type DescribeDocumentClassifierCommandOutput,
  DescribeDocumentClassifierCommand,
} from "./commands/DescribeDocumentClassifierCommand";
import {
  type DescribeDominantLanguageDetectionJobCommandInput,
  type DescribeDominantLanguageDetectionJobCommandOutput,
  DescribeDominantLanguageDetectionJobCommand,
} from "./commands/DescribeDominantLanguageDetectionJobCommand";
import {
  type DescribeEndpointCommandInput,
  type DescribeEndpointCommandOutput,
  DescribeEndpointCommand,
} from "./commands/DescribeEndpointCommand";
import {
  type DescribeEntitiesDetectionJobCommandInput,
  type DescribeEntitiesDetectionJobCommandOutput,
  DescribeEntitiesDetectionJobCommand,
} from "./commands/DescribeEntitiesDetectionJobCommand";
import {
  type DescribeEntityRecognizerCommandInput,
  type DescribeEntityRecognizerCommandOutput,
  DescribeEntityRecognizerCommand,
} from "./commands/DescribeEntityRecognizerCommand";
import {
  type DescribeEventsDetectionJobCommandInput,
  type DescribeEventsDetectionJobCommandOutput,
  DescribeEventsDetectionJobCommand,
} from "./commands/DescribeEventsDetectionJobCommand";
import {
  type DescribeFlywheelCommandInput,
  type DescribeFlywheelCommandOutput,
  DescribeFlywheelCommand,
} from "./commands/DescribeFlywheelCommand";
import {
  type DescribeFlywheelIterationCommandInput,
  type DescribeFlywheelIterationCommandOutput,
  DescribeFlywheelIterationCommand,
} from "./commands/DescribeFlywheelIterationCommand";
import {
  type DescribeKeyPhrasesDetectionJobCommandInput,
  type DescribeKeyPhrasesDetectionJobCommandOutput,
  DescribeKeyPhrasesDetectionJobCommand,
} from "./commands/DescribeKeyPhrasesDetectionJobCommand";
import {
  type DescribePiiEntitiesDetectionJobCommandInput,
  type DescribePiiEntitiesDetectionJobCommandOutput,
  DescribePiiEntitiesDetectionJobCommand,
} from "./commands/DescribePiiEntitiesDetectionJobCommand";
import {
  type DescribeResourcePolicyCommandInput,
  type DescribeResourcePolicyCommandOutput,
  DescribeResourcePolicyCommand,
} from "./commands/DescribeResourcePolicyCommand";
import {
  type DescribeSentimentDetectionJobCommandInput,
  type DescribeSentimentDetectionJobCommandOutput,
  DescribeSentimentDetectionJobCommand,
} from "./commands/DescribeSentimentDetectionJobCommand";
import {
  type DescribeTargetedSentimentDetectionJobCommandInput,
  type DescribeTargetedSentimentDetectionJobCommandOutput,
  DescribeTargetedSentimentDetectionJobCommand,
} from "./commands/DescribeTargetedSentimentDetectionJobCommand";
import {
  type DescribeTopicsDetectionJobCommandInput,
  type DescribeTopicsDetectionJobCommandOutput,
  DescribeTopicsDetectionJobCommand,
} from "./commands/DescribeTopicsDetectionJobCommand";
import {
  type DetectDominantLanguageCommandInput,
  type DetectDominantLanguageCommandOutput,
  DetectDominantLanguageCommand,
} from "./commands/DetectDominantLanguageCommand";
import {
  type DetectEntitiesCommandInput,
  type DetectEntitiesCommandOutput,
  DetectEntitiesCommand,
} from "./commands/DetectEntitiesCommand";
import {
  type DetectKeyPhrasesCommandInput,
  type DetectKeyPhrasesCommandOutput,
  DetectKeyPhrasesCommand,
} from "./commands/DetectKeyPhrasesCommand";
import {
  type DetectPiiEntitiesCommandInput,
  type DetectPiiEntitiesCommandOutput,
  DetectPiiEntitiesCommand,
} from "./commands/DetectPiiEntitiesCommand";
import {
  type DetectSentimentCommandInput,
  type DetectSentimentCommandOutput,
  DetectSentimentCommand,
} from "./commands/DetectSentimentCommand";
import {
  type DetectSyntaxCommandInput,
  type DetectSyntaxCommandOutput,
  DetectSyntaxCommand,
} from "./commands/DetectSyntaxCommand";
import {
  type DetectTargetedSentimentCommandInput,
  type DetectTargetedSentimentCommandOutput,
  DetectTargetedSentimentCommand,
} from "./commands/DetectTargetedSentimentCommand";
import {
  type DetectToxicContentCommandInput,
  type DetectToxicContentCommandOutput,
  DetectToxicContentCommand,
} from "./commands/DetectToxicContentCommand";
import {
  type ImportModelCommandInput,
  type ImportModelCommandOutput,
  ImportModelCommand,
} from "./commands/ImportModelCommand";
import {
  type ListDatasetsCommandInput,
  type ListDatasetsCommandOutput,
  ListDatasetsCommand,
} from "./commands/ListDatasetsCommand";
import {
  type ListDocumentClassificationJobsCommandInput,
  type ListDocumentClassificationJobsCommandOutput,
  ListDocumentClassificationJobsCommand,
} from "./commands/ListDocumentClassificationJobsCommand";
import {
  type ListDocumentClassifiersCommandInput,
  type ListDocumentClassifiersCommandOutput,
  ListDocumentClassifiersCommand,
} from "./commands/ListDocumentClassifiersCommand";
import {
  type ListDocumentClassifierSummariesCommandInput,
  type ListDocumentClassifierSummariesCommandOutput,
  ListDocumentClassifierSummariesCommand,
} from "./commands/ListDocumentClassifierSummariesCommand";
import {
  type ListDominantLanguageDetectionJobsCommandInput,
  type ListDominantLanguageDetectionJobsCommandOutput,
  ListDominantLanguageDetectionJobsCommand,
} from "./commands/ListDominantLanguageDetectionJobsCommand";
import {
  type ListEndpointsCommandInput,
  type ListEndpointsCommandOutput,
  ListEndpointsCommand,
} from "./commands/ListEndpointsCommand";
import {
  type ListEntitiesDetectionJobsCommandInput,
  type ListEntitiesDetectionJobsCommandOutput,
  ListEntitiesDetectionJobsCommand,
} from "./commands/ListEntitiesDetectionJobsCommand";
import {
  type ListEntityRecognizersCommandInput,
  type ListEntityRecognizersCommandOutput,
  ListEntityRecognizersCommand,
} from "./commands/ListEntityRecognizersCommand";
import {
  type ListEntityRecognizerSummariesCommandInput,
  type ListEntityRecognizerSummariesCommandOutput,
  ListEntityRecognizerSummariesCommand,
} from "./commands/ListEntityRecognizerSummariesCommand";
import {
  type ListEventsDetectionJobsCommandInput,
  type ListEventsDetectionJobsCommandOutput,
  ListEventsDetectionJobsCommand,
} from "./commands/ListEventsDetectionJobsCommand";
import {
  type ListFlywheelIterationHistoryCommandInput,
  type ListFlywheelIterationHistoryCommandOutput,
  ListFlywheelIterationHistoryCommand,
} from "./commands/ListFlywheelIterationHistoryCommand";
import {
  type ListFlywheelsCommandInput,
  type ListFlywheelsCommandOutput,
  ListFlywheelsCommand,
} from "./commands/ListFlywheelsCommand";
import {
  type ListKeyPhrasesDetectionJobsCommandInput,
  type ListKeyPhrasesDetectionJobsCommandOutput,
  ListKeyPhrasesDetectionJobsCommand,
} from "./commands/ListKeyPhrasesDetectionJobsCommand";
import {
  type ListPiiEntitiesDetectionJobsCommandInput,
  type ListPiiEntitiesDetectionJobsCommandOutput,
  ListPiiEntitiesDetectionJobsCommand,
} from "./commands/ListPiiEntitiesDetectionJobsCommand";
import {
  type ListSentimentDetectionJobsCommandInput,
  type ListSentimentDetectionJobsCommandOutput,
  ListSentimentDetectionJobsCommand,
} from "./commands/ListSentimentDetectionJobsCommand";
import {
  type ListTagsForResourceCommandInput,
  type ListTagsForResourceCommandOutput,
  ListTagsForResourceCommand,
} from "./commands/ListTagsForResourceCommand";
import {
  type ListTargetedSentimentDetectionJobsCommandInput,
  type ListTargetedSentimentDetectionJobsCommandOutput,
  ListTargetedSentimentDetectionJobsCommand,
} from "./commands/ListTargetedSentimentDetectionJobsCommand";
import {
  type ListTopicsDetectionJobsCommandInput,
  type ListTopicsDetectionJobsCommandOutput,
  ListTopicsDetectionJobsCommand,
} from "./commands/ListTopicsDetectionJobsCommand";
import {
  type PutResourcePolicyCommandInput,
  type PutResourcePolicyCommandOutput,
  PutResourcePolicyCommand,
} from "./commands/PutResourcePolicyCommand";
import {
  type StartDocumentClassificationJobCommandInput,
  type StartDocumentClassificationJobCommandOutput,
  StartDocumentClassificationJobCommand,
} from "./commands/StartDocumentClassificationJobCommand";
import {
  type StartDominantLanguageDetectionJobCommandInput,
  type StartDominantLanguageDetectionJobCommandOutput,
  StartDominantLanguageDetectionJobCommand,
} from "./commands/StartDominantLanguageDetectionJobCommand";
import {
  type StartEntitiesDetectionJobCommandInput,
  type StartEntitiesDetectionJobCommandOutput,
  StartEntitiesDetectionJobCommand,
} from "./commands/StartEntitiesDetectionJobCommand";
import {
  type StartEventsDetectionJobCommandInput,
  type StartEventsDetectionJobCommandOutput,
  StartEventsDetectionJobCommand,
} from "./commands/StartEventsDetectionJobCommand";
import {
  type StartFlywheelIterationCommandInput,
  type StartFlywheelIterationCommandOutput,
  StartFlywheelIterationCommand,
} from "./commands/StartFlywheelIterationCommand";
import {
  type StartKeyPhrasesDetectionJobCommandInput,
  type StartKeyPhrasesDetectionJobCommandOutput,
  StartKeyPhrasesDetectionJobCommand,
} from "./commands/StartKeyPhrasesDetectionJobCommand";
import {
  type StartPiiEntitiesDetectionJobCommandInput,
  type StartPiiEntitiesDetectionJobCommandOutput,
  StartPiiEntitiesDetectionJobCommand,
} from "./commands/StartPiiEntitiesDetectionJobCommand";
import {
  type StartSentimentDetectionJobCommandInput,
  type StartSentimentDetectionJobCommandOutput,
  StartSentimentDetectionJobCommand,
} from "./commands/StartSentimentDetectionJobCommand";
import {
  type StartTargetedSentimentDetectionJobCommandInput,
  type StartTargetedSentimentDetectionJobCommandOutput,
  StartTargetedSentimentDetectionJobCommand,
} from "./commands/StartTargetedSentimentDetectionJobCommand";
import {
  type StartTopicsDetectionJobCommandInput,
  type StartTopicsDetectionJobCommandOutput,
  StartTopicsDetectionJobCommand,
} from "./commands/StartTopicsDetectionJobCommand";
import {
  type StopDominantLanguageDetectionJobCommandInput,
  type StopDominantLanguageDetectionJobCommandOutput,
  StopDominantLanguageDetectionJobCommand,
} from "./commands/StopDominantLanguageDetectionJobCommand";
import {
  type StopEntitiesDetectionJobCommandInput,
  type StopEntitiesDetectionJobCommandOutput,
  StopEntitiesDetectionJobCommand,
} from "./commands/StopEntitiesDetectionJobCommand";
import {
  type StopEventsDetectionJobCommandInput,
  type StopEventsDetectionJobCommandOutput,
  StopEventsDetectionJobCommand,
} from "./commands/StopEventsDetectionJobCommand";
import {
  type StopKeyPhrasesDetectionJobCommandInput,
  type StopKeyPhrasesDetectionJobCommandOutput,
  StopKeyPhrasesDetectionJobCommand,
} from "./commands/StopKeyPhrasesDetectionJobCommand";
import {
  type StopPiiEntitiesDetectionJobCommandInput,
  type StopPiiEntitiesDetectionJobCommandOutput,
  StopPiiEntitiesDetectionJobCommand,
} from "./commands/StopPiiEntitiesDetectionJobCommand";
import {
  type StopSentimentDetectionJobCommandInput,
  type StopSentimentDetectionJobCommandOutput,
  StopSentimentDetectionJobCommand,
} from "./commands/StopSentimentDetectionJobCommand";
import {
  type StopTargetedSentimentDetectionJobCommandInput,
  type StopTargetedSentimentDetectionJobCommandOutput,
  StopTargetedSentimentDetectionJobCommand,
} from "./commands/StopTargetedSentimentDetectionJobCommand";
import {
  type StopTrainingDocumentClassifierCommandInput,
  type StopTrainingDocumentClassifierCommandOutput,
  StopTrainingDocumentClassifierCommand,
} from "./commands/StopTrainingDocumentClassifierCommand";
import {
  type StopTrainingEntityRecognizerCommandInput,
  type StopTrainingEntityRecognizerCommandOutput,
  StopTrainingEntityRecognizerCommand,
} from "./commands/StopTrainingEntityRecognizerCommand";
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
  type UpdateEndpointCommandInput,
  type UpdateEndpointCommandOutput,
  UpdateEndpointCommand,
} from "./commands/UpdateEndpointCommand";
import {
  type UpdateFlywheelCommandInput,
  type UpdateFlywheelCommandOutput,
  UpdateFlywheelCommand,
} from "./commands/UpdateFlywheelCommand";
import { ComprehendClient } from "./ComprehendClient";
import { paginateListDatasets } from "./pagination/ListDatasetsPaginator";
import { paginateListDocumentClassificationJobs } from "./pagination/ListDocumentClassificationJobsPaginator";
import { paginateListDocumentClassifiers } from "./pagination/ListDocumentClassifiersPaginator";
import { paginateListDocumentClassifierSummaries } from "./pagination/ListDocumentClassifierSummariesPaginator";
import { paginateListDominantLanguageDetectionJobs } from "./pagination/ListDominantLanguageDetectionJobsPaginator";
import { paginateListEndpoints } from "./pagination/ListEndpointsPaginator";
import { paginateListEntitiesDetectionJobs } from "./pagination/ListEntitiesDetectionJobsPaginator";
import { paginateListEntityRecognizers } from "./pagination/ListEntityRecognizersPaginator";
import { paginateListEntityRecognizerSummaries } from "./pagination/ListEntityRecognizerSummariesPaginator";
import { paginateListEventsDetectionJobs } from "./pagination/ListEventsDetectionJobsPaginator";
import { paginateListFlywheelIterationHistory } from "./pagination/ListFlywheelIterationHistoryPaginator";
import { paginateListFlywheels } from "./pagination/ListFlywheelsPaginator";
import { paginateListKeyPhrasesDetectionJobs } from "./pagination/ListKeyPhrasesDetectionJobsPaginator";
import { paginateListPiiEntitiesDetectionJobs } from "./pagination/ListPiiEntitiesDetectionJobsPaginator";
import { paginateListSentimentDetectionJobs } from "./pagination/ListSentimentDetectionJobsPaginator";
import { paginateListTargetedSentimentDetectionJobs } from "./pagination/ListTargetedSentimentDetectionJobsPaginator";
import { paginateListTopicsDetectionJobs } from "./pagination/ListTopicsDetectionJobsPaginator";

const commands = {
  BatchDetectDominantLanguageCommand,
  BatchDetectEntitiesCommand,
  BatchDetectKeyPhrasesCommand,
  BatchDetectSentimentCommand,
  BatchDetectSyntaxCommand,
  BatchDetectTargetedSentimentCommand,
  ClassifyDocumentCommand,
  ContainsPiiEntitiesCommand,
  CreateDatasetCommand,
  CreateDocumentClassifierCommand,
  CreateEndpointCommand,
  CreateEntityRecognizerCommand,
  CreateFlywheelCommand,
  DeleteDocumentClassifierCommand,
  DeleteEndpointCommand,
  DeleteEntityRecognizerCommand,
  DeleteFlywheelCommand,
  DeleteResourcePolicyCommand,
  DescribeDatasetCommand,
  DescribeDocumentClassificationJobCommand,
  DescribeDocumentClassifierCommand,
  DescribeDominantLanguageDetectionJobCommand,
  DescribeEndpointCommand,
  DescribeEntitiesDetectionJobCommand,
  DescribeEntityRecognizerCommand,
  DescribeEventsDetectionJobCommand,
  DescribeFlywheelCommand,
  DescribeFlywheelIterationCommand,
  DescribeKeyPhrasesDetectionJobCommand,
  DescribePiiEntitiesDetectionJobCommand,
  DescribeResourcePolicyCommand,
  DescribeSentimentDetectionJobCommand,
  DescribeTargetedSentimentDetectionJobCommand,
  DescribeTopicsDetectionJobCommand,
  DetectDominantLanguageCommand,
  DetectEntitiesCommand,
  DetectKeyPhrasesCommand,
  DetectPiiEntitiesCommand,
  DetectSentimentCommand,
  DetectSyntaxCommand,
  DetectTargetedSentimentCommand,
  DetectToxicContentCommand,
  ImportModelCommand,
  ListDatasetsCommand,
  ListDocumentClassificationJobsCommand,
  ListDocumentClassifiersCommand,
  ListDocumentClassifierSummariesCommand,
  ListDominantLanguageDetectionJobsCommand,
  ListEndpointsCommand,
  ListEntitiesDetectionJobsCommand,
  ListEntityRecognizersCommand,
  ListEntityRecognizerSummariesCommand,
  ListEventsDetectionJobsCommand,
  ListFlywheelIterationHistoryCommand,
  ListFlywheelsCommand,
  ListKeyPhrasesDetectionJobsCommand,
  ListPiiEntitiesDetectionJobsCommand,
  ListSentimentDetectionJobsCommand,
  ListTagsForResourceCommand,
  ListTargetedSentimentDetectionJobsCommand,
  ListTopicsDetectionJobsCommand,
  PutResourcePolicyCommand,
  StartDocumentClassificationJobCommand,
  StartDominantLanguageDetectionJobCommand,
  StartEntitiesDetectionJobCommand,
  StartEventsDetectionJobCommand,
  StartFlywheelIterationCommand,
  StartKeyPhrasesDetectionJobCommand,
  StartPiiEntitiesDetectionJobCommand,
  StartSentimentDetectionJobCommand,
  StartTargetedSentimentDetectionJobCommand,
  StartTopicsDetectionJobCommand,
  StopDominantLanguageDetectionJobCommand,
  StopEntitiesDetectionJobCommand,
  StopEventsDetectionJobCommand,
  StopKeyPhrasesDetectionJobCommand,
  StopPiiEntitiesDetectionJobCommand,
  StopSentimentDetectionJobCommand,
  StopTargetedSentimentDetectionJobCommand,
  StopTrainingDocumentClassifierCommand,
  StopTrainingEntityRecognizerCommand,
  TagResourceCommand,
  UntagResourceCommand,
  UpdateEndpointCommand,
  UpdateFlywheelCommand,
};
const paginators = {
  paginateListDatasets,
  paginateListDocumentClassificationJobs,
  paginateListDocumentClassifiers,
  paginateListDocumentClassifierSummaries,
  paginateListDominantLanguageDetectionJobs,
  paginateListEndpoints,
  paginateListEntitiesDetectionJobs,
  paginateListEntityRecognizers,
  paginateListEntityRecognizerSummaries,
  paginateListEventsDetectionJobs,
  paginateListFlywheelIterationHistory,
  paginateListFlywheels,
  paginateListKeyPhrasesDetectionJobs,
  paginateListPiiEntitiesDetectionJobs,
  paginateListSentimentDetectionJobs,
  paginateListTargetedSentimentDetectionJobs,
  paginateListTopicsDetectionJobs,
};

/**
 * @public
 */
export interface ComprehendRequestOptions extends __HttpHandlerOptions {
  metricsRecorder?: __MetricsRecorder<unknown>;
}

export interface Comprehend {
  /**
   * @see {@link BatchDetectDominantLanguageCommand}
   */
  batchDetectDominantLanguage(
    args: BatchDetectDominantLanguageCommandInput,
    options?: ComprehendRequestOptions
  ): Promise<BatchDetectDominantLanguageCommandOutput>;
  batchDetectDominantLanguage(
    args: BatchDetectDominantLanguageCommandInput,
    cb: (err: any, data?: BatchDetectDominantLanguageCommandOutput) => void
  ): void;
  batchDetectDominantLanguage(
    args: BatchDetectDominantLanguageCommandInput,
    options: ComprehendRequestOptions,
    cb: (err: any, data?: BatchDetectDominantLanguageCommandOutput) => void
  ): void;

  /**
   * @see {@link BatchDetectEntitiesCommand}
   */
  batchDetectEntities(
    args: BatchDetectEntitiesCommandInput,
    options?: ComprehendRequestOptions
  ): Promise<BatchDetectEntitiesCommandOutput>;
  batchDetectEntities(
    args: BatchDetectEntitiesCommandInput,
    cb: (err: any, data?: BatchDetectEntitiesCommandOutput) => void
  ): void;
  batchDetectEntities(
    args: BatchDetectEntitiesCommandInput,
    options: ComprehendRequestOptions,
    cb: (err: any, data?: BatchDetectEntitiesCommandOutput) => void
  ): void;

  /**
   * @see {@link BatchDetectKeyPhrasesCommand}
   */
  batchDetectKeyPhrases(
    args: BatchDetectKeyPhrasesCommandInput,
    options?: ComprehendRequestOptions
  ): Promise<BatchDetectKeyPhrasesCommandOutput>;
  batchDetectKeyPhrases(
    args: BatchDetectKeyPhrasesCommandInput,
    cb: (err: any, data?: BatchDetectKeyPhrasesCommandOutput) => void
  ): void;
  batchDetectKeyPhrases(
    args: BatchDetectKeyPhrasesCommandInput,
    options: ComprehendRequestOptions,
    cb: (err: any, data?: BatchDetectKeyPhrasesCommandOutput) => void
  ): void;

  /**
   * @see {@link BatchDetectSentimentCommand}
   */
  batchDetectSentiment(
    args: BatchDetectSentimentCommandInput,
    options?: ComprehendRequestOptions
  ): Promise<BatchDetectSentimentCommandOutput>;
  batchDetectSentiment(
    args: BatchDetectSentimentCommandInput,
    cb: (err: any, data?: BatchDetectSentimentCommandOutput) => void
  ): void;
  batchDetectSentiment(
    args: BatchDetectSentimentCommandInput,
    options: ComprehendRequestOptions,
    cb: (err: any, data?: BatchDetectSentimentCommandOutput) => void
  ): void;

  /**
   * @see {@link BatchDetectSyntaxCommand}
   */
  batchDetectSyntax(
    args: BatchDetectSyntaxCommandInput,
    options?: ComprehendRequestOptions
  ): Promise<BatchDetectSyntaxCommandOutput>;
  batchDetectSyntax(
    args: BatchDetectSyntaxCommandInput,
    cb: (err: any, data?: BatchDetectSyntaxCommandOutput) => void
  ): void;
  batchDetectSyntax(
    args: BatchDetectSyntaxCommandInput,
    options: ComprehendRequestOptions,
    cb: (err: any, data?: BatchDetectSyntaxCommandOutput) => void
  ): void;

  /**
   * @see {@link BatchDetectTargetedSentimentCommand}
   */
  batchDetectTargetedSentiment(
    args: BatchDetectTargetedSentimentCommandInput,
    options?: ComprehendRequestOptions
  ): Promise<BatchDetectTargetedSentimentCommandOutput>;
  batchDetectTargetedSentiment(
    args: BatchDetectTargetedSentimentCommandInput,
    cb: (err: any, data?: BatchDetectTargetedSentimentCommandOutput) => void
  ): void;
  batchDetectTargetedSentiment(
    args: BatchDetectTargetedSentimentCommandInput,
    options: ComprehendRequestOptions,
    cb: (err: any, data?: BatchDetectTargetedSentimentCommandOutput) => void
  ): void;

  /**
   * @see {@link ClassifyDocumentCommand}
   */
  classifyDocument(
    args: ClassifyDocumentCommandInput,
    options?: ComprehendRequestOptions
  ): Promise<ClassifyDocumentCommandOutput>;
  classifyDocument(
    args: ClassifyDocumentCommandInput,
    cb: (err: any, data?: ClassifyDocumentCommandOutput) => void
  ): void;
  classifyDocument(
    args: ClassifyDocumentCommandInput,
    options: ComprehendRequestOptions,
    cb: (err: any, data?: ClassifyDocumentCommandOutput) => void
  ): void;

  /**
   * @see {@link ContainsPiiEntitiesCommand}
   */
  containsPiiEntities(
    args: ContainsPiiEntitiesCommandInput,
    options?: ComprehendRequestOptions
  ): Promise<ContainsPiiEntitiesCommandOutput>;
  containsPiiEntities(
    args: ContainsPiiEntitiesCommandInput,
    cb: (err: any, data?: ContainsPiiEntitiesCommandOutput) => void
  ): void;
  containsPiiEntities(
    args: ContainsPiiEntitiesCommandInput,
    options: ComprehendRequestOptions,
    cb: (err: any, data?: ContainsPiiEntitiesCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateDatasetCommand}
   */
  createDataset(
    args: CreateDatasetCommandInput,
    options?: ComprehendRequestOptions
  ): Promise<CreateDatasetCommandOutput>;
  createDataset(
    args: CreateDatasetCommandInput,
    cb: (err: any, data?: CreateDatasetCommandOutput) => void
  ): void;
  createDataset(
    args: CreateDatasetCommandInput,
    options: ComprehendRequestOptions,
    cb: (err: any, data?: CreateDatasetCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateDocumentClassifierCommand}
   */
  createDocumentClassifier(
    args: CreateDocumentClassifierCommandInput,
    options?: ComprehendRequestOptions
  ): Promise<CreateDocumentClassifierCommandOutput>;
  createDocumentClassifier(
    args: CreateDocumentClassifierCommandInput,
    cb: (err: any, data?: CreateDocumentClassifierCommandOutput) => void
  ): void;
  createDocumentClassifier(
    args: CreateDocumentClassifierCommandInput,
    options: ComprehendRequestOptions,
    cb: (err: any, data?: CreateDocumentClassifierCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateEndpointCommand}
   */
  createEndpoint(
    args: CreateEndpointCommandInput,
    options?: ComprehendRequestOptions
  ): Promise<CreateEndpointCommandOutput>;
  createEndpoint(
    args: CreateEndpointCommandInput,
    cb: (err: any, data?: CreateEndpointCommandOutput) => void
  ): void;
  createEndpoint(
    args: CreateEndpointCommandInput,
    options: ComprehendRequestOptions,
    cb: (err: any, data?: CreateEndpointCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateEntityRecognizerCommand}
   */
  createEntityRecognizer(
    args: CreateEntityRecognizerCommandInput,
    options?: ComprehendRequestOptions
  ): Promise<CreateEntityRecognizerCommandOutput>;
  createEntityRecognizer(
    args: CreateEntityRecognizerCommandInput,
    cb: (err: any, data?: CreateEntityRecognizerCommandOutput) => void
  ): void;
  createEntityRecognizer(
    args: CreateEntityRecognizerCommandInput,
    options: ComprehendRequestOptions,
    cb: (err: any, data?: CreateEntityRecognizerCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateFlywheelCommand}
   */
  createFlywheel(
    args: CreateFlywheelCommandInput,
    options?: ComprehendRequestOptions
  ): Promise<CreateFlywheelCommandOutput>;
  createFlywheel(
    args: CreateFlywheelCommandInput,
    cb: (err: any, data?: CreateFlywheelCommandOutput) => void
  ): void;
  createFlywheel(
    args: CreateFlywheelCommandInput,
    options: ComprehendRequestOptions,
    cb: (err: any, data?: CreateFlywheelCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteDocumentClassifierCommand}
   */
  deleteDocumentClassifier(
    args: DeleteDocumentClassifierCommandInput,
    options?: ComprehendRequestOptions
  ): Promise<DeleteDocumentClassifierCommandOutput>;
  deleteDocumentClassifier(
    args: DeleteDocumentClassifierCommandInput,
    cb: (err: any, data?: DeleteDocumentClassifierCommandOutput) => void
  ): void;
  deleteDocumentClassifier(
    args: DeleteDocumentClassifierCommandInput,
    options: ComprehendRequestOptions,
    cb: (err: any, data?: DeleteDocumentClassifierCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteEndpointCommand}
   */
  deleteEndpoint(
    args: DeleteEndpointCommandInput,
    options?: ComprehendRequestOptions
  ): Promise<DeleteEndpointCommandOutput>;
  deleteEndpoint(
    args: DeleteEndpointCommandInput,
    cb: (err: any, data?: DeleteEndpointCommandOutput) => void
  ): void;
  deleteEndpoint(
    args: DeleteEndpointCommandInput,
    options: ComprehendRequestOptions,
    cb: (err: any, data?: DeleteEndpointCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteEntityRecognizerCommand}
   */
  deleteEntityRecognizer(
    args: DeleteEntityRecognizerCommandInput,
    options?: ComprehendRequestOptions
  ): Promise<DeleteEntityRecognizerCommandOutput>;
  deleteEntityRecognizer(
    args: DeleteEntityRecognizerCommandInput,
    cb: (err: any, data?: DeleteEntityRecognizerCommandOutput) => void
  ): void;
  deleteEntityRecognizer(
    args: DeleteEntityRecognizerCommandInput,
    options: ComprehendRequestOptions,
    cb: (err: any, data?: DeleteEntityRecognizerCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteFlywheelCommand}
   */
  deleteFlywheel(
    args: DeleteFlywheelCommandInput,
    options?: ComprehendRequestOptions
  ): Promise<DeleteFlywheelCommandOutput>;
  deleteFlywheel(
    args: DeleteFlywheelCommandInput,
    cb: (err: any, data?: DeleteFlywheelCommandOutput) => void
  ): void;
  deleteFlywheel(
    args: DeleteFlywheelCommandInput,
    options: ComprehendRequestOptions,
    cb: (err: any, data?: DeleteFlywheelCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteResourcePolicyCommand}
   */
  deleteResourcePolicy(
    args: DeleteResourcePolicyCommandInput,
    options?: ComprehendRequestOptions
  ): Promise<DeleteResourcePolicyCommandOutput>;
  deleteResourcePolicy(
    args: DeleteResourcePolicyCommandInput,
    cb: (err: any, data?: DeleteResourcePolicyCommandOutput) => void
  ): void;
  deleteResourcePolicy(
    args: DeleteResourcePolicyCommandInput,
    options: ComprehendRequestOptions,
    cb: (err: any, data?: DeleteResourcePolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeDatasetCommand}
   */
  describeDataset(
    args: DescribeDatasetCommandInput,
    options?: ComprehendRequestOptions
  ): Promise<DescribeDatasetCommandOutput>;
  describeDataset(
    args: DescribeDatasetCommandInput,
    cb: (err: any, data?: DescribeDatasetCommandOutput) => void
  ): void;
  describeDataset(
    args: DescribeDatasetCommandInput,
    options: ComprehendRequestOptions,
    cb: (err: any, data?: DescribeDatasetCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeDocumentClassificationJobCommand}
   */
  describeDocumentClassificationJob(
    args: DescribeDocumentClassificationJobCommandInput,
    options?: ComprehendRequestOptions
  ): Promise<DescribeDocumentClassificationJobCommandOutput>;
  describeDocumentClassificationJob(
    args: DescribeDocumentClassificationJobCommandInput,
    cb: (err: any, data?: DescribeDocumentClassificationJobCommandOutput) => void
  ): void;
  describeDocumentClassificationJob(
    args: DescribeDocumentClassificationJobCommandInput,
    options: ComprehendRequestOptions,
    cb: (err: any, data?: DescribeDocumentClassificationJobCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeDocumentClassifierCommand}
   */
  describeDocumentClassifier(
    args: DescribeDocumentClassifierCommandInput,
    options?: ComprehendRequestOptions
  ): Promise<DescribeDocumentClassifierCommandOutput>;
  describeDocumentClassifier(
    args: DescribeDocumentClassifierCommandInput,
    cb: (err: any, data?: DescribeDocumentClassifierCommandOutput) => void
  ): void;
  describeDocumentClassifier(
    args: DescribeDocumentClassifierCommandInput,
    options: ComprehendRequestOptions,
    cb: (err: any, data?: DescribeDocumentClassifierCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeDominantLanguageDetectionJobCommand}
   */
  describeDominantLanguageDetectionJob(
    args: DescribeDominantLanguageDetectionJobCommandInput,
    options?: ComprehendRequestOptions
  ): Promise<DescribeDominantLanguageDetectionJobCommandOutput>;
  describeDominantLanguageDetectionJob(
    args: DescribeDominantLanguageDetectionJobCommandInput,
    cb: (err: any, data?: DescribeDominantLanguageDetectionJobCommandOutput) => void
  ): void;
  describeDominantLanguageDetectionJob(
    args: DescribeDominantLanguageDetectionJobCommandInput,
    options: ComprehendRequestOptions,
    cb: (err: any, data?: DescribeDominantLanguageDetectionJobCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeEndpointCommand}
   */
  describeEndpoint(
    args: DescribeEndpointCommandInput,
    options?: ComprehendRequestOptions
  ): Promise<DescribeEndpointCommandOutput>;
  describeEndpoint(
    args: DescribeEndpointCommandInput,
    cb: (err: any, data?: DescribeEndpointCommandOutput) => void
  ): void;
  describeEndpoint(
    args: DescribeEndpointCommandInput,
    options: ComprehendRequestOptions,
    cb: (err: any, data?: DescribeEndpointCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeEntitiesDetectionJobCommand}
   */
  describeEntitiesDetectionJob(
    args: DescribeEntitiesDetectionJobCommandInput,
    options?: ComprehendRequestOptions
  ): Promise<DescribeEntitiesDetectionJobCommandOutput>;
  describeEntitiesDetectionJob(
    args: DescribeEntitiesDetectionJobCommandInput,
    cb: (err: any, data?: DescribeEntitiesDetectionJobCommandOutput) => void
  ): void;
  describeEntitiesDetectionJob(
    args: DescribeEntitiesDetectionJobCommandInput,
    options: ComprehendRequestOptions,
    cb: (err: any, data?: DescribeEntitiesDetectionJobCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeEntityRecognizerCommand}
   */
  describeEntityRecognizer(
    args: DescribeEntityRecognizerCommandInput,
    options?: ComprehendRequestOptions
  ): Promise<DescribeEntityRecognizerCommandOutput>;
  describeEntityRecognizer(
    args: DescribeEntityRecognizerCommandInput,
    cb: (err: any, data?: DescribeEntityRecognizerCommandOutput) => void
  ): void;
  describeEntityRecognizer(
    args: DescribeEntityRecognizerCommandInput,
    options: ComprehendRequestOptions,
    cb: (err: any, data?: DescribeEntityRecognizerCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeEventsDetectionJobCommand}
   */
  describeEventsDetectionJob(
    args: DescribeEventsDetectionJobCommandInput,
    options?: ComprehendRequestOptions
  ): Promise<DescribeEventsDetectionJobCommandOutput>;
  describeEventsDetectionJob(
    args: DescribeEventsDetectionJobCommandInput,
    cb: (err: any, data?: DescribeEventsDetectionJobCommandOutput) => void
  ): void;
  describeEventsDetectionJob(
    args: DescribeEventsDetectionJobCommandInput,
    options: ComprehendRequestOptions,
    cb: (err: any, data?: DescribeEventsDetectionJobCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeFlywheelCommand}
   */
  describeFlywheel(
    args: DescribeFlywheelCommandInput,
    options?: ComprehendRequestOptions
  ): Promise<DescribeFlywheelCommandOutput>;
  describeFlywheel(
    args: DescribeFlywheelCommandInput,
    cb: (err: any, data?: DescribeFlywheelCommandOutput) => void
  ): void;
  describeFlywheel(
    args: DescribeFlywheelCommandInput,
    options: ComprehendRequestOptions,
    cb: (err: any, data?: DescribeFlywheelCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeFlywheelIterationCommand}
   */
  describeFlywheelIteration(
    args: DescribeFlywheelIterationCommandInput,
    options?: ComprehendRequestOptions
  ): Promise<DescribeFlywheelIterationCommandOutput>;
  describeFlywheelIteration(
    args: DescribeFlywheelIterationCommandInput,
    cb: (err: any, data?: DescribeFlywheelIterationCommandOutput) => void
  ): void;
  describeFlywheelIteration(
    args: DescribeFlywheelIterationCommandInput,
    options: ComprehendRequestOptions,
    cb: (err: any, data?: DescribeFlywheelIterationCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeKeyPhrasesDetectionJobCommand}
   */
  describeKeyPhrasesDetectionJob(
    args: DescribeKeyPhrasesDetectionJobCommandInput,
    options?: ComprehendRequestOptions
  ): Promise<DescribeKeyPhrasesDetectionJobCommandOutput>;
  describeKeyPhrasesDetectionJob(
    args: DescribeKeyPhrasesDetectionJobCommandInput,
    cb: (err: any, data?: DescribeKeyPhrasesDetectionJobCommandOutput) => void
  ): void;
  describeKeyPhrasesDetectionJob(
    args: DescribeKeyPhrasesDetectionJobCommandInput,
    options: ComprehendRequestOptions,
    cb: (err: any, data?: DescribeKeyPhrasesDetectionJobCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribePiiEntitiesDetectionJobCommand}
   */
  describePiiEntitiesDetectionJob(
    args: DescribePiiEntitiesDetectionJobCommandInput,
    options?: ComprehendRequestOptions
  ): Promise<DescribePiiEntitiesDetectionJobCommandOutput>;
  describePiiEntitiesDetectionJob(
    args: DescribePiiEntitiesDetectionJobCommandInput,
    cb: (err: any, data?: DescribePiiEntitiesDetectionJobCommandOutput) => void
  ): void;
  describePiiEntitiesDetectionJob(
    args: DescribePiiEntitiesDetectionJobCommandInput,
    options: ComprehendRequestOptions,
    cb: (err: any, data?: DescribePiiEntitiesDetectionJobCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeResourcePolicyCommand}
   */
  describeResourcePolicy(
    args: DescribeResourcePolicyCommandInput,
    options?: ComprehendRequestOptions
  ): Promise<DescribeResourcePolicyCommandOutput>;
  describeResourcePolicy(
    args: DescribeResourcePolicyCommandInput,
    cb: (err: any, data?: DescribeResourcePolicyCommandOutput) => void
  ): void;
  describeResourcePolicy(
    args: DescribeResourcePolicyCommandInput,
    options: ComprehendRequestOptions,
    cb: (err: any, data?: DescribeResourcePolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeSentimentDetectionJobCommand}
   */
  describeSentimentDetectionJob(
    args: DescribeSentimentDetectionJobCommandInput,
    options?: ComprehendRequestOptions
  ): Promise<DescribeSentimentDetectionJobCommandOutput>;
  describeSentimentDetectionJob(
    args: DescribeSentimentDetectionJobCommandInput,
    cb: (err: any, data?: DescribeSentimentDetectionJobCommandOutput) => void
  ): void;
  describeSentimentDetectionJob(
    args: DescribeSentimentDetectionJobCommandInput,
    options: ComprehendRequestOptions,
    cb: (err: any, data?: DescribeSentimentDetectionJobCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeTargetedSentimentDetectionJobCommand}
   */
  describeTargetedSentimentDetectionJob(
    args: DescribeTargetedSentimentDetectionJobCommandInput,
    options?: ComprehendRequestOptions
  ): Promise<DescribeTargetedSentimentDetectionJobCommandOutput>;
  describeTargetedSentimentDetectionJob(
    args: DescribeTargetedSentimentDetectionJobCommandInput,
    cb: (err: any, data?: DescribeTargetedSentimentDetectionJobCommandOutput) => void
  ): void;
  describeTargetedSentimentDetectionJob(
    args: DescribeTargetedSentimentDetectionJobCommandInput,
    options: ComprehendRequestOptions,
    cb: (err: any, data?: DescribeTargetedSentimentDetectionJobCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeTopicsDetectionJobCommand}
   */
  describeTopicsDetectionJob(
    args: DescribeTopicsDetectionJobCommandInput,
    options?: ComprehendRequestOptions
  ): Promise<DescribeTopicsDetectionJobCommandOutput>;
  describeTopicsDetectionJob(
    args: DescribeTopicsDetectionJobCommandInput,
    cb: (err: any, data?: DescribeTopicsDetectionJobCommandOutput) => void
  ): void;
  describeTopicsDetectionJob(
    args: DescribeTopicsDetectionJobCommandInput,
    options: ComprehendRequestOptions,
    cb: (err: any, data?: DescribeTopicsDetectionJobCommandOutput) => void
  ): void;

  /**
   * @see {@link DetectDominantLanguageCommand}
   */
  detectDominantLanguage(
    args: DetectDominantLanguageCommandInput,
    options?: ComprehendRequestOptions
  ): Promise<DetectDominantLanguageCommandOutput>;
  detectDominantLanguage(
    args: DetectDominantLanguageCommandInput,
    cb: (err: any, data?: DetectDominantLanguageCommandOutput) => void
  ): void;
  detectDominantLanguage(
    args: DetectDominantLanguageCommandInput,
    options: ComprehendRequestOptions,
    cb: (err: any, data?: DetectDominantLanguageCommandOutput) => void
  ): void;

  /**
   * @see {@link DetectEntitiesCommand}
   */
  detectEntities(): Promise<DetectEntitiesCommandOutput>;
  detectEntities(
    args: DetectEntitiesCommandInput,
    options?: ComprehendRequestOptions
  ): Promise<DetectEntitiesCommandOutput>;
  detectEntities(
    args: DetectEntitiesCommandInput,
    cb: (err: any, data?: DetectEntitiesCommandOutput) => void
  ): void;
  detectEntities(
    args: DetectEntitiesCommandInput,
    options: ComprehendRequestOptions,
    cb: (err: any, data?: DetectEntitiesCommandOutput) => void
  ): void;

  /**
   * @see {@link DetectKeyPhrasesCommand}
   */
  detectKeyPhrases(
    args: DetectKeyPhrasesCommandInput,
    options?: ComprehendRequestOptions
  ): Promise<DetectKeyPhrasesCommandOutput>;
  detectKeyPhrases(
    args: DetectKeyPhrasesCommandInput,
    cb: (err: any, data?: DetectKeyPhrasesCommandOutput) => void
  ): void;
  detectKeyPhrases(
    args: DetectKeyPhrasesCommandInput,
    options: ComprehendRequestOptions,
    cb: (err: any, data?: DetectKeyPhrasesCommandOutput) => void
  ): void;

  /**
   * @see {@link DetectPiiEntitiesCommand}
   */
  detectPiiEntities(
    args: DetectPiiEntitiesCommandInput,
    options?: ComprehendRequestOptions
  ): Promise<DetectPiiEntitiesCommandOutput>;
  detectPiiEntities(
    args: DetectPiiEntitiesCommandInput,
    cb: (err: any, data?: DetectPiiEntitiesCommandOutput) => void
  ): void;
  detectPiiEntities(
    args: DetectPiiEntitiesCommandInput,
    options: ComprehendRequestOptions,
    cb: (err: any, data?: DetectPiiEntitiesCommandOutput) => void
  ): void;

  /**
   * @see {@link DetectSentimentCommand}
   */
  detectSentiment(
    args: DetectSentimentCommandInput,
    options?: ComprehendRequestOptions
  ): Promise<DetectSentimentCommandOutput>;
  detectSentiment(
    args: DetectSentimentCommandInput,
    cb: (err: any, data?: DetectSentimentCommandOutput) => void
  ): void;
  detectSentiment(
    args: DetectSentimentCommandInput,
    options: ComprehendRequestOptions,
    cb: (err: any, data?: DetectSentimentCommandOutput) => void
  ): void;

  /**
   * @see {@link DetectSyntaxCommand}
   */
  detectSyntax(
    args: DetectSyntaxCommandInput,
    options?: ComprehendRequestOptions
  ): Promise<DetectSyntaxCommandOutput>;
  detectSyntax(
    args: DetectSyntaxCommandInput,
    cb: (err: any, data?: DetectSyntaxCommandOutput) => void
  ): void;
  detectSyntax(
    args: DetectSyntaxCommandInput,
    options: ComprehendRequestOptions,
    cb: (err: any, data?: DetectSyntaxCommandOutput) => void
  ): void;

  /**
   * @see {@link DetectTargetedSentimentCommand}
   */
  detectTargetedSentiment(
    args: DetectTargetedSentimentCommandInput,
    options?: ComprehendRequestOptions
  ): Promise<DetectTargetedSentimentCommandOutput>;
  detectTargetedSentiment(
    args: DetectTargetedSentimentCommandInput,
    cb: (err: any, data?: DetectTargetedSentimentCommandOutput) => void
  ): void;
  detectTargetedSentiment(
    args: DetectTargetedSentimentCommandInput,
    options: ComprehendRequestOptions,
    cb: (err: any, data?: DetectTargetedSentimentCommandOutput) => void
  ): void;

  /**
   * @see {@link DetectToxicContentCommand}
   */
  detectToxicContent(
    args: DetectToxicContentCommandInput,
    options?: ComprehendRequestOptions
  ): Promise<DetectToxicContentCommandOutput>;
  detectToxicContent(
    args: DetectToxicContentCommandInput,
    cb: (err: any, data?: DetectToxicContentCommandOutput) => void
  ): void;
  detectToxicContent(
    args: DetectToxicContentCommandInput,
    options: ComprehendRequestOptions,
    cb: (err: any, data?: DetectToxicContentCommandOutput) => void
  ): void;

  /**
   * @see {@link ImportModelCommand}
   */
  importModel(
    args: ImportModelCommandInput,
    options?: ComprehendRequestOptions
  ): Promise<ImportModelCommandOutput>;
  importModel(
    args: ImportModelCommandInput,
    cb: (err: any, data?: ImportModelCommandOutput) => void
  ): void;
  importModel(
    args: ImportModelCommandInput,
    options: ComprehendRequestOptions,
    cb: (err: any, data?: ImportModelCommandOutput) => void
  ): void;

  /**
   * @see {@link ListDatasetsCommand}
   */
  listDatasets(): Promise<ListDatasetsCommandOutput>;
  listDatasets(
    args: ListDatasetsCommandInput,
    options?: ComprehendRequestOptions
  ): Promise<ListDatasetsCommandOutput>;
  listDatasets(
    args: ListDatasetsCommandInput,
    cb: (err: any, data?: ListDatasetsCommandOutput) => void
  ): void;
  listDatasets(
    args: ListDatasetsCommandInput,
    options: ComprehendRequestOptions,
    cb: (err: any, data?: ListDatasetsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListDocumentClassificationJobsCommand}
   */
  listDocumentClassificationJobs(): Promise<ListDocumentClassificationJobsCommandOutput>;
  listDocumentClassificationJobs(
    args: ListDocumentClassificationJobsCommandInput,
    options?: ComprehendRequestOptions
  ): Promise<ListDocumentClassificationJobsCommandOutput>;
  listDocumentClassificationJobs(
    args: ListDocumentClassificationJobsCommandInput,
    cb: (err: any, data?: ListDocumentClassificationJobsCommandOutput) => void
  ): void;
  listDocumentClassificationJobs(
    args: ListDocumentClassificationJobsCommandInput,
    options: ComprehendRequestOptions,
    cb: (err: any, data?: ListDocumentClassificationJobsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListDocumentClassifiersCommand}
   */
  listDocumentClassifiers(): Promise<ListDocumentClassifiersCommandOutput>;
  listDocumentClassifiers(
    args: ListDocumentClassifiersCommandInput,
    options?: ComprehendRequestOptions
  ): Promise<ListDocumentClassifiersCommandOutput>;
  listDocumentClassifiers(
    args: ListDocumentClassifiersCommandInput,
    cb: (err: any, data?: ListDocumentClassifiersCommandOutput) => void
  ): void;
  listDocumentClassifiers(
    args: ListDocumentClassifiersCommandInput,
    options: ComprehendRequestOptions,
    cb: (err: any, data?: ListDocumentClassifiersCommandOutput) => void
  ): void;

  /**
   * @see {@link ListDocumentClassifierSummariesCommand}
   */
  listDocumentClassifierSummaries(): Promise<ListDocumentClassifierSummariesCommandOutput>;
  listDocumentClassifierSummaries(
    args: ListDocumentClassifierSummariesCommandInput,
    options?: ComprehendRequestOptions
  ): Promise<ListDocumentClassifierSummariesCommandOutput>;
  listDocumentClassifierSummaries(
    args: ListDocumentClassifierSummariesCommandInput,
    cb: (err: any, data?: ListDocumentClassifierSummariesCommandOutput) => void
  ): void;
  listDocumentClassifierSummaries(
    args: ListDocumentClassifierSummariesCommandInput,
    options: ComprehendRequestOptions,
    cb: (err: any, data?: ListDocumentClassifierSummariesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListDominantLanguageDetectionJobsCommand}
   */
  listDominantLanguageDetectionJobs(): Promise<ListDominantLanguageDetectionJobsCommandOutput>;
  listDominantLanguageDetectionJobs(
    args: ListDominantLanguageDetectionJobsCommandInput,
    options?: ComprehendRequestOptions
  ): Promise<ListDominantLanguageDetectionJobsCommandOutput>;
  listDominantLanguageDetectionJobs(
    args: ListDominantLanguageDetectionJobsCommandInput,
    cb: (err: any, data?: ListDominantLanguageDetectionJobsCommandOutput) => void
  ): void;
  listDominantLanguageDetectionJobs(
    args: ListDominantLanguageDetectionJobsCommandInput,
    options: ComprehendRequestOptions,
    cb: (err: any, data?: ListDominantLanguageDetectionJobsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListEndpointsCommand}
   */
  listEndpoints(): Promise<ListEndpointsCommandOutput>;
  listEndpoints(
    args: ListEndpointsCommandInput,
    options?: ComprehendRequestOptions
  ): Promise<ListEndpointsCommandOutput>;
  listEndpoints(
    args: ListEndpointsCommandInput,
    cb: (err: any, data?: ListEndpointsCommandOutput) => void
  ): void;
  listEndpoints(
    args: ListEndpointsCommandInput,
    options: ComprehendRequestOptions,
    cb: (err: any, data?: ListEndpointsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListEntitiesDetectionJobsCommand}
   */
  listEntitiesDetectionJobs(): Promise<ListEntitiesDetectionJobsCommandOutput>;
  listEntitiesDetectionJobs(
    args: ListEntitiesDetectionJobsCommandInput,
    options?: ComprehendRequestOptions
  ): Promise<ListEntitiesDetectionJobsCommandOutput>;
  listEntitiesDetectionJobs(
    args: ListEntitiesDetectionJobsCommandInput,
    cb: (err: any, data?: ListEntitiesDetectionJobsCommandOutput) => void
  ): void;
  listEntitiesDetectionJobs(
    args: ListEntitiesDetectionJobsCommandInput,
    options: ComprehendRequestOptions,
    cb: (err: any, data?: ListEntitiesDetectionJobsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListEntityRecognizersCommand}
   */
  listEntityRecognizers(): Promise<ListEntityRecognizersCommandOutput>;
  listEntityRecognizers(
    args: ListEntityRecognizersCommandInput,
    options?: ComprehendRequestOptions
  ): Promise<ListEntityRecognizersCommandOutput>;
  listEntityRecognizers(
    args: ListEntityRecognizersCommandInput,
    cb: (err: any, data?: ListEntityRecognizersCommandOutput) => void
  ): void;
  listEntityRecognizers(
    args: ListEntityRecognizersCommandInput,
    options: ComprehendRequestOptions,
    cb: (err: any, data?: ListEntityRecognizersCommandOutput) => void
  ): void;

  /**
   * @see {@link ListEntityRecognizerSummariesCommand}
   */
  listEntityRecognizerSummaries(): Promise<ListEntityRecognizerSummariesCommandOutput>;
  listEntityRecognizerSummaries(
    args: ListEntityRecognizerSummariesCommandInput,
    options?: ComprehendRequestOptions
  ): Promise<ListEntityRecognizerSummariesCommandOutput>;
  listEntityRecognizerSummaries(
    args: ListEntityRecognizerSummariesCommandInput,
    cb: (err: any, data?: ListEntityRecognizerSummariesCommandOutput) => void
  ): void;
  listEntityRecognizerSummaries(
    args: ListEntityRecognizerSummariesCommandInput,
    options: ComprehendRequestOptions,
    cb: (err: any, data?: ListEntityRecognizerSummariesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListEventsDetectionJobsCommand}
   */
  listEventsDetectionJobs(): Promise<ListEventsDetectionJobsCommandOutput>;
  listEventsDetectionJobs(
    args: ListEventsDetectionJobsCommandInput,
    options?: ComprehendRequestOptions
  ): Promise<ListEventsDetectionJobsCommandOutput>;
  listEventsDetectionJobs(
    args: ListEventsDetectionJobsCommandInput,
    cb: (err: any, data?: ListEventsDetectionJobsCommandOutput) => void
  ): void;
  listEventsDetectionJobs(
    args: ListEventsDetectionJobsCommandInput,
    options: ComprehendRequestOptions,
    cb: (err: any, data?: ListEventsDetectionJobsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListFlywheelIterationHistoryCommand}
   */
  listFlywheelIterationHistory(
    args: ListFlywheelIterationHistoryCommandInput,
    options?: ComprehendRequestOptions
  ): Promise<ListFlywheelIterationHistoryCommandOutput>;
  listFlywheelIterationHistory(
    args: ListFlywheelIterationHistoryCommandInput,
    cb: (err: any, data?: ListFlywheelIterationHistoryCommandOutput) => void
  ): void;
  listFlywheelIterationHistory(
    args: ListFlywheelIterationHistoryCommandInput,
    options: ComprehendRequestOptions,
    cb: (err: any, data?: ListFlywheelIterationHistoryCommandOutput) => void
  ): void;

  /**
   * @see {@link ListFlywheelsCommand}
   */
  listFlywheels(): Promise<ListFlywheelsCommandOutput>;
  listFlywheels(
    args: ListFlywheelsCommandInput,
    options?: ComprehendRequestOptions
  ): Promise<ListFlywheelsCommandOutput>;
  listFlywheels(
    args: ListFlywheelsCommandInput,
    cb: (err: any, data?: ListFlywheelsCommandOutput) => void
  ): void;
  listFlywheels(
    args: ListFlywheelsCommandInput,
    options: ComprehendRequestOptions,
    cb: (err: any, data?: ListFlywheelsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListKeyPhrasesDetectionJobsCommand}
   */
  listKeyPhrasesDetectionJobs(): Promise<ListKeyPhrasesDetectionJobsCommandOutput>;
  listKeyPhrasesDetectionJobs(
    args: ListKeyPhrasesDetectionJobsCommandInput,
    options?: ComprehendRequestOptions
  ): Promise<ListKeyPhrasesDetectionJobsCommandOutput>;
  listKeyPhrasesDetectionJobs(
    args: ListKeyPhrasesDetectionJobsCommandInput,
    cb: (err: any, data?: ListKeyPhrasesDetectionJobsCommandOutput) => void
  ): void;
  listKeyPhrasesDetectionJobs(
    args: ListKeyPhrasesDetectionJobsCommandInput,
    options: ComprehendRequestOptions,
    cb: (err: any, data?: ListKeyPhrasesDetectionJobsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListPiiEntitiesDetectionJobsCommand}
   */
  listPiiEntitiesDetectionJobs(): Promise<ListPiiEntitiesDetectionJobsCommandOutput>;
  listPiiEntitiesDetectionJobs(
    args: ListPiiEntitiesDetectionJobsCommandInput,
    options?: ComprehendRequestOptions
  ): Promise<ListPiiEntitiesDetectionJobsCommandOutput>;
  listPiiEntitiesDetectionJobs(
    args: ListPiiEntitiesDetectionJobsCommandInput,
    cb: (err: any, data?: ListPiiEntitiesDetectionJobsCommandOutput) => void
  ): void;
  listPiiEntitiesDetectionJobs(
    args: ListPiiEntitiesDetectionJobsCommandInput,
    options: ComprehendRequestOptions,
    cb: (err: any, data?: ListPiiEntitiesDetectionJobsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListSentimentDetectionJobsCommand}
   */
  listSentimentDetectionJobs(): Promise<ListSentimentDetectionJobsCommandOutput>;
  listSentimentDetectionJobs(
    args: ListSentimentDetectionJobsCommandInput,
    options?: ComprehendRequestOptions
  ): Promise<ListSentimentDetectionJobsCommandOutput>;
  listSentimentDetectionJobs(
    args: ListSentimentDetectionJobsCommandInput,
    cb: (err: any, data?: ListSentimentDetectionJobsCommandOutput) => void
  ): void;
  listSentimentDetectionJobs(
    args: ListSentimentDetectionJobsCommandInput,
    options: ComprehendRequestOptions,
    cb: (err: any, data?: ListSentimentDetectionJobsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListTagsForResourceCommand}
   */
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    options?: ComprehendRequestOptions
  ): Promise<ListTagsForResourceCommandOutput>;
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    cb: (err: any, data?: ListTagsForResourceCommandOutput) => void
  ): void;
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    options: ComprehendRequestOptions,
    cb: (err: any, data?: ListTagsForResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link ListTargetedSentimentDetectionJobsCommand}
   */
  listTargetedSentimentDetectionJobs(): Promise<ListTargetedSentimentDetectionJobsCommandOutput>;
  listTargetedSentimentDetectionJobs(
    args: ListTargetedSentimentDetectionJobsCommandInput,
    options?: ComprehendRequestOptions
  ): Promise<ListTargetedSentimentDetectionJobsCommandOutput>;
  listTargetedSentimentDetectionJobs(
    args: ListTargetedSentimentDetectionJobsCommandInput,
    cb: (err: any, data?: ListTargetedSentimentDetectionJobsCommandOutput) => void
  ): void;
  listTargetedSentimentDetectionJobs(
    args: ListTargetedSentimentDetectionJobsCommandInput,
    options: ComprehendRequestOptions,
    cb: (err: any, data?: ListTargetedSentimentDetectionJobsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListTopicsDetectionJobsCommand}
   */
  listTopicsDetectionJobs(): Promise<ListTopicsDetectionJobsCommandOutput>;
  listTopicsDetectionJobs(
    args: ListTopicsDetectionJobsCommandInput,
    options?: ComprehendRequestOptions
  ): Promise<ListTopicsDetectionJobsCommandOutput>;
  listTopicsDetectionJobs(
    args: ListTopicsDetectionJobsCommandInput,
    cb: (err: any, data?: ListTopicsDetectionJobsCommandOutput) => void
  ): void;
  listTopicsDetectionJobs(
    args: ListTopicsDetectionJobsCommandInput,
    options: ComprehendRequestOptions,
    cb: (err: any, data?: ListTopicsDetectionJobsCommandOutput) => void
  ): void;

  /**
   * @see {@link PutResourcePolicyCommand}
   */
  putResourcePolicy(
    args: PutResourcePolicyCommandInput,
    options?: ComprehendRequestOptions
  ): Promise<PutResourcePolicyCommandOutput>;
  putResourcePolicy(
    args: PutResourcePolicyCommandInput,
    cb: (err: any, data?: PutResourcePolicyCommandOutput) => void
  ): void;
  putResourcePolicy(
    args: PutResourcePolicyCommandInput,
    options: ComprehendRequestOptions,
    cb: (err: any, data?: PutResourcePolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link StartDocumentClassificationJobCommand}
   */
  startDocumentClassificationJob(
    args: StartDocumentClassificationJobCommandInput,
    options?: ComprehendRequestOptions
  ): Promise<StartDocumentClassificationJobCommandOutput>;
  startDocumentClassificationJob(
    args: StartDocumentClassificationJobCommandInput,
    cb: (err: any, data?: StartDocumentClassificationJobCommandOutput) => void
  ): void;
  startDocumentClassificationJob(
    args: StartDocumentClassificationJobCommandInput,
    options: ComprehendRequestOptions,
    cb: (err: any, data?: StartDocumentClassificationJobCommandOutput) => void
  ): void;

  /**
   * @see {@link StartDominantLanguageDetectionJobCommand}
   */
  startDominantLanguageDetectionJob(
    args: StartDominantLanguageDetectionJobCommandInput,
    options?: ComprehendRequestOptions
  ): Promise<StartDominantLanguageDetectionJobCommandOutput>;
  startDominantLanguageDetectionJob(
    args: StartDominantLanguageDetectionJobCommandInput,
    cb: (err: any, data?: StartDominantLanguageDetectionJobCommandOutput) => void
  ): void;
  startDominantLanguageDetectionJob(
    args: StartDominantLanguageDetectionJobCommandInput,
    options: ComprehendRequestOptions,
    cb: (err: any, data?: StartDominantLanguageDetectionJobCommandOutput) => void
  ): void;

  /**
   * @see {@link StartEntitiesDetectionJobCommand}
   */
  startEntitiesDetectionJob(
    args: StartEntitiesDetectionJobCommandInput,
    options?: ComprehendRequestOptions
  ): Promise<StartEntitiesDetectionJobCommandOutput>;
  startEntitiesDetectionJob(
    args: StartEntitiesDetectionJobCommandInput,
    cb: (err: any, data?: StartEntitiesDetectionJobCommandOutput) => void
  ): void;
  startEntitiesDetectionJob(
    args: StartEntitiesDetectionJobCommandInput,
    options: ComprehendRequestOptions,
    cb: (err: any, data?: StartEntitiesDetectionJobCommandOutput) => void
  ): void;

  /**
   * @see {@link StartEventsDetectionJobCommand}
   */
  startEventsDetectionJob(
    args: StartEventsDetectionJobCommandInput,
    options?: ComprehendRequestOptions
  ): Promise<StartEventsDetectionJobCommandOutput>;
  startEventsDetectionJob(
    args: StartEventsDetectionJobCommandInput,
    cb: (err: any, data?: StartEventsDetectionJobCommandOutput) => void
  ): void;
  startEventsDetectionJob(
    args: StartEventsDetectionJobCommandInput,
    options: ComprehendRequestOptions,
    cb: (err: any, data?: StartEventsDetectionJobCommandOutput) => void
  ): void;

  /**
   * @see {@link StartFlywheelIterationCommand}
   */
  startFlywheelIteration(
    args: StartFlywheelIterationCommandInput,
    options?: ComprehendRequestOptions
  ): Promise<StartFlywheelIterationCommandOutput>;
  startFlywheelIteration(
    args: StartFlywheelIterationCommandInput,
    cb: (err: any, data?: StartFlywheelIterationCommandOutput) => void
  ): void;
  startFlywheelIteration(
    args: StartFlywheelIterationCommandInput,
    options: ComprehendRequestOptions,
    cb: (err: any, data?: StartFlywheelIterationCommandOutput) => void
  ): void;

  /**
   * @see {@link StartKeyPhrasesDetectionJobCommand}
   */
  startKeyPhrasesDetectionJob(
    args: StartKeyPhrasesDetectionJobCommandInput,
    options?: ComprehendRequestOptions
  ): Promise<StartKeyPhrasesDetectionJobCommandOutput>;
  startKeyPhrasesDetectionJob(
    args: StartKeyPhrasesDetectionJobCommandInput,
    cb: (err: any, data?: StartKeyPhrasesDetectionJobCommandOutput) => void
  ): void;
  startKeyPhrasesDetectionJob(
    args: StartKeyPhrasesDetectionJobCommandInput,
    options: ComprehendRequestOptions,
    cb: (err: any, data?: StartKeyPhrasesDetectionJobCommandOutput) => void
  ): void;

  /**
   * @see {@link StartPiiEntitiesDetectionJobCommand}
   */
  startPiiEntitiesDetectionJob(
    args: StartPiiEntitiesDetectionJobCommandInput,
    options?: ComprehendRequestOptions
  ): Promise<StartPiiEntitiesDetectionJobCommandOutput>;
  startPiiEntitiesDetectionJob(
    args: StartPiiEntitiesDetectionJobCommandInput,
    cb: (err: any, data?: StartPiiEntitiesDetectionJobCommandOutput) => void
  ): void;
  startPiiEntitiesDetectionJob(
    args: StartPiiEntitiesDetectionJobCommandInput,
    options: ComprehendRequestOptions,
    cb: (err: any, data?: StartPiiEntitiesDetectionJobCommandOutput) => void
  ): void;

  /**
   * @see {@link StartSentimentDetectionJobCommand}
   */
  startSentimentDetectionJob(
    args: StartSentimentDetectionJobCommandInput,
    options?: ComprehendRequestOptions
  ): Promise<StartSentimentDetectionJobCommandOutput>;
  startSentimentDetectionJob(
    args: StartSentimentDetectionJobCommandInput,
    cb: (err: any, data?: StartSentimentDetectionJobCommandOutput) => void
  ): void;
  startSentimentDetectionJob(
    args: StartSentimentDetectionJobCommandInput,
    options: ComprehendRequestOptions,
    cb: (err: any, data?: StartSentimentDetectionJobCommandOutput) => void
  ): void;

  /**
   * @see {@link StartTargetedSentimentDetectionJobCommand}
   */
  startTargetedSentimentDetectionJob(
    args: StartTargetedSentimentDetectionJobCommandInput,
    options?: ComprehendRequestOptions
  ): Promise<StartTargetedSentimentDetectionJobCommandOutput>;
  startTargetedSentimentDetectionJob(
    args: StartTargetedSentimentDetectionJobCommandInput,
    cb: (err: any, data?: StartTargetedSentimentDetectionJobCommandOutput) => void
  ): void;
  startTargetedSentimentDetectionJob(
    args: StartTargetedSentimentDetectionJobCommandInput,
    options: ComprehendRequestOptions,
    cb: (err: any, data?: StartTargetedSentimentDetectionJobCommandOutput) => void
  ): void;

  /**
   * @see {@link StartTopicsDetectionJobCommand}
   */
  startTopicsDetectionJob(
    args: StartTopicsDetectionJobCommandInput,
    options?: ComprehendRequestOptions
  ): Promise<StartTopicsDetectionJobCommandOutput>;
  startTopicsDetectionJob(
    args: StartTopicsDetectionJobCommandInput,
    cb: (err: any, data?: StartTopicsDetectionJobCommandOutput) => void
  ): void;
  startTopicsDetectionJob(
    args: StartTopicsDetectionJobCommandInput,
    options: ComprehendRequestOptions,
    cb: (err: any, data?: StartTopicsDetectionJobCommandOutput) => void
  ): void;

  /**
   * @see {@link StopDominantLanguageDetectionJobCommand}
   */
  stopDominantLanguageDetectionJob(
    args: StopDominantLanguageDetectionJobCommandInput,
    options?: ComprehendRequestOptions
  ): Promise<StopDominantLanguageDetectionJobCommandOutput>;
  stopDominantLanguageDetectionJob(
    args: StopDominantLanguageDetectionJobCommandInput,
    cb: (err: any, data?: StopDominantLanguageDetectionJobCommandOutput) => void
  ): void;
  stopDominantLanguageDetectionJob(
    args: StopDominantLanguageDetectionJobCommandInput,
    options: ComprehendRequestOptions,
    cb: (err: any, data?: StopDominantLanguageDetectionJobCommandOutput) => void
  ): void;

  /**
   * @see {@link StopEntitiesDetectionJobCommand}
   */
  stopEntitiesDetectionJob(
    args: StopEntitiesDetectionJobCommandInput,
    options?: ComprehendRequestOptions
  ): Promise<StopEntitiesDetectionJobCommandOutput>;
  stopEntitiesDetectionJob(
    args: StopEntitiesDetectionJobCommandInput,
    cb: (err: any, data?: StopEntitiesDetectionJobCommandOutput) => void
  ): void;
  stopEntitiesDetectionJob(
    args: StopEntitiesDetectionJobCommandInput,
    options: ComprehendRequestOptions,
    cb: (err: any, data?: StopEntitiesDetectionJobCommandOutput) => void
  ): void;

  /**
   * @see {@link StopEventsDetectionJobCommand}
   */
  stopEventsDetectionJob(
    args: StopEventsDetectionJobCommandInput,
    options?: ComprehendRequestOptions
  ): Promise<StopEventsDetectionJobCommandOutput>;
  stopEventsDetectionJob(
    args: StopEventsDetectionJobCommandInput,
    cb: (err: any, data?: StopEventsDetectionJobCommandOutput) => void
  ): void;
  stopEventsDetectionJob(
    args: StopEventsDetectionJobCommandInput,
    options: ComprehendRequestOptions,
    cb: (err: any, data?: StopEventsDetectionJobCommandOutput) => void
  ): void;

  /**
   * @see {@link StopKeyPhrasesDetectionJobCommand}
   */
  stopKeyPhrasesDetectionJob(
    args: StopKeyPhrasesDetectionJobCommandInput,
    options?: ComprehendRequestOptions
  ): Promise<StopKeyPhrasesDetectionJobCommandOutput>;
  stopKeyPhrasesDetectionJob(
    args: StopKeyPhrasesDetectionJobCommandInput,
    cb: (err: any, data?: StopKeyPhrasesDetectionJobCommandOutput) => void
  ): void;
  stopKeyPhrasesDetectionJob(
    args: StopKeyPhrasesDetectionJobCommandInput,
    options: ComprehendRequestOptions,
    cb: (err: any, data?: StopKeyPhrasesDetectionJobCommandOutput) => void
  ): void;

  /**
   * @see {@link StopPiiEntitiesDetectionJobCommand}
   */
  stopPiiEntitiesDetectionJob(
    args: StopPiiEntitiesDetectionJobCommandInput,
    options?: ComprehendRequestOptions
  ): Promise<StopPiiEntitiesDetectionJobCommandOutput>;
  stopPiiEntitiesDetectionJob(
    args: StopPiiEntitiesDetectionJobCommandInput,
    cb: (err: any, data?: StopPiiEntitiesDetectionJobCommandOutput) => void
  ): void;
  stopPiiEntitiesDetectionJob(
    args: StopPiiEntitiesDetectionJobCommandInput,
    options: ComprehendRequestOptions,
    cb: (err: any, data?: StopPiiEntitiesDetectionJobCommandOutput) => void
  ): void;

  /**
   * @see {@link StopSentimentDetectionJobCommand}
   */
  stopSentimentDetectionJob(
    args: StopSentimentDetectionJobCommandInput,
    options?: ComprehendRequestOptions
  ): Promise<StopSentimentDetectionJobCommandOutput>;
  stopSentimentDetectionJob(
    args: StopSentimentDetectionJobCommandInput,
    cb: (err: any, data?: StopSentimentDetectionJobCommandOutput) => void
  ): void;
  stopSentimentDetectionJob(
    args: StopSentimentDetectionJobCommandInput,
    options: ComprehendRequestOptions,
    cb: (err: any, data?: StopSentimentDetectionJobCommandOutput) => void
  ): void;

  /**
   * @see {@link StopTargetedSentimentDetectionJobCommand}
   */
  stopTargetedSentimentDetectionJob(
    args: StopTargetedSentimentDetectionJobCommandInput,
    options?: ComprehendRequestOptions
  ): Promise<StopTargetedSentimentDetectionJobCommandOutput>;
  stopTargetedSentimentDetectionJob(
    args: StopTargetedSentimentDetectionJobCommandInput,
    cb: (err: any, data?: StopTargetedSentimentDetectionJobCommandOutput) => void
  ): void;
  stopTargetedSentimentDetectionJob(
    args: StopTargetedSentimentDetectionJobCommandInput,
    options: ComprehendRequestOptions,
    cb: (err: any, data?: StopTargetedSentimentDetectionJobCommandOutput) => void
  ): void;

  /**
   * @see {@link StopTrainingDocumentClassifierCommand}
   */
  stopTrainingDocumentClassifier(
    args: StopTrainingDocumentClassifierCommandInput,
    options?: ComprehendRequestOptions
  ): Promise<StopTrainingDocumentClassifierCommandOutput>;
  stopTrainingDocumentClassifier(
    args: StopTrainingDocumentClassifierCommandInput,
    cb: (err: any, data?: StopTrainingDocumentClassifierCommandOutput) => void
  ): void;
  stopTrainingDocumentClassifier(
    args: StopTrainingDocumentClassifierCommandInput,
    options: ComprehendRequestOptions,
    cb: (err: any, data?: StopTrainingDocumentClassifierCommandOutput) => void
  ): void;

  /**
   * @see {@link StopTrainingEntityRecognizerCommand}
   */
  stopTrainingEntityRecognizer(
    args: StopTrainingEntityRecognizerCommandInput,
    options?: ComprehendRequestOptions
  ): Promise<StopTrainingEntityRecognizerCommandOutput>;
  stopTrainingEntityRecognizer(
    args: StopTrainingEntityRecognizerCommandInput,
    cb: (err: any, data?: StopTrainingEntityRecognizerCommandOutput) => void
  ): void;
  stopTrainingEntityRecognizer(
    args: StopTrainingEntityRecognizerCommandInput,
    options: ComprehendRequestOptions,
    cb: (err: any, data?: StopTrainingEntityRecognizerCommandOutput) => void
  ): void;

  /**
   * @see {@link TagResourceCommand}
   */
  tagResource(
    args: TagResourceCommandInput,
    options?: ComprehendRequestOptions
  ): Promise<TagResourceCommandOutput>;
  tagResource(
    args: TagResourceCommandInput,
    cb: (err: any, data?: TagResourceCommandOutput) => void
  ): void;
  tagResource(
    args: TagResourceCommandInput,
    options: ComprehendRequestOptions,
    cb: (err: any, data?: TagResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link UntagResourceCommand}
   */
  untagResource(
    args: UntagResourceCommandInput,
    options?: ComprehendRequestOptions
  ): Promise<UntagResourceCommandOutput>;
  untagResource(
    args: UntagResourceCommandInput,
    cb: (err: any, data?: UntagResourceCommandOutput) => void
  ): void;
  untagResource(
    args: UntagResourceCommandInput,
    options: ComprehendRequestOptions,
    cb: (err: any, data?: UntagResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateEndpointCommand}
   */
  updateEndpoint(
    args: UpdateEndpointCommandInput,
    options?: ComprehendRequestOptions
  ): Promise<UpdateEndpointCommandOutput>;
  updateEndpoint(
    args: UpdateEndpointCommandInput,
    cb: (err: any, data?: UpdateEndpointCommandOutput) => void
  ): void;
  updateEndpoint(
    args: UpdateEndpointCommandInput,
    options: ComprehendRequestOptions,
    cb: (err: any, data?: UpdateEndpointCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateFlywheelCommand}
   */
  updateFlywheel(
    args: UpdateFlywheelCommandInput,
    options?: ComprehendRequestOptions
  ): Promise<UpdateFlywheelCommandOutput>;
  updateFlywheel(
    args: UpdateFlywheelCommandInput,
    cb: (err: any, data?: UpdateFlywheelCommandOutput) => void
  ): void;
  updateFlywheel(
    args: UpdateFlywheelCommandInput,
    options: ComprehendRequestOptions,
    cb: (err: any, data?: UpdateFlywheelCommandOutput) => void
  ): void;

  /**
   * @see {@link ListDatasetsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListDatasetsCommandOutput}.
   */
  paginateListDatasets(
    args?: ListDatasetsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<ListDatasetsCommandOutput>;

  /**
   * @see {@link ListDocumentClassificationJobsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListDocumentClassificationJobsCommandOutput}.
   */
  paginateListDocumentClassificationJobs(
    args?: ListDocumentClassificationJobsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<ListDocumentClassificationJobsCommandOutput>;

  /**
   * @see {@link ListDocumentClassifiersCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListDocumentClassifiersCommandOutput}.
   */
  paginateListDocumentClassifiers(
    args?: ListDocumentClassifiersCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<ListDocumentClassifiersCommandOutput>;

  /**
   * @see {@link ListDocumentClassifierSummariesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListDocumentClassifierSummariesCommandOutput}.
   */
  paginateListDocumentClassifierSummaries(
    args?: ListDocumentClassifierSummariesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<ListDocumentClassifierSummariesCommandOutput>;

  /**
   * @see {@link ListDominantLanguageDetectionJobsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListDominantLanguageDetectionJobsCommandOutput}.
   */
  paginateListDominantLanguageDetectionJobs(
    args?: ListDominantLanguageDetectionJobsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<ListDominantLanguageDetectionJobsCommandOutput>;

  /**
   * @see {@link ListEndpointsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListEndpointsCommandOutput}.
   */
  paginateListEndpoints(
    args?: ListEndpointsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListEndpointsCommandOutput, NonNullable<ListEndpointsCommandOutput["EndpointPropertiesList"]>[number]>;

  /**
   * @see {@link ListEntitiesDetectionJobsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListEntitiesDetectionJobsCommandOutput}.
   */
  paginateListEntitiesDetectionJobs(
    args?: ListEntitiesDetectionJobsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<ListEntitiesDetectionJobsCommandOutput>;

  /**
   * @see {@link ListEntityRecognizersCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListEntityRecognizersCommandOutput}.
   */
  paginateListEntityRecognizers(
    args?: ListEntityRecognizersCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<ListEntityRecognizersCommandOutput>;

  /**
   * @see {@link ListEntityRecognizerSummariesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListEntityRecognizerSummariesCommandOutput}.
   */
  paginateListEntityRecognizerSummaries(
    args?: ListEntityRecognizerSummariesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<ListEntityRecognizerSummariesCommandOutput>;

  /**
   * @see {@link ListEventsDetectionJobsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListEventsDetectionJobsCommandOutput}.
   */
  paginateListEventsDetectionJobs(
    args?: ListEventsDetectionJobsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<ListEventsDetectionJobsCommandOutput>;

  /**
   * @see {@link ListFlywheelIterationHistoryCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListFlywheelIterationHistoryCommandOutput}.
   */
  paginateListFlywheelIterationHistory(
    args: ListFlywheelIterationHistoryCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<ListFlywheelIterationHistoryCommandOutput>;

  /**
   * @see {@link ListFlywheelsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListFlywheelsCommandOutput}.
   */
  paginateListFlywheels(
    args?: ListFlywheelsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<ListFlywheelsCommandOutput>;

  /**
   * @see {@link ListKeyPhrasesDetectionJobsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListKeyPhrasesDetectionJobsCommandOutput}.
   */
  paginateListKeyPhrasesDetectionJobs(
    args?: ListKeyPhrasesDetectionJobsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<ListKeyPhrasesDetectionJobsCommandOutput>;

  /**
   * @see {@link ListPiiEntitiesDetectionJobsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListPiiEntitiesDetectionJobsCommandOutput}.
   */
  paginateListPiiEntitiesDetectionJobs(
    args?: ListPiiEntitiesDetectionJobsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListPiiEntitiesDetectionJobsCommandOutput, NonNullable<ListPiiEntitiesDetectionJobsCommandOutput["PiiEntitiesDetectionJobPropertiesList"]>[number]>;

  /**
   * @see {@link ListSentimentDetectionJobsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListSentimentDetectionJobsCommandOutput}.
   */
  paginateListSentimentDetectionJobs(
    args?: ListSentimentDetectionJobsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<ListSentimentDetectionJobsCommandOutput>;

  /**
   * @see {@link ListTargetedSentimentDetectionJobsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListTargetedSentimentDetectionJobsCommandOutput}.
   */
  paginateListTargetedSentimentDetectionJobs(
    args?: ListTargetedSentimentDetectionJobsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<ListTargetedSentimentDetectionJobsCommandOutput>;

  /**
   * @see {@link ListTopicsDetectionJobsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListTopicsDetectionJobsCommandOutput}.
   */
  paginateListTopicsDetectionJobs(
    args?: ListTopicsDetectionJobsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<ListTopicsDetectionJobsCommandOutput>;
}

/**
 * Amazon Comprehend is an Amazon Web Services service for gaining insight into the content of documents. Use these actions to determine
 * the topics contained in your documents, the topics they discuss, the predominant sentiment expressed in them, the predominant language
 * used, and more.
 *
 * @public
 */
export class Comprehend extends ComprehendClient implements Comprehend {}
createAggregatedClient(commands, Comprehend, { paginators });
