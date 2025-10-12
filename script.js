// script.js - load info.json, populate DOM, theme toggle
const themeToggle = document.getElementById('theme-toggle');
const body = document.body;
const iconSun = document.getElementById('icon-sun');
const iconMoon = document.getElementById('icon-moon');

function applyTheme(t){
  if(t==='light'){ body.classList.remove('theme-dark'); body.classList.add('theme-light'); iconSun.classList.remove('hidden'); iconMoon.classList.add('hidden'); }
  else { body.classList.remove('theme-light'); body.classList.add('theme-dark'); iconSun.classList.add('hidden'); iconMoon.classList.remove('hidden'); }
  localStorage.setItem('site-theme', t);
}
themeToggle.addEventListener('click', ()=>{
  const cur = localStorage.getItem('site-theme') || 'dark';
  applyTheme(cur==='dark' ? 'light' : 'dark');
});

// initialize theme (default dark)
const saved = localStorage.getItem('site-theme') || 'dark';
applyTheme(saved);

// load data
fetch('info.json?v=' + Date.now()).then(r=>r.json()).then(data=>{
  document.getElementById('name').innerText = data.name;
  document.getElementById('title').innerText = data.title;
  document.getElementById('intro').innerText = data.intro;
  document.getElementById('footerText').innerText = data.footerText;

  // contact
	const contactEl = document.getElementById('contact');
	data.contact.forEach(c => {
		const d = document.createElement('div');
		d.className = 'contact-item';
		
		// Tạo phần type in đậm
		const typeSpan = document.createElement('span');
		typeSpan.innerHTML = `<strong>${c.type}</strong>: `;
		
		// Tạo phần text
		const textSpan = document.createElement('span');
		textSpan.textContent = c.text;
		
		// Thêm cả hai vào div
		d.appendChild(typeSpan);
		d.appendChild(textSpan);
		
		contactEl.appendChild(d);
	});
	
  // info
	const infoEl = document.getElementById('info');
	data.info.forEach(c => {
		const d = document.createElement('div');
		d.className = 'info-item';
		
		// Tạo phần type in đậm
		const typeSpan = document.createElement('span');
		typeSpan.innerHTML = `<strong>${c.type}</strong>: `;
		
		// Tạo phần text
		const textSpan = document.createElement('span');
		textSpan.textContent = c.text;
		
		// Thêm cả hai vào div
		d.appendChild(typeSpan);
		d.appendChild(textSpan);
		
		infoEl.appendChild(d);
	});
  // skills
  const skills = document.getElementById('skills');
  data.skills.forEach(s=>{
    const li = document.createElement('li'); li.innerText = s; skills.appendChild(li);
  });

  // experience
  const exp = document.getElementById('experience');
  data.experience.forEach(e=>{
    const block = document.createElement('div'); block.className='exp-block';
    block.innerHTML = `<strong>${e.position} — ${e.company}</strong><div class="period">${e.period}</div><p>${e.description}</p>`;
    exp.appendChild(block);
  });

  // projects
  const projects = document.getElementById('projects');
  data.projects.forEach(p=>{
    const div = document.createElement('div'); div.className='proj neon-border';
    div.innerHTML = `<img src="${p.image}" alt="${p.name}"/><div style="padding:8px"><strong>${p.name}</strong></div>`;
    projects.appendChild(div);
  });

}).catch(err=>{
  console.error('Không thể tải info.json', err);
});

// Sau khi load info.json, thêm sự kiện popup
document.addEventListener('DOMContentLoaded', () => {
  const popup = document.getElementById('image-popup');
  const popupImg = document.getElementById('popup-image');
  const popupClose = document.getElementById('popup-close');

  if (!popup || !popupImg || !popupClose) {
    console.warn("Popup elements not found — kiểm tra lại HTML nha ❤️");
    return;
  }

  // Lắng nghe click vào ảnh dự án
  document.addEventListener('click', e => {
    const img = e.target.closest('.projects img');
    if (img) {
      popupImg.src = img.src;
      popup.classList.remove('hidden');
    }
  });

  // Đóng popup khi click nút hoặc click nền mờ
  popupClose.addEventListener('click', () => popup.classList.add('hidden'));
  popup.addEventListener('click', e => {
    if (e.target === popup) popup.classList.add('hidden');
  });
});
