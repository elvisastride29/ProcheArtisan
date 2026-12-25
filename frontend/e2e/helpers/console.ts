import type { Page, Request } from '@playwright/test';

export type PageErrors = {
  consoleErrors: string[];
  pageErrors: string[];
  failedRequests: string[];
};

export function attachErrorCollectors(page: Page): PageErrors {
  const bag: PageErrors = {
    consoleErrors: [],
    pageErrors: [],
    failedRequests: [],
  };

  page.on('console', (msg) => {
    if (msg.type() === 'error') {
      const text = msg.text();
      // Ignore benign Angular/NG hydration noise and third-party.
      if (/favicon|Download the React DevTools|NG0|expression changed/i.test(text)) {
        return;
      }
      bag.consoleErrors.push(text);
    }
  });

  page.on('pageerror', (err) => {
    bag.pageErrors.push(err.message);
  });

  page.on('requestfailed', (req: Request) => {
    const failure = req.failure()?.errorText ?? 'failed';
    // Aborted navigations are common during redirects.
    if (/ERR_ABORTED|net::ERR_ABORTED/i.test(failure)) {
      return;
    }
    bag.failedRequests.push(`${req.method()} ${req.url()} :: ${failure}`);
  });

  page.on('response', async (res) => {
    const status = res.status();
    const url = res.url();
    if (status >= 500 && /\/api\//.test(url)) {
      bag.failedRequests.push(`${res.request().method()} ${url} :: HTTP ${status}`);
    }
  });

  return bag;
}

export function assertNoCriticalErrors(bag: PageErrors, context: string): void {
  const criticalConsole = bag.consoleErrors.filter(
    (e) => !/Failed to load resource|net::ERR_/i.test(e),
  );
  if (bag.pageErrors.length || criticalConsole.length || bag.failedRequests.some((r) => /HTTP 5\d\d/.test(r))) {
    const details = JSON.stringify(
      {
        context,
        pageErrors: bag.pageErrors,
        consoleErrors: criticalConsole.slice(0, 10),
        failedRequests: bag.failedRequests.slice(0, 10),
      },
      null,
      2,
    );
    throw new Error(`Critical browser/API errors detected:\n${details}`);
  }
}
