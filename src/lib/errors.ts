/** Bilingual message shown in a modal when saving to the server fails; keeps the server's reason for support. */
export function saveErrorMessage(error: unknown, isKh: boolean): string {
  const detail = error instanceof Error && error.message ? ` (${error.message})` : '';
  return isKh
    ? `មិនអាចរក្សាទុកបានទេ។ សូមពិនិត្យអ៊ីនធឺណិត ហើយព្យាយាមម្ដងទៀត។${detail}`
    : `Could not save. Please check your connection and try again.${detail}`;
}
