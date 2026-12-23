// Voice agent: swap the launcher link for the ElevenLabs widget on the first plain click.
const btn = document.querySelector<HTMLAnchorElement>('[data-test=voice-agent]');

btn?.addEventListener('click', async (e) => {
  // New-tab clicks keep the link behaviour.
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  e.preventDefault();
  if (btn.getAttribute('aria-busy') === 'true') return;

  const label = btn.querySelector<HTMLElement>('[data-label]');
  const idle = label?.textContent ?? '';
  btn.setAttribute('aria-busy', 'true');
  if (label) label.textContent = btn.dataset.loading ?? idle;

  try {
    await import('@elevenlabs/convai-widget-embed');
    const widget = document.createElement('elevenlabs-convai');
    widget.setAttribute('agent-id', btn.dataset.agentId ?? '');
    widget.setAttribute('default-expanded', 'true');
    document.body.append(widget);
    btn.parentElement?.remove();
  } catch {
    // The widget chunk did not load: fall back to the stand-alone page.
    btn.removeAttribute('aria-busy');
    if (label) label.textContent = idle;
    window.location.href = btn.href;
  }
});
