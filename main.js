// Shared navigation and footer. Edit links and contact details here.
const EMAIL = 'mahith1010@gmail.com';
const LINKEDIN = 'https://www.linkedin.com/in/mahithw';
const GITHUB = 'https://github.com/mahithw';

const here = document.body.className;
const icon = (n) => `<img src="assets/icons/nav-${n}.svg?v=11" alt="">`;
const link = (href, label, inner, page) =>
  `<a href="${href}" aria-label="${label}" title="${label}"${page === here ? ' aria-current="page"' : ''}${href.startsWith('http') || href.endsWith('.pdf') ? ' target="_blank" rel="noopener"' : ''}>${inner}</a>`;

document.getElementById('dock').innerHTML = [
  link('index.html', 'Home', icon('home'), 'home'),
  link('skills.html', 'Skills', icon('terminal'), 'skills'),
  link('projects.html', 'Projects', icon('cube'), 'projects'),
  link('offclock.html', 'Off the Clock', '<img class="avatar" src="assets/photos/avatar.jpg" alt="">', 'offclock'),
  link('assets/resume.pdf', 'Resume', icon('file')),
  link(GITHUB, 'GitHub', icon('github')),
  link(LINKEDIN, 'LinkedIn', icon('arrow')),
].join('');

document.getElementById('site-footer').innerHTML = `
<footer>
  <div class="talk wrap">
    <p class="mono">That’s all for now.</p>
    <h2>Got a project in mind?<br>Let’s talk</h2>
    <div class="rule"><a class="touch" href="mailto:${EMAIL}">Get in touch</a></div>
    <dl>
      <div><dt>Email:</dt><dd><a href="mailto:${EMAIL}">${EMAIL}</a></dd></div>
      <div><dt>LinkedIn</dt><dd><a href="${LINKEDIN}" target="_blank" rel="noopener">linkedin.com/in/mahithw</a></dd></div>
    </dl>
  </div>
  <div class="sign">
    <p>always building something</p>
    <p class="name">Mahith</p>
    <a class="up" href="#" aria-label="Back to top"><img src="assets/icons/footer-arrow.svg" alt="" width="73" height="73"></a>
    <p class="credit">Design adapted from a Figma Community portfolio by Ashwin.</p>
  </div>
</footer>`;
