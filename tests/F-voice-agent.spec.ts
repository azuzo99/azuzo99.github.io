// Voice agent launcher: nothing external before the click, widget after it, link as the fallback.
import { test, expect } from '@playwright/test';

// Same id as `voiceAgent` in src/data/site.ts (that file imports images, so a spec cannot load it).
const AGENT_ID = 'agent_2601maht1m72epk83dwq5x15x51z';
const BTN = '[data-test=voice-agent]';
const WIDGET_API = '**/v1/convai/agents/*/widget*';

const config = {
  widget_config: {
    variant: 'full', placement: 'bottom-right', avatar: { type: 'orb', color_1: '#2F7A55', color_2: '#7FC7A0' },
    feedback_mode: 'none', language: 'en', supported_language_overrides: ['en', 'pl'],
    language_presets: { pl: { text_contents: { start_call: 'Porozmawiaj z AI' } } },
    text_contents: { start_call: 'Talk to the AI' },
    mic_muting_enabled: true, transcript_enabled: true, text_input_enabled: true, default_expanded: false,
    always_expanded: false, dismissible: true, disable_banner: false, text_only: false, supports_text_only: true,
  },
};

test('launcher is labelled beta, links to the agent and is a 44px target @F', async ({ page }) => {
  await page.goto('/');
  const btn = page.locator(BTN);
  await expect(btn).toBeVisible();
  await expect(btn).toContainText('beta');
  await expect(btn).toHaveAttribute('href', `https://elevenlabs.io/app/talk-to?agent_id=${AGENT_ID}`);
  const box = (await btn.boundingBox())!;
  expect(box.height).toBeGreaterThanOrEqual(44);
  expect(box.x + box.width).toBeLessThanOrEqual(page.viewportSize()!.width);
});

test('click swaps the launcher for the widget with a language choice @F', async ({ page }) => {
  await page.route(WIDGET_API, (r) => r.fulfill({ json: config, headers: { 'access-control-allow-origin': '*' } }));
  await page.goto('/');
  await page.locator(BTN).click();
  const widget = page.locator('elevenlabs-convai');
  await expect(widget).toHaveAttribute('agent-id', AGENT_ID);
  await expect(page.locator(BTN)).toHaveCount(0);
  await expect(widget.getByText('English').first()).toBeVisible();
});
