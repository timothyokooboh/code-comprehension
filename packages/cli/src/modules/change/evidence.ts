import { cliErrorCodes } from '../../shared/constants.js';
import { CliError } from '../../shared/errors.js';
import { captureComparison } from './comparison.js';
import { readSession } from './session.js';

export async function readCurrentChangeEvidence(directory: string) {
  const session = await readSession(directory);
  const { manifest } = session;
  const snapshot = await captureComparison(
    manifest.repo,
    manifest.comparison.target,
    manifest.baselineOverride,
  );

  if (snapshot.fingerprint !== manifest.fingerprint)
    throw new CliError(cliErrorCodes.changeChanged);

  return session;
}
