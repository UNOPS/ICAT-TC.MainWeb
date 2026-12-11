import { MessageService } from 'primeng/api';
import { AUTOSAVE_FAILURE_TOAST_LIFE_MS, notifyAutosaveFailed } from './cm-autosave-failure';

describe('notifyAutosaveFailed', () => {
  // The throttle is module state, so each test starts far after the previous one.
  let t = 1_000_000_000;
  let messageService: jasmine.SpyObj<MessageService>;

  beforeEach(() => {
    t += 10 * AUTOSAVE_FAILURE_TOAST_LIFE_MS;
    messageService = jasmine.createSpyObj<MessageService>('MessageService', ['add']);
  });

  it('shows an error toast', () => {
    notifyAutosaveFailed(messageService, t);

    expect(messageService.add).toHaveBeenCalledOnceWith(
      jasmine.objectContaining({ severity: 'error', summary: 'Autosave failed' }),
    );
  });

  it('does not stack toasts while one is still on screen', () => {
    notifyAutosaveFailed(messageService, t);
    notifyAutosaveFailed(messageService, t + 1);
    notifyAutosaveFailed(messageService, t + AUTOSAVE_FAILURE_TOAST_LIFE_MS - 1);

    expect(messageService.add).toHaveBeenCalledTimes(1);
  });

  it('shows a new toast once the previous one has expired', () => {
    notifyAutosaveFailed(messageService, t);
    notifyAutosaveFailed(messageService, t + AUTOSAVE_FAILURE_TOAST_LIFE_MS);

    expect(messageService.add).toHaveBeenCalledTimes(2);
  });
});
