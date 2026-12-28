import type { QuestionBank } from '@/core/questions/schema';
import type { ImportOutcome, PendingImport } from '@/core/questions/transfer';
import { Icon } from '@/app/components/Icon';

interface QuestionBankTransferProps {
  bank: QuestionBank;
  baselineQuestionCount: number;
  pendingImport: PendingImport | null;
  importErrors: string[];
  importOutcome: ImportOutcome | null;
  confirmReset: boolean;
  onExport(): void;
  onImportFile(text: string, fileName: string): void;
  onImportReadError(): void;
  onConfirmMerge(): void;
  onConfirmImport(): void;
  onCancelImport(): void;
  onConfirmReset(): void;
  onRequestReset(): void;
  onCancelReset(): void;
}

/** Shows the file transfer steps for moving a question bank between apps. */
export function QuestionBankTransfer({
  bank,
  baselineQuestionCount,
  pendingImport,
  importErrors,
  importOutcome,
  confirmReset,
  onExport,
  onImportFile,
  onImportReadError,
  onConfirmMerge,
  onConfirmImport,
  onCancelImport,
  onConfirmReset,
  onRequestReset,
  onCancelReset,
}: QuestionBankTransferProps) {
  const canReplace = pendingImport !== null && pendingImport.prepared.errorCount === 0;

  return (
    <section className="tab-panel" aria-label="Import and export" data-testid="transfer-panel">
      <div className="bank-head">
        <div>
          <h2 className="section-title">Import / Export</h2>
          <p className="section-sub">Move the question bank between this browser and the 3D game.</p>
        </div>
      </div>

      <div className="transfer-grid">
        <section className="card">
          <h2 className="card-title"><Icon name="download" /> 1. Export a question file</h2>
          <p className="card-text">
            Downloads one JSON file with all {bank.questions.length} questions in the shared format. The file is made for
            the 3D island game.
          </p>
          <div className="next-actions">
            <button type="button" className="btn btn-primary" onClick={onExport} data-testid="transfer-export">
              <Icon name="download" /> Export JSON file
            </button>
          </div>
        </section>

        <section className="card">
          <h2 className="card-title"><Icon name="upload" /> 2. Import a question file</h2>
          <p className="card-text">
            The file is checked first: the schema, every question and all ids. Add new questions keeps the saved bank
            and skips ids that already exist. Replace bank swaps the whole bank after you confirm. Nothing changes
            when the file has a problem.
          </p>
          <label className="btn btn-ghost file-label">
            <span>Choose JSON file</span>
            <input
              type="file"
              accept=".json,application/json"
              className="visually-hidden"
              onChange={(event) => {
                const input = event.currentTarget;
                const file = input.files?.[0];
                if (!file) return;
                void file
                  .text()
                  .then((text) => onImportFile(text, file.name))
                  .catch(onImportReadError)
                  .finally(() => {
                    input.value = '';
                  });
              }}
              data-testid="transfer-import-file"
            />
          </label>

          {pendingImport && (
            <div className="confirm-box" data-testid="transfer-import-box">
              <p className="confirm-text">
                Replace the current bank ({bank.questions.length} questions) with {pendingImport.fileName} (
                {pendingImport.prepared.questions.length} questions)?
              </p>

              <div className="import-preview" data-testid="transfer-import-preview">
                <p className="import-preview-title">File summary</p>
                <ul>
                  <li data-testid="import-preview-new">New questions: {pendingImport.prepared.newQuestions.length}</li>
                  <li data-testid="import-preview-skipped">
                    Skipped duplicates: {pendingImport.prepared.skipped.length}
                  </li>
                  <li data-testid="import-preview-errors">Errors: {pendingImport.prepared.errorCount}</li>
                </ul>
                {pendingImport.prepared.skipped.length > 0 && (
                  <ul className="import-detail-list" data-testid="transfer-import-skipped">
                    {pendingImport.prepared.skipped.slice(0, 5).map((item, index) => (
                      <li key={`${item.id}-${index}`}>{item.reason}</li>
                    ))}
                    {pendingImport.prepared.skipped.length > 5 && (
                      <li>And {pendingImport.prepared.skipped.length - 5} more skipped ids.</li>
                    )}
                  </ul>
                )}
              </div>

              <p className="confirm-note">
                Add new questions keeps every saved question and imports only ids that are not saved yet.
                Replace bank removes all saved questions first.
              </p>
              <div className="next-actions">
                <button
                  type="button"
                  className="btn btn-primary btn-small"
                  onClick={onConfirmMerge}
                  data-testid="transfer-import-merge"
                >
                  Add new questions{ pendingImport.prepared.newQuestions.length > 0 ? ` (${pendingImport.prepared.newQuestions.length})` : ''}
                </button>
                <button
                  type="button"
                  className="btn btn-ghost btn-small"
                  onClick={onConfirmImport}
                  disabled={!canReplace}
                  data-testid="transfer-import-confirm"
                >
                  Replace bank
                </button>
                <button
                  type="button"
                  className="btn btn-ghost btn-small"
                  onClick={onCancelImport}
                  data-testid="transfer-import-cancel"
                >
                  Cancel
                </button>
              </div>
              {!canReplace && (
                <p className="hint-line" data-testid="transfer-replace-blocked">
                  Replace is not available while the file has invalid questions.
                </p>
              )}
            </div>
          )}

          {importErrors.length > 0 && (
            <div className="form-errors" role="alert" data-testid="transfer-import-errors">
              <p>The file has problems:</p>
              <ul>
                {importErrors.slice(0, 5).map((error, index) => (
                  <li key={index}>{error}</li>
                ))}
              </ul>
              {importErrors.length > 5 && <p>And {importErrors.length - 5} more problems.</p>}
            </div>
          )}

          {importOutcome && (
            <div className="import-summary" role="status" data-testid="transfer-import-summary">
              <p className="import-summary-title">
                {importOutcome.mode === 'merge' ? 'New questions added' : 'Bank replaced'} from{' '}
                {importOutcome.fileName}
              </p>
              <ul className="import-summary-list">
                <li data-testid="import-summary-imported">Imported: {importOutcome.summary.importedCount}</li>
                <li data-testid="import-summary-skipped">Skipped: {importOutcome.summary.skippedCount}</li>
                <li data-testid="import-summary-errors">Errors: {importOutcome.summary.errorCount}</li>
              </ul>
              {importOutcome.skipped.length > 0 && (
                <ul className="import-detail-list" data-testid="import-summary-skipped-list">
                  {importOutcome.skipped.slice(0, 5).map((item, index) => (
                    <li key={`${item.id}-${index}`}>{item.reason}</li>
                  ))}
                  {importOutcome.skipped.length > 5 && (
                    <li>And {importOutcome.skipped.length - 5} more skipped ids.</li>
                  )}
                </ul>
              )}
              {importOutcome.errors.length > 0 && (
                <ul className="import-detail-list" data-testid="import-summary-error-list">
                  {importOutcome.errors.slice(0, 5).map((error, index) => (
                    <li key={index}>{error}</li>
                  ))}
                  {importOutcome.errors.length > 5 && (
                    <li>And {importOutcome.errors.length - 5} more problems.</li>
                  )}
                </ul>
              )}
            </div>
          )}
        </section>

        <section className="card">
          <h2 className="card-title"><Icon name="island" /> 3. Use the file in the 3D game</h2>
          <ol className="steps">
            <li>In the game, press the gear button under the level card to open Settings.</li>
            <li>Find the Question bank section and press Import question file.</li>
            <li>Choose the exported study-island-questions.json file. The game checks it, then uses it for new rounds.</li>
            <li>The game keeps student progress apart from the question file. Reset progress does not delete the file.</li>
          </ol>
          <p className="hint-line">
            The game accepts the whole file as it is. To change the built-in starter bank for everyone, a developer edits
            shared/questions.json and rebuilds, because both apps seed from it.
          </p>
        </section>

        <section className="card">
          <h2 className="card-title"><Icon name="reset" /> 4. Back to the starter bank</h2>
          <p className="card-text">
            Throws away the bank saved in this browser and loads the {baselineQuestionCount} starter questions from
            shared/questions.json.
          </p>
          {confirmReset ? (
            <div className="confirm-box" data-testid="transfer-reset-box">
              <p className="confirm-text">Replace the bank with the starter questions? You cannot undo this.</p>
              <div className="next-actions">
                <button
                  type="button"
                  className="btn btn-danger btn-small"
                  onClick={onConfirmReset}
                  data-testid="transfer-reset-confirm"
                >
                  Yes, use the starter bank
                </button>
                <button
                  type="button"
                  className="btn btn-ghost btn-small"
                  onClick={onCancelReset}
                  data-testid="transfer-reset-cancel"
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <div className="next-actions">
              <button type="button" className="btn btn-ghost" onClick={onRequestReset} data-testid="transfer-reset">
                <Icon name="reset" /> Reset to starter bank
              </button>
            </div>
          )}
        </section>
      </div>

      <p className="foot-note" data-testid="bridge-note">
        Local-first bridge: there is no server. This platform and the game share data only by the exported JSON file.
        This question bank stays in this browser. Teacher sign-in protects the app; English tests and accounts use the secure backend.
      </p>
    </section>
  );
}
