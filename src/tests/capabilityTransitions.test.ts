import { describe, it, expect } from 'vitest';
import { rubric } from '../core/rubric';
import {
  capabilityTransitions,
  capabilityIcons,
  priorityRationaleIntro,
  gapBand,
  transitionFor,
  iconFor,
  rationaleIntroFor,
} from '../core/capabilityTransitions';

const rubricIds = rubric.areas.flatMap((a) => a.capabilities.map((c) => c.id));

const allMessages = Object.entries(capabilityTransitions).flatMap(([id, t]) => [
  [`${id}.wide`, t.wide] as const,
  [`${id}.moderate`, t.moderate] as const,
]).concat([
  ['intro.wide', priorityRationaleIntro.wide] as const,
  ['intro.moderate', priorityRationaleIntro.moderate] as const,
]);

describe('capabilityTransitions', () => {
  it('covers exactly the 14 rubric capabilities', () => {
    expect(Object.keys(capabilityTransitions).sort()).toEqual([...rubricIds].sort());
  });

  it('has both bands, non-empty, for every capability', () => {
    for (const [id, t] of Object.entries(capabilityTransitions)) {
      expect(t.wide, `${id}.wide`).toBeTruthy();
      expect(t.moderate, `${id}.moderate`).toBeTruthy();
    }
  });

  it('exposes no diagnostic figures (no digits) in any message or intro', () => {
    for (const [label, msg] of allMessages) {
      expect(msg, label).not.toMatch(/\d/);
    }
  });

  it('has a non-empty icon for exactly the 14 rubric capabilities', () => {
    expect(Object.keys(capabilityIcons).sort()).toEqual([...rubricIds].sort());
    for (const [id, icon] of Object.entries(capabilityIcons)) {
      expect(icon, `${id} icon`).toBeTruthy();
    }
    expect(iconFor(rubricIds[0])).toBe(capabilityIcons[rubricIds[0]]);
    expect(iconFor('unknownId')).toBe('•');
  });

  it('selects the band and intro from the gap without exposing it', () => {
    expect(gapBand(3)).toBe('wide');
    expect(gapBand(2)).toBe('moderate');
    const id = rubricIds[0];
    expect(transitionFor(id, 4)).toBe(capabilityTransitions[id].wide);
    expect(transitionFor(id, 1)).toBe(capabilityTransitions[id].moderate);
    expect(transitionFor('unknownId', 4)).toBeUndefined();
    expect(rationaleIntroFor(4)).toBe(priorityRationaleIntro.wide);
    expect(rationaleIntroFor(2)).toBe(priorityRationaleIntro.moderate);
  });
});
