// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { DescribeImageScanFindingsRequest, DescribeImageScanFindingsResponse } from "../models/models_0";
import { DescribeImageScanFindings$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DescribeImageScanFindingsCommand}.
 */
export interface DescribeImageScanFindingsCommandInput extends DescribeImageScanFindingsRequest {}
/**
 * @public
 *
 * The output of {@link DescribeImageScanFindingsCommand}.
 */
export interface DescribeImageScanFindingsCommandOutput extends DescribeImageScanFindingsResponse, __MetadataBearer {}

/**
 * <p>Returns the scan status and vulnerability findings for an image in a premium repository.
 *          Images in premium repositories are scanned automatically when they're pushed, and are
 *          rescanned as new vulnerabilities are published. Image scanning isn't currently supported
 *          for free repositories.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ECRPUBLICClient, DescribeImageScanFindingsCommand } from "@aws-sdk/client-ecr-public"; // ES Modules import
 * // const { ECRPUBLICClient, DescribeImageScanFindingsCommand } = require("@aws-sdk/client-ecr-public"); // CommonJS import
 * // import type { ECRPUBLICClientConfig } from "@aws-sdk/client-ecr-public";
 * const config = {}; // type is ECRPUBLICClientConfig
 * const client = new ECRPUBLICClient(config);
 * const input = { // DescribeImageScanFindingsRequest
 *   registryId: "STRING_VALUE",
 *   repositoryName: "STRING_VALUE", // required
 *   repositoryType: "FREE" || "PREMIUM",
 *   imageId: { // ImageIdentifier
 *     imageDigest: "STRING_VALUE",
 *     imageTag: "STRING_VALUE",
 *   },
 *   nextToken: "STRING_VALUE",
 *   maxResults: Number("int"),
 * };
 * const command = new DescribeImageScanFindingsCommand(input);
 * const response = await client.send(command);
 * // { // DescribeImageScanFindingsResponse
 * //   registryId: "STRING_VALUE",
 * //   repositoryName: "STRING_VALUE",
 * //   imageId: { // ImageIdentifier
 * //     imageDigest: "STRING_VALUE",
 * //     imageTag: "STRING_VALUE",
 * //   },
 * //   imageScanStatus: { // ImageScanStatus
 * //     status: "FAILED" || "UNSUPPORTED_IMAGE" || "ACTIVE" || "COMPLETE" || "PENDING" || "SCAN_ELIGIBILITY_EXPIRED" || "FINDINGS_UNAVAILABLE",
 * //     description: "STRING_VALUE",
 * //   },
 * //   imageScanFindings: { // ImageScanFindings
 * //     imageScanCompletedAt: new Date("TIMESTAMP"),
 * //     vulnerabilitySourceUpdatedAt: new Date("TIMESTAMP"),
 * //     findingSeverityCounts: { // FindingSeverityCounts
 * //       "<keys>": Number("int"),
 * //     },
 * //     findings: [ // ImageScanFindingList
 * //       { // ImageScanFinding
 * //         awsAccountId: "STRING_VALUE",
 * //         findingId: "STRING_VALUE",
 * //         description: "STRING_VALUE",
 * //         firstObservedAt: new Date("TIMESTAMP"),
 * //         lastObservedAt: new Date("TIMESTAMP"),
 * //         packageVulnerabilityDetails: { // PackageVulnerabilityDetails
 * //           cvss: [ // CvssScoreList
 * //             { // CvssScore
 * //               baseScore: Number("double"),
 * //               scoringVector: "STRING_VALUE",
 * //               source: "STRING_VALUE",
 * //               version: "STRING_VALUE",
 * //             },
 * //           ],
 * //           referenceUrls: [ // ReferenceUrlsList
 * //             "STRING_VALUE",
 * //           ],
 * //           relatedVulnerabilities: [ // RelatedVulnerabilitiesList
 * //             "STRING_VALUE",
 * //           ],
 * //           source: "STRING_VALUE",
 * //           sourceUrl: "STRING_VALUE",
 * //           vendorCreatedAt: new Date("TIMESTAMP"),
 * //           vendorSeverity: "STRING_VALUE",
 * //           vendorUpdatedAt: new Date("TIMESTAMP"),
 * //           vulnerabilityId: "STRING_VALUE",
 * //           vulnerablePackages: [ // VulnerablePackagesList
 * //             { // VulnerablePackage
 * //               arch: "STRING_VALUE",
 * //               epoch: Number("int"),
 * //               filePath: "STRING_VALUE",
 * //               name: "STRING_VALUE",
 * //               packageManager: "STRING_VALUE",
 * //               release: "STRING_VALUE",
 * //               sourceLayerHash: "STRING_VALUE",
 * //               version: "STRING_VALUE",
 * //               fixedInVersion: "STRING_VALUE",
 * //             },
 * //           ],
 * //         },
 * //         remediation: { // Remediation
 * //           recommendation: { // Recommendation
 * //             url: "STRING_VALUE",
 * //             text: "STRING_VALUE",
 * //           },
 * //         },
 * //         resources: [ // ResourceList
 * //           { // Resource
 * //             details: { // ResourceDetails
 * //               containerImage: { // ContainerImageDetails
 * //                 architecture: "STRING_VALUE",
 * //                 author: "STRING_VALUE",
 * //                 imageHash: "STRING_VALUE",
 * //                 imageTags: [ // ImageTagsList
 * //                   "STRING_VALUE",
 * //                 ],
 * //                 platform: "STRING_VALUE",
 * //                 pushedAt: new Date("TIMESTAMP"),
 * //                 registry: "STRING_VALUE",
 * //                 repositoryName: "STRING_VALUE",
 * //               },
 * //             },
 * //             type: "STRING_VALUE",
 * //           },
 * //         ],
 * //         score: Number("double"),
 * //         scoreDetails: { // ScoreDetails
 * //           cvss: { // CvssScoreDetails
 * //             adjustments: [ // CvssScoreAdjustmentList
 * //               { // CvssScoreAdjustment
 * //                 metric: "STRING_VALUE",
 * //                 reason: "STRING_VALUE",
 * //               },
 * //             ],
 * //             score: Number("double"),
 * //             scoreSource: "STRING_VALUE",
 * //             scoringVector: "STRING_VALUE",
 * //             version: "STRING_VALUE",
 * //           },
 * //         },
 * //         severity: "STRING_VALUE",
 * //         status: "STRING_VALUE",
 * //         title: "STRING_VALUE",
 * //         type: "STRING_VALUE",
 * //         updatedAt: new Date("TIMESTAMP"),
 * //         fixAvailable: "STRING_VALUE",
 * //         exploitAvailable: "STRING_VALUE",
 * //       },
 * //     ],
 * //   },
 * //   nextToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param DescribeImageScanFindingsCommandInput - {@link DescribeImageScanFindingsCommandInput}
 * @returns {@link DescribeImageScanFindingsCommandOutput}
 * @see {@link DescribeImageScanFindingsCommandInput} for command's `input` shape.
 * @see {@link DescribeImageScanFindingsCommandOutput} for command's `response` shape.
 * @see {@link ECRPUBLICClientResolvedConfig | config} for ECRPUBLICClient's `config` shape.
 *
 * @throws {@link ImageNotFoundException} (client fault)
 *  <p>The image requested doesn't exist in the specified repository. Check the image tag or
 *          digest. To list the images in a repository, use <code>DescribeImages</code> or
 *          <code>DescribeImageTags</code>, or for a premium repository that you're entitled to,
 *          <code>DescribeEntitledImages</code> or <code>DescribeEntitledImageTags</code>.</p>
 *
 * @throws {@link InvalidParameterException} (client fault)
 *  <p>The specified parameter is invalid. Review the available parameters for the API
 *          request.</p>
 *
 * @throws {@link RepositoryNotFoundException} (client fault)
 *  <p>The specified repository can't be found. Check the spelling of the specified repository
 *          and ensure that you're performing operations on the correct registry.</p>
 *
 * @throws {@link ScanNotFoundException} (client fault)
 *  <p>The specified image scan can't be found. Make sure that the image has been
 *          scanned.</p>
 *
 * @throws {@link ServerException} (server fault)
 *  <p>These errors are usually caused by a server-side issue. Retry the request. If it
 *          continues to fail, contact Amazon Web Services Support.</p>
 *
 * @throws {@link ValidationException} (client fault)
 *  <p>There was an error validating the request. Check the request parameters and try
 *          again.</p>
 *
 * @throws {@link ECRPUBLICServiceException}
 * <p>Base exception class for all service exceptions from ECRPUBLIC service.</p>
 *
 *
 * @example To describe the scan findings for an image in a premium repository
 * ```javascript
 * // This example describes the vulnerability scan findings for an image in the premium repository my-premium-repository.
 * const input = {
 *   imageId: {
 *     imageDigest: "sha256:f5c12bd3e4b8b1a2a3a5d5d0e6c4b3a2f1e0d9c8b7a6f5e4d3c2b1a0f9e8d7c6"
 *   },
 *   repositoryName: "my-premium-repository",
 *   repositoryType: "PREMIUM"
 * };
 * const command = new DescribeImageScanFindingsCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   imageId: {
 *     imageDigest: "sha256:f5c12bd3e4b8b1a2a3a5d5d0e6c4b3a2f1e0d9c8b7a6f5e4d3c2b1a0f9e8d7c6"
 *   },
 *   imageScanFindings: {
 *     findingSeverityCounts: {
 *       HIGH: 1
 *     },
 *     findings: [
 *       {
 *         awsAccountId: "123456789012",
 *         description: "An example vulnerability in the openssl package.",
 *         exploitAvailable: "NO",
 *         findingId: "EXAMPLE1234567890abcdef",
 *         firstObservedAt: "2026-11-04T00:00:00Z",
 *         fixAvailable: "YES",
 *         lastObservedAt: "2026-11-04T00:00:00Z",
 *         packageVulnerabilityDetails: {
 *           source: "NVD",
 *           vendorSeverity: "HIGH",
 *           vulnerabilityId: "CVE-2026-12345",
 *           vulnerablePackages: [
 *             {
 *               arch: "x86_64",
 *               fixedInVersion: "3.0.2",
 *               name: "openssl",
 *               packageManager: "OS",
 *               version: "3.0.1"
 *             }
 *           ]
 *         },
 *         remediation: {
 *           recommendation: {
 *             text: "Upgrade openssl to version 3.0.2 or later."
 *           }
 *         },
 *         score: 7.5,
 *         severity: "HIGH",
 *         status: "ACTIVE",
 *         title: "CVE-2026-12345 - openssl",
 *         type: "PACKAGE_VULNERABILITY",
 *         updatedAt: "2026-11-04T00:00:00Z"
 *       }
 *     ],
 *     imageScanCompletedAt: "2026-11-04T00:00:00Z",
 *     vulnerabilitySourceUpdatedAt: "2026-11-04T00:00:00Z"
 *   },
 *   imageScanStatus: {
 *     description: "Continuous scan is selected for image.",
 *     status: "ACTIVE"
 *   },
 *   registryId: "123456789012",
 *   repositoryName: "my-premium-repository"
 * }
 * *\/
 * ```
 *
 * @public
 */
export class DescribeImageScanFindingsCommand extends command<DescribeImageScanFindingsCommandInput, DescribeImageScanFindingsCommandOutput>(
  _ep0,
  _mw0,
  "DescribeImageScanFindings",
  DescribeImageScanFindings$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DescribeImageScanFindingsRequest;
      output: DescribeImageScanFindingsResponse;
    };
    sdk: {
      input: DescribeImageScanFindingsCommandInput;
      output: DescribeImageScanFindingsCommandOutput;
    };
  };
}
