/*
 * Forms, in plain JS: the setups for Form and StepForm (components/ui/form.js, removed by task 129) on their server-rendered markup. The
 * browser validates the fields (required, type, pattern…) before a submit event, so there is no validation here.
 *
 * Events (bubble from the form):
 *   marccent:submit  detail: { values, form, wait(promise) }. The page does what it does with values and calls
 *                    wait(promise) in the handler, so the submit button shows loading until it settles; then done
 *                    (or error, if it rejects, rethrown as Form's onSubmit is). Without a wait call it's done at once.
 *   marccent:step    detail: { index, values }. A StepForm moved to another step (StepForm's onStep).
 */
import { define } from './enhance';
import { listen } from './listen';
import { setButton } from './set-button';
import { setStep } from './step-bar';

// A Button's state (the React Button's STATES, removed by #1213): its icon, color class and what its live region says.
const STATES = {
  loading: { icon: 'fa-solid fa-circle-notch fa-spin', say: 'Working…' },
  done: { icon: 'fa-solid fa-check', color: 'success', say: 'Done' },
  error: { icon: 'fa-solid fa-triangle-exclamation', color: 'danger', say: 'Failed' },
};
const SETTLED_MS = 2500;

// The submit button in a state: its icon swapped (the idle one kept to put back), its color, disabled while loading,
// data-state, and the live region's text. The form is aria-busy while it loads.
const setState = (form, button, state) => {
  const now = STATES[state];
  const icon = button.querySelector('.btn-icon');
  if (icon) {
    icon.dataset.idleIcon ??= icon.className;
    icon.className = now ? `${now.icon} btn-icon` : icon.dataset.idleIcon;
  }
  button.classList.remove('success', 'danger');
  if (now?.color) button.classList.add(now.color);
  button.disabled = state === 'loading';
  if (state) button.dataset.state = state;
  else delete button.dataset.state;
  const said = button.querySelector('[role="status"]');
  if (said) said.textContent = now?.say ?? '';
  if (state === 'loading') form.setAttribute('aria-busy', 'true');
  else form.removeAttribute('aria-busy');
};

// The submit handler of a form: no page navigation; a second submit is ignored while one is loading.
const submitter = (form) => {
  let busy = false;
  let timer = 0;
  return async (e) => {
    e.preventDefault();
    if (busy) return;
    busy = true;
    clearTimeout(timer);
    const button = form.querySelector('button[type="submit"]');
    let pending;
    const detail = { values: Object.fromEntries(new FormData(form)), form, wait: (promise) => { pending = promise; } };
    if (button) setState(form, button, 'loading');
    let end = 'done';
    try {
      form.dispatchEvent(new CustomEvent('marccent:submit', { detail, bubbles: true }));
      await pending;
    } catch (err) {
      end = 'error';
      throw err;
    } finally {
      busy = false;
      if (button) {
        setState(form, button, end);
        timer = setTimeout(() => setState(form, button, undefined), SETTLED_MS);
      }
    }
  };
};

/*
 * Form (Form): a form that stays on the page and reports its values (marccent:submit). Its submit button shows
 * loading, then done or error for a moment.
 */
define('form', (form) => {
  const onSubmit = submitter(form);
  return listen(form, 'submit', onSubmit);
});

/*
 * StepForm (StepForm): the steps (fieldsets with data-component="step") are shown one at a time. The step bar above them
 * (a nav with data-component="step-bar", core/step-bar.js) and Back and Next below jump between them. Moving forward checks
 * every step in between with the browser's own validation (reportValidity) and stops at the first invalid one, which is
 * shown; going back is always allowed. The bar's pick is cancelable (marccent:before-pick), so a refused step never moves
 * the bar. The last step's Next is the submit button. All steps stay in the form, so the values include every step.
 */
define('step-form', (form) => {
  const steps = [ ...form.querySelectorAll(':scope > fieldset[data-component~="step"]') ];
  const nav = form.querySelector(':scope > nav[data-component~="step-bar"]');
  const [ back, next ] = form.querySelectorAll(':scope > div:last-of-type > button');
  if (!steps.length || !nav || !back || !next) return;
  const last = steps.length - 1;
  let current = Math.max(0, steps.findIndex((s) => !s.hidden));

  const valid = (i) => [ ...steps[i].elements ].every((el) => el.reportValidity());
  const show = (to) => {
    current = to;
    steps.forEach((s, i) => { s.hidden = i !== to; });
    setStep(nav, to);
    back.disabled = to === 0;
    back.classList.toggle('disabled', to === 0);
    next.type = to === last ? 'submit' : 'button';
    // The Next button turns into Submit on the last step.
    if (to === last) setButton(next, { icon: 'paper-plane', label: 'Submit' });
    else setButton(next, { icon: 'arrow-right', label: 'Next' });
  };
  const moved = (to) => {
    show(to);
    form.dispatchEvent(new CustomEvent('marccent:step', {
      detail: { index: to, values: Object.fromEntries(new FormData(form)) }, bubbles: true,
    }));
  };
  const go = (to) => {
    for (let i = current; i < to; i++) if (!valid(i)) return show(i); // stop at the first invalid step
    moved(to);
  };

  show(current);
  const undo = [
    // A pick the bar is about to make: refused when a step in between is invalid (shown instead, with the bar set to it).
    listen(nav, 'marccent:before-pick', (event) => {
      const to = event.detail.index;
      for (let i = current; i < to; i++) {
        if (!valid(i)) {
          event.preventDefault();
          show(i);
          return;
        }
      }
    }),
    // The bar has moved to the pick (the check above passed), so the step is shown and announced.
    listen(nav, 'marccent:pick', (event) => moved(event.detail.index)),
    listen(back, 'click', () => go(current - 1)),
    listen(next, 'click', () => { if (current < last) go(current + 1); }),
    listen(form, 'submit', submitter(form)),
  ];
  return () => undo.forEach((stop) => stop());
});
