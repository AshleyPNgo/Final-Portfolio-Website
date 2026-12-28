const toggle = document.querySelector('.nav-toggle'); 
const nav = document.querySelector('.nav');        

if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open);
  });
}

const dialog   = document.getElementById('doc-dialog');
const frame    = document.getElementById('doc-frame');
const titleEl  = document.getElementById('doc-title');
const download = document.getElementById('doc-download');
const closeBtn = document.getElementById('doc-close');

if (dialog) {
  // Open: runs when any "Read" button is clicked
  document.querySelectorAll('.open-doc').forEach(btn => {
    btn.addEventListener('click', () => {
      frame.src = btn.dataset.doc;                          // load the file
      titleEl.textContent = btn.dataset.title;              // set the title
      download.href = btn.dataset.download || btn.dataset.doc;
      dialog.showModal();                                   // show the pop-up
    });
  });

  // Close with the Close button
  closeBtn.addEventListener('click', () => dialog.close());

  // Close by clicking the dimmed area outside the pop-up
  dialog.addEventListener('click', e => {
    if (e.target === dialog) dialog.close();
  });

  // Whenever it closes (including Esc), empty the frame
  dialog.addEventListener('close', () => { frame.src = 'about:blank'; });
}

download.hidden = 'noDownload' in btn.dataset;
