export function mountDetails(root, panels = []) {
  if (!(root instanceof HTMLElement)) {
    throw new Error('Details root not found.');
  }

  if (!Array.isArray(panels) || panels.length === 0) {
    throw new Error('Panels cannot be an empty array.');
  }

  root.dataset.component = 'details';
  const groupName = `details-${crypto.randomUUID()}`;

  const panelItems = panels.map(({ title, content }) => {
    const panel = document.createElement('details');
    const summary = document.createElement('summary');
    const panelContent = document.createElement('p');

    panel.name = groupName;
    summary.textContent = title;
    panelContent.textContent = content;
    panel.append(summary, panelContent);
    return panel;
  });

  root.append(...panelItems);
}
