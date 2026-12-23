const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#site-nav');

menuButton?.addEventListener('click', () => {
  const isOpen = navigation.classList.toggle('is-open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
});

navigation?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navigation.classList.remove('is-open');
    menuButton?.setAttribute('aria-expanded', 'false');
  });
});

document.querySelector('#year').textContent = new Date().getFullYear();

const projectDetails = {
  'garden-room': {
    number: '01', title: 'The Garden Room', meta: 'Residential · [Year]', scope: 'Concept to completion',
    description: '[Add a short project description here. Talk about the brief, the feeling you wanted to create, and the details that made this room special.]',
  },
  'lightwell-house': {
    number: '02', title: 'Lightwell House', meta: 'Residential · [Year]', scope: 'Space planning & interiors',
    description: '[Add a short project description here. Describe the starting point and how the design responded to the architecture and the people living there.]',
  },
  'quiet-corners': {
    number: '03', title: 'Quiet Corners', meta: 'Styling · [Year]', scope: 'Styling & finishing touches',
    description: '[Add a short project description here. Share the palette, the textures and the small moments that brought this project together.]',
  },
  'colour-study': {
    number: '04', title: 'Colour Study', meta: 'Concept · [Year]', scope: 'Concept development',
    description: '[Add a short project description here. Explain the inspiration, colour story and design direction behind this early-stage concept.]',
  },
  brewdog: {
    number: '04', title: 'BrewDog Pop-Up Store', meta: 'Technical package · 2026', scope: 'Technical drawing package', location: '59-61 Oldham Street, Manchester', cover: 'assets/brewdog-cover.png',
    description: "A technical drawing package for a BrewDog Women's World Cup pop-up store. The package brings together the site plan, demolition plan, ground-floor plans, sections, reflected ceiling plan and construction details.",
  },
};

const projectDialog = document.querySelector('#project-dialog');
const dialogClose = document.querySelector('.dialog-close');

document.querySelectorAll('[data-project]').forEach((card) => {
  card.addEventListener('click', () => {
    const project = projectDetails[card.dataset.project];
    if (!project || !projectDialog) return;
    document.querySelector('#dialog-number').textContent = project.number;
    document.querySelector('#dialog-cover-title').innerHTML = project.title.replace(' ', '<br />');
    document.querySelector('#dialog-title').textContent = project.title;
    document.querySelector('#dialog-meta').textContent = project.meta;
    document.querySelector('#dialog-scope').textContent = project.scope;
    document.querySelector('#dialog-location').textContent = project.location || '[Your location]';
    document.querySelector('#dialog-description').textContent = project.description;
    document.querySelector('#dialog-cover').className = `dialog-cover dialog-cover-${project.number}`;
    document.querySelector('#dialog-cover').style.backgroundImage = project.cover ? `url("${project.cover}")` : '';
    projectDialog.showModal();
  });
});

dialogClose?.addEventListener('click', () => projectDialog.close());
projectDialog?.addEventListener('click', (event) => {
  if (event.target === projectDialog) projectDialog.close();
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && projectDialog?.open) projectDialog.close();
});
