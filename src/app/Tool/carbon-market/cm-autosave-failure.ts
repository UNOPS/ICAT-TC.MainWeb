import { MessageService } from 'primeng/api';

export const AUTOSAVE_FAILURE_TOAST_LIFE_MS = 6000;

let lastShownAt = Number.NEGATIVE_INFINITY;

/**
 * Tells the user that a CM autosave request failed. Autosave runs on every
 * answer change, so while saves keep failing (for example while the backend is
 * unreachable) at most one toast is shown per toast lifetime instead of a
 * stack of identical ones.
 */
export function notifyAutosaveFailed(
  messageService: MessageService,
  now: number = Date.now(),
): void {
  if (now - lastShownAt < AUTOSAVE_FAILURE_TOAST_LIFE_MS) return;
  lastShownAt = now;
  messageService.add({
    severity: 'error',
    summary: 'Autosave failed',
    detail: 'Your last change may not have been saved. Please try again in a moment.',
    life: AUTOSAVE_FAILURE_TOAST_LIFE_MS,
    closable: true,
  });
}
