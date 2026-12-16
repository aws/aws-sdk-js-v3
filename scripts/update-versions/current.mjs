// @ts-check

// Updates versions for internal packages `@aws-sdk/*` to a caret range of the actual version

import { getDepToCurrentVersionHash } from "./getDepToCurrentVersionHash.mjs";
import { updateVersions } from "./updateVersions.mjs";

await updateVersions(getDepToCurrentVersionHash());
