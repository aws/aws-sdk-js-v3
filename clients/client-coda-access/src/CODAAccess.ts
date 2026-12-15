// smithy-typescript generated code
import { createAggregatedClient } from "@smithy/core/client";
import type { HttpHandlerOptions as __HttpHandlerOptions, MetricsRecorder as __MetricsRecorder } from "@smithy/types";

import { CODAAccessClient } from "./CODAAccessClient";
import {
  type IssueGrantContextCommandInput,
  type IssueGrantContextCommandOutput,
  IssueGrantContextCommand,
} from "./commands/IssueGrantContextCommand";

const commands = {
  IssueGrantContextCommand,
};

/**
 * @public
 */
export interface CODAAccessRequestOptions extends __HttpHandlerOptions {
  metricsRecorder?: __MetricsRecorder<unknown>;
}

export interface CODAAccess {
  /**
   * @see {@link IssueGrantContextCommand}
   */
  issueGrantContext(
    args: IssueGrantContextCommandInput,
    options?: CODAAccessRequestOptions
  ): Promise<IssueGrantContextCommandOutput>;
  issueGrantContext(
    args: IssueGrantContextCommandInput,
    cb: (err: any, data?: IssueGrantContextCommandOutput) => void
  ): void;
  issueGrantContext(
    args: IssueGrantContextCommandInput,
    options: CODAAccessRequestOptions,
    cb: (err: any, data?: IssueGrantContextCommandOutput) => void
  ): void;
}

/**
 * <p>Amazon Web Services IAM CODA Access provides access to the IAM role that a capability grant has in its linked account. An operator is a principal that an access group's resource policy allows to call IssueGrantContext. The operator specifies an access group and a capability grant. If the access group's resource policy allows the operator, the grant is associated with the access group, the grant is <code>ACTIVE</code>, and its delegation is <code>ACCEPTED</code>, IAM CODA returns a grant context, which the operator presents to the STS AssumeRole operation to obtain credentials. No grant context is issued for a <code>DELEGATION_ONLY</code> grant, which has no role. Capability providers call the IssueGrantContext operation of IAM CODA Capability instead. To manage capabilities, delegations, and access groups, use the IAM CODA API.</p>
 * @public
 */
export class CODAAccess extends CODAAccessClient implements CODAAccess {}
createAggregatedClient(commands, CODAAccess);
