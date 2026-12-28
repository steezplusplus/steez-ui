// TODO: Keyboard controls
export function mountAccordion(root, panels = []) {
  if (!(root instanceof HTMLElement)) {
    throw new Error('Accordion root not found.');
  }

  if (!Array.isArray(panels) || panels.length === 0) {
    throw new Error('Panels cannot be an empty array.');
  }

  root.dataset.component = 'accordion';

  const panelItems = panels.map(({ title, content }) => {
    const panel = document.createElement('details');
    const summary = document.createElement('summary');
    const panelContent = document.createElement('p');

    summary.textContent = title;
    panelContent.textContent = content;
    panel.append(summary, panelContent);
    return panel;
  });

  root.append(...panelItems);
}
