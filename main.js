// Loader
window.addEventListener('DOMContentLoaded', () => {
  setTimeout(() => {
    document.getElementById('loader').classList.add('hidden')
  }, 1000)
})

// Dark Mode Toggle
const html = document.documentElement
const darkBtn = document.getElementById('toggleDark')
const sunIcon = document.getElementById('sunIcon')
const moonIcon = document.getElementById('moonIcon')
const darkBtnMobile = document.getElementById('toggleDarkMobile')
const sunIconMobile = document.getElementById('sunIconMobile')
const moonIconMobile = document.getElementById('moonIconMobile')

function setDarkMode(on) {
  if (on) {
    html.classList.add('dark')
    sunIcon.classList.remove('hidden')
    moonIcon.classList.add('hidden')
    sunIconMobile.classList.remove('hidden')
    moonIconMobile.classList.add('hidden')
    localStorage.setItem('theme', 'dark')
  } else {
    html.classList.remove('dark')
    sunIcon.classList.add('hidden')
    moonIcon.classList.remove('hidden')
    sunIconMobile.classList.add('hidden')
    moonIconMobile.classList.remove('hidden')
    localStorage.setItem('theme', 'light')
  }
}
const userTheme = localStorage.getItem('theme')
if (userTheme === 'light') setDarkMode(false)
else setDarkMode(true)

darkBtn && darkBtn.addEventListener('click', () => setDarkMode(!html.classList.contains('dark')))
darkBtnMobile && darkBtnMobile.addEventListener('click', () => setDarkMode(!html.classList.contains('dark')))

// Mobile Menu
const mobileMenuBtn = document.getElementById('mobileMenuBtn')
const mobileMenu = document.getElementById('mobileMenu')
mobileMenuBtn && mobileMenuBtn.addEventListener('click', () => {
  mobileMenu.classList.toggle('hidden')
})

// Smooth Scroll for nav links
document.querySelectorAll('.nav-link, .nav-link-mobile').forEach(link => {
  link.addEventListener('click', function (e) {
    const href = this.getAttribute('href')
    if (href.startsWith('#')) {
      e.preventDefault()
      document.querySelector(href).scrollIntoView({ behavior: 'smooth' })
      mobileMenu && mobileMenu.classList.add('hidden')
    }
  })
})

// Sticky Navbar shadow on scroll
const navbar = document.getElementById('navbar')
window.addEventListener('scroll', () => {
  if (window.scrollY > 20) {
    navbar.classList.add('shadow-lg')
  } else {
    navbar.classList.remove('shadow-lg')
  }
})

// Scroll To Top Button
const scrollToTop = document.getElementById('scrollToTop')
const footerScrollToTop = document.getElementById('footerScrollToTop')
window.addEventListener('scroll', () => {
  if (window.scrollY > 300) {
    scrollToTop.classList.remove('opacity-0', 'pointer-events-none')
  } else {
    scrollToTop.classList.add('opacity-0', 'pointer-events-none')
  }
})
scrollToTop && scrollToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }))
footerScrollToTop && footerScrollToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }))

// Hero slider (simple auto-loop, expand for more slides)
let heroIndex = 0
const heroSlides = document.querySelectorAll('#heroSlider > div')
function showHeroSlide(idx) {
  heroSlides.forEach((slide, i) => {
    slide.style.display = i === idx ? 'flex' : 'none'
  })
}
if (heroSlides.length) {
  showHeroSlide(heroIndex)
  setInterval(() => {
    heroIndex = (heroIndex + 1) % heroSlides.length
    showHeroSlide(heroIndex)
  }, 8000)
}

// About Modal
const readMoreBtn = document.getElementById('readMoreBtn')
const aboutModal = document.getElementById('aboutModal')
const closeAboutModal = document.getElementById('closeAboutModal')
readMoreBtn && readMoreBtn.addEventListener('click', (e) => {
  e.preventDefault()
  aboutModal.classList.remove('hidden')
  document.body.classList.add('modal-open')
})
closeAboutModal && closeAboutModal.addEventListener('click', () => {
  aboutModal.classList.add('hidden')
  document.body.classList.remove('modal-open')
})
aboutModal && aboutModal.addEventListener('click', (e) => {
  if (e.target === aboutModal) {
    aboutModal.classList.add('hidden')
    document.body.classList.remove('modal-open')
  }
})

// Projects Modal
const projects = [
  {
    id: 1,
    title: 'Personal Portfolio Website',
    img: 'assets/project1.jpg',
    desc: 'A modern, fully responsive portfolio website showcasing my skills, services, and work. Built with HTML, Tailwind CSS, and JavaScript.',
    tags: ['Web Development', 'UI/UX', 'Tailwind CSS'],
    link: 'https://rolandzogbay.github.io/portfolio'
  },
  {
    id: 2,
    title: 'Branding Identity Kit',
    img: 'assets/project2.jpg',
    desc: 'A cohesive branding package for a startup, including logo, color palette, and guidelines. Delivered in digital and print formats.',
    tags: ['Branding', 'Graphic Design'],
    link: '#'
  },
  {
    id: 3,
    title: 'E-Commerce Landing Page',
    img: 'assets/project3.jpg',
    desc: 'A high-converting landing page for an e-commerce brand, built for speed and clarity. Focused on user-centric design.',
    tags: ['Web Design', 'UI/UX'],
    link: '#'
  }
]
const viewProjectBtns = document.querySelectorAll('.view-project-btn')
const projectModal = document.getElementById('projectModal')
const closeProjectModal = document.getElementById('closeProjectModal')
const projectModalContent = document.getElementById('projectModalContent')

