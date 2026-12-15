// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { StartLabelDetectionRequest, StartLabelDetectionResponse } from "../models/models_0";
import { StartLabelDetection$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link StartLabelDetectionCommand}.
 */
export interface StartLabelDetectionCommandInput extends StartLabelDetectionRequest {}
/**
 * @public
 *
 * The output of {@link StartLabelDetectionCommand}.
 */
export interface StartLabelDetectionCommandOutput extends StartLabelDetectionResponse, __MetadataBearer {}

/**
 * Starts asynchronous detection of labels in a stored video.
 *
 * Amazon Rekognition Video can detect labels in a video. Labels are instances of real-world entities. This includes objects like flower,
 * tree, and table; events like wedding, graduation, and birthday party; concepts like landscape, evening, and nature; and activities like
 * a person getting out of a car or a person skiing.
 *
 * The video must be stored in an Amazon S3 bucket. Use Video to specify the bucket name and the filename of the video.
 * `StartLabelDetection` returns a job identifier (`JobId`) which you use to get the results of the operation. When label detection is
 * finished, Amazon Rekognition Video publishes a completion status to the Amazon Simple Notification Service topic that you specify in
 * `NotificationChannel`.
 *
 * To get the results of the label detection operation, first check that the status value published to the Amazon SNS topic is
 * `SUCCEEDED`. If so, call GetLabelDetection and pass the job identifier (`JobId`) from the initial call to `StartLabelDetection`.
 *
 * *Optional Parameters*
 *
 * `StartLabelDetection` has the `GENERAL_LABELS` Feature applied by default. This feature allows you to provide filtering criteria to the
 * `Settings` parameter. You can filter with sets of individual labels or with label categories. You can specify inclusive filters,
 * exclusive filters, or a combination of inclusive and exclusive filters. For more information on filtering, see [Detecting labels in a
 * video](https://docs.aws.amazon.com/rekognition/latest/dg/labels-detecting-labels-video.html).
 *
 * You can specify `MinConfidence` to control the confidence threshold for the labels returned. The default is 50.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { RekognitionClient, StartLabelDetectionCommand } from "@aws-sdk/client-rekognition"; // ES Modules import
 * // const { RekognitionClient, StartLabelDetectionCommand } = require("@aws-sdk/client-rekognition"); // CommonJS import
 * // import type { RekognitionClientConfig } from "@aws-sdk/client-rekognition";
 * const config = {}; // type is RekognitionClientConfig
 * const client = new RekognitionClient(config);
 * const input = { // StartLabelDetectionRequest
 *   Video: { // Video
 *     S3Object: { // S3Object
 *       Bucket: "STRING_VALUE",
 *       Name: "STRING_VALUE",
 *       Version: "STRING_VALUE",
 *     },
 *   },
 *   ClientRequestToken: "STRING_VALUE",
 *   MinConfidence: Number("float"),
 *   NotificationChannel: { // NotificationChannel
 *     SNSTopicArn: "STRING_VALUE", // required
 *     RoleArn: "STRING_VALUE", // required
 *   },
 *   JobTag: "STRING_VALUE",
 *   Features: [ // LabelDetectionFeatureList
 *     "GENERAL_LABELS",
 *   ],
 *   Settings: { // LabelDetectionSettings
 *     GeneralLabels: { // GeneralLabelsSettings
 *       LabelInclusionFilters: [ // GeneralLabelsFilterList
 *         "STRING_VALUE",
 *       ],
 *       LabelExclusionFilters: [
 *         "STRING_VALUE",
 *       ],
 *       LabelCategoryInclusionFilters: [
 *         "STRING_VALUE",
 *       ],
 *       LabelCategoryExclusionFilters: [
 *         "STRING_VALUE",
 *       ],
 *     },
 *   },
 * };
 * const command = new StartLabelDetectionCommand(input);
 * const response = await client.send(command);
 * // { // StartLabelDetectionResponse
 * //   JobId: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param StartLabelDetectionCommandInput - {@link StartLabelDetectionCommandInput}
 * @returns {@link StartLabelDetectionCommandOutput}
 * @see {@link StartLabelDetectionCommandInput} for command's `input` shape.
 * @see {@link StartLabelDetectionCommandOutput} for command's `response` shape.
 * @see {@link RekognitionClientResolvedConfig | config} for RekognitionClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *
 * You are not authorized to perform the action.
 *
 * @throws {@link IdempotentParameterMismatchException} (client fault)
 *
 * A `ClientRequestToken` input parameter was reused with an operation, but at least one of the other input parameters is different from
 * the previous call to the operation.
 *
 * @throws {@link InternalServerError} (server fault)
 *
 * Amazon Rekognition experienced a service issue. Try your call again.
 *
 * @throws {@link InvalidParameterException} (client fault)
 *
 * Input parameter violated a constraint. Validate your parameter before calling the API operation again.
 *
 * @throws {@link InvalidS3ObjectException} (client fault)
 *
 * Amazon Rekognition is unable to access the S3 object specified in the request.
 *
 * @throws {@link LimitExceededException} (client fault)
 *
 * An Amazon Rekognition service limit was exceeded. For example, if you start too many jobs concurrently, subsequent calls to start
 * operations (ex: `StartLabelDetection`) will raise a `LimitExceededException` exception (HTTP status code: 400) until the number of
 * concurrently running jobs is below the Amazon Rekognition service limit.
 *
 * @throws {@link ProvisionedThroughputExceededException} (client fault)
 *
 * The number of requests exceeded your throughput limit. If you want to increase this limit, contact Amazon Rekognition.
 *
 * @throws {@link ThrottlingException} (server fault)
 *
 * Amazon Rekognition is temporarily unable to process the request. Try your call again.
 *
 * @throws {@link VideoTooLargeException} (client fault)
 *
 * The file size or duration of the supplied media is too large. The maximum file size is 10GB. The maximum duration is 6 hours.
 *
 * @throws {@link RekognitionServiceException}
 *
 * Base exception class for all service exceptions from Rekognition service.
 *
 * @public
 */
export class StartLabelDetectionCommand extends command<StartLabelDetectionCommandInput, StartLabelDetectionCommandOutput>(
  _ep0,
  _mw0,
  "StartLabelDetection",
  StartLabelDetection$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: StartLabelDetectionRequest;
      output: StartLabelDetectionResponse;
    };
    sdk: {
      input: StartLabelDetectionCommandInput;
      output: StartLabelDetectionCommandOutput;
    };
  };
}
