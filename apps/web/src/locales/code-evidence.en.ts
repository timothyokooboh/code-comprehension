export const codeEvidenceMessages = {
  title: 'Supporting code',
  close: 'Close code reference',
  github: 'Open on GitHub',
  captured: 'Captured source snapshot',
  opening: 'No line range was provided; showing the start of this file.',
  unavailable:
    'A code snapshot is unavailable for this reference. The file may be missing, outside the project, too large, or the line range may no longer exist.',
  truncated:
    'This is a bounded excerpt. Additional referenced code is not shown.',
  local: 'Local snapshot — an exact GitHub version is not available.',
  location: (path: string, line?: number, endLine?: number) =>
    `${path}${line ? `:${line}${endLine && endLine !== line ? `–${endLine}` : ''}` : ''}`,
  open: (path: string) => `View supporting code in ${path}`,
  commit: (commit: string) => `Base commit ${commit.slice(0, 12)}`,
};