viewProjectBtns.forEach(btn => {
  btn.addEventListener('click', function () {
    const project = projects.find(p => p.id == this.dataset.project)
    if (project) {
      projectModalContent.innerHTML = `
        <img src="${project.img}" alt="${project.title}" class="w-full h-48 object-cover rounded mb-4">
        <h3 class="text-2xl font-bold text-primary mb-2">${project.title}</h3>
        <p class="mb-3 text-gray-200">${project.desc}</p>
        <ul class="flex flex-wrap gap-2 mb-4 text-xs text-primary">
          ${project.tags.map(tag => `<li class="bg-gray-800 px-2 py-1 rounded">${tag}</li>`).join('')}
        </ul>
        <a href="${project.link}" target="_blank" class="mt-2 px-4 py-2 bg-primary text-white rounded hover:bg-accent transition-colors font-semibold inline-block">Open Project</a>
      `
      projectModal.classList.remove('hidden')
      document.body.classList.add('modal-open')
    }
  })
})
closeProjectModal && closeProjectModal.addEventListener('click', () => {
  projectModal.classList.add('hidden')
  document.body.classList.remove('modal-open')
})
projectModal && projectModal.addEventListener('click', (e) => {
  if (e.target === projectModal) {
    projectModal.classList.add('hidden')
    document.body.classList.remove('modal-open')
  }
})

// Testimonials Slider
let testimonialIndex = 0
const testimonialSlides = document.querySelectorAll('.testimonial-slide')
const testimonialDots = document.querySelectorAll('.testimonial-dot')
function showTestimonial(idx) {
  testimonialSlides.forEach((slide, i) => {
    slide.classList.toggle('hidden', i !== idx)
  })
  testimonialDots.forEach((dot, i) => {
    dot.classList.toggle('opacity-70', i === idx)
    dot.classList.toggle('opacity-30', i !== idx)
  })
}
testimonialDots.forEach(dot => {
  dot.addEventListener('click', function () {
    testimonialIndex = parseInt(this.dataset.index)
    showTestimonial(testimonialIndex)
  })
})
if (testimonialSlides.length) {
  showTestimonial(testimonialIndex)
  setInterval(() => {
    testimonialIndex = (testimonialIndex + 1) % testimonialSlides.length
    showTestimonial(testimonialIndex)
  }, 7000)
}

// Contact Form Validation
const contactForm = document.getElementById('contactForm')
if (contactForm) {
  contactForm.addEventListener('submit', function (e) {
    e.preventDefault()
    let valid = true
    const name = contactForm.name
    const email = contactForm.email
    const message = contactForm.message
    const nameError = document.getElementById('nameError')
    const emailError = document.getElementById('emailError')
    const messageError = document.getElementById('messageError')
    nameError.classList.add('hidden')
    emailError.classList.add('hidden')
    messageError.classList.add('hidden')

    if (!name.value.trim()) {
      nameError.classList.remove('hidden')
      valid = false
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!email.value.trim() || !emailPattern.test(email.value)) {
      emailError.classList.remove('hidden')
      valid = false
    }
    if (!message.value.trim()) {
      messageError.classList.remove('hidden')
      valid = false
    }
    if (valid) {
      // Normally send form via AJAX or to an API endpoint.
      document.getElementById('formMessage').textContent = 'Thank you! Your message has been sent.'
      contactForm.reset()
      setTimeout(() => { document.getElementById('formMessage').textContent = '' }, 5000)
    }
  })
}

// Scroll-based Animations
AOS.init({
  once: true,
  duration: 700,
  offset: 80,
})

// Copyright year
document.getElementById('year').textContent = new Date().getFullYear()

// Search bar (basic highlight/filter implementation)
const searchForm = document.getElementById('searchForm')
const searchInput = document.getElementById('searchInput')
if (searchForm && searchInput) {
  searchForm.addEventListener('submit', function (e) {
    e.preventDefault()
    const q = searchInput.value.toLowerCase()
    if (!q) return
    // Try to scroll to the first section that matches the query in id/title
    const sections = document.querySelectorAll('section')
    let found = false
    sections.forEach(section => {
      const id = section.id.toLowerCase()
      const title = section.querySelector('h2')?.textContent.toLowerCase() || ''
      if (id.includes(q) || title.includes(q)) {
        section.scrollIntoView({ behavior: 'smooth' })
        found = true
      }
    })
    if (!found) {
      alert('No matching section found!')
    }
    searchInput.blur()
  })
}