document.addEventListener('DOMContentLoaded', function() {
  // ---- MOBILE MENU TOGGLE ----
  const menuBtn = document.getElementById('mobileMenuBtn');
  const mobileNav = document.getElementById('mobileNav');

  if (menuBtn && mobileNav) {
    menuBtn.addEventListener('click', function(e) {
      e.stopPropagation();
      mobileNav.classList.toggle('active');
      const icon = menuBtn.querySelector('i');
      if (mobileNav.classList.contains('active')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-times');
      } else {
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
      }
    });

    document.querySelectorAll('.mobile-link').forEach(link => {
      link.addEventListener('click', () => {
        mobileNav.classList.remove('active');
        const icon = menuBtn.querySelector('i');
        if (icon) {
          icon.classList.remove('fa-times');
          icon.classList.add('fa-bars');
        }
      });
    });
  }

  // ---- TYPING ANIMATION ----
  const typedElement = document.querySelector('.typed-text');
  if (typedElement) {
    const titles = [
      'Application Specialist',
      'Backend Developer',
      'Java · Spring Boot',
      'API designer'
    ];
    let idx = 0;
    let charIndex = 0;
    let isDeleting = false;

    function typeEffect() {
      const fullText = titles[idx];
      if (isDeleting) {
        charIndex--;
      } else {
        charIndex++;
      }

      typedElement.textContent = fullText.substring(0, charIndex);

      if (!isDeleting && charIndex === fullText.length) {
        isDeleting = true;
        setTimeout(typeEffect, 1800);
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        idx = (idx + 1) % titles.length;
        setTimeout(typeEffect, 300);
      } else {
        const speed = isDeleting ? 60 : 100;
        setTimeout(typeEffect, speed);
      }
    }
    typeEffect();
  }

  // ---- THEME TOGGLE ----
  const themeToggle = document.getElementById('themeToggle');
  if (themeToggle) {
    const icon = themeToggle.querySelector('i');
    themeToggle.addEventListener('click', () => {
      document.body.classList.toggle('light-mode');
      if (document.body.classList.contains('light-mode')) {
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
      } else {
        icon.classList.remove('fa-sun');
        icon.classList.add('fa-moon');
      }
    });
  }

  // ---- FETCH GITHUB DATA ----
  const username = 'gmabdullahalnoman';
  
  async function fetchGitHubData() {
    try {
      const userResponse = await fetch(`https://api.github.com/users/${username}`);
      const userData = await userResponse.json();
      
      const reposResponse = await fetch(`https://api.github.com/users/${username}/repos?per_page=100`);
      const reposData = await reposResponse.json();
      
      const totalStars = reposData.reduce((acc, repo) => acc + repo.stargazers_count, 0);
      
      document.getElementById('repo-count').textContent = userData.public_repos || 0;
      document.getElementById('star-count').textContent = totalStars || 0;
      document.getElementById('follower-count').textContent = userData.followers || 0;
      
      const contribGraph = document.getElementById('contrib-graph');
      if (contribGraph) {
        contribGraph.innerHTML = '';
        for (let i = 0; i < 35; i++) {
          const square = document.createElement('span');
          const rand = Math.random();
          if (rand < 0.2) {
            square.className = 'high';
          } else if (rand < 0.5) {
            square.className = 'mid';
          }
          contribGraph.appendChild(square);
        }
      }
      
      document.getElementById('gh-activity').textContent = ` ${userData.public_repos || 0} public repositories · ${totalStars} total stars`;
      
    } catch (error) {
      console.error('Error fetching GitHub data:', error);
      document.getElementById('repo-count').textContent = '—';
      document.getElementById('star-count').textContent = '—';
      document.getElementById('follower-count').textContent = '—';
      document.getElementById('gh-activity').textContent = 'GitHub data temporarily unavailable';
    }
  }
  
  fetchGitHubData();

  // ---- FETCH REPOS ----
  async function fetchRepos() {
    try {
      const response = await fetch(`https://api.github.com/users/gmabdullahalnoman/repos?sort=updated&per_page=6`);
      const repos = await response.json();
      
      const container = document.getElementById('repo-cards');
      if (!container) return;
      
      container.innerHTML = '';
      const reposToIgnore = ['example-repo'];
      
      repos.forEach(repo => {
        if (reposToIgnore.includes(repo.name)) return;
        
        const card = document.createElement('div');
        card.className = 'project-card glass card-hover';
        card.innerHTML = `
          <h3>${repo.name}</h3>
          <p>${repo.description || 'No description provided'}</p>
          <div class="tech-tags">
            <span>${repo.language || 'Various'}</span>
            <span><i class="fas fa-star"></i> ${repo.stargazers_count}</span>
          </div>
          <a href="${repo.html_url}" class="card-link" target="_blank"><i class="fab fa-github"></i> GitHub</a>
        `;
        container.appendChild(card);
      });
    } catch (error) {
      console.error('Error fetching repos:', error);
    }
  }
  
  fetchRepos();

  // ---- DOWNLOAD VCARD ----
  document.getElementById('downloadVcard')?.addEventListener('click', function() {
    const vcardData = `BEGIN:VCARD
VERSION:3.0
FN:Abdullah Al Noman
TITLE:Application Specialist | Backend Developer
EMAIL:gmabdullahalnoman@gmail.com
TEL:+8801789372716
TEL:+8801901365552
URL:https://github.com/gmabdullahalnoman
URL:https://linkedin.com/in/gmabdullahalnoman
END:VCARD`;
    
    const blob = new Blob([vcardData], { type: 'text/vcard' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'abdullah-al-noman.vcf';
    a.click();
    window.URL.revokeObjectURL(url);
  });

  // ---- SMOOTH SCROLL ----
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href === '#') return;
      const targetElement = document.querySelector(href);
      if (targetElement) {
        e.preventDefault();
        targetElement.scrollIntoView({ behavior: 'smooth' });
        history.pushState(null, null, href);
      }
    });
  });

  // ---- CLOSE MOBILE NAV ON OUTSIDE CLICK ----
  document.addEventListener('click', function(e) {
    if (mobileNav && mobileNav.classList.contains('active')) {
      if (!mobileNav.contains(e.target) && !menuBtn.contains(e.target)) {
        mobileNav.classList.remove('active');
        const icon = menuBtn.querySelector('i');
        if (icon) {
          icon.classList.remove('fa-times');
          icon.classList.add('fa-bars');
        }
      }
    }
  });
});