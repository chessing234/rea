import { expect, it } from "vitest";

import { inventoryArtifact } from "../../tests/fixtures/artifactInventory.js";
import { createTestTempFile } from "../../tests/fixtures/temporaryDirectory.js";
import { SQLITE_HEADER } from "../domain/sqliteFormat.js";

it.each([1, 4, 15])(
  "reports a SQLite signature cut to %i bytes as truncated",
  async (length) => {
    const path = await createTestTempFile(
      "rea-sqlite-cut-",
      "short.db",
      Buffer.from(SQLITE_HEADER, "latin1").subarray(0, length),
    );
    await expect(inventoryArtifact(path)).rejects.toMatchObject({
      reason: "truncated",
      parseFailure: {
        kind: "truncated",
        format: "sqlite",
        field: "signature",
        offset: 0,
        extent: { availableBytes: length, requiredBytes: 16 },
      },
    });
  },
);
