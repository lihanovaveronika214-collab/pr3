import 'normalize.css'

import Swiper from 'swiper'
import { Pagination } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/pagination'

import '../styles/main.scss'

const TABLET_WIDTH = 768
const WIDE_WIDTH = 1440

const page = document.body



const tabs = document.querySelectorAll('.tabs__btn')

tabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    tabs.forEach((item) => {
      item.classList.remove('tabs__btn--active')
      item.setAttribute('aria-selected', 'false')
    })

    tab.classList.add('tabs__btn--active')
    tab.setAttribute('aria-selected', 'true')
    tab.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' })
  })
})



const article = document.querySelector('.article')
const articleMore = document.querySelector('.article__more')

if (article && articleMore) {
  const articleMoreText = articleMore.querySelector('span')

  articleMore.addEventListener('click', () => {
    const isOpen = article.classList.toggle('article--open')
    articleMore.setAttribute('aria-expanded', String(isOpen))
    articleMoreText.textContent = isOpen ? 'Свернуть' : 'Читать далее'
  })
}



const burgerBtn = document.getElementById('burger')
const mobileMenu = document.getElementById('mobile-menu')
const closeMenuBtn = mobileMenu.querySelector('.mobile-menu__close')

function setMenuOpen(isOpen) {
  mobileMenu.classList.toggle('mobile-menu--open', isOpen)
  burgerBtn.setAttribute('aria-expanded', String(isOpen))
  page.classList.toggle('page--menu-open', isOpen)
}

function isMenuOpen() {
  return mobileMenu.classList.contains('mobile-menu--open')
}

burgerBtn.addEventListener('click', () => setMenuOpen(!isMenuOpen()))
closeMenuBtn.addEventListener('click', () => setMenuOpen(false))


document.addEventListener('click', (event) => {
  if (!isMenuOpen()) return

  const isInsideMenu = event.target.closest('#mobile-menu')
  const isBurger = event.target.closest('#burger')
  const isModalTrigger = event.target.closest('[data-modal-open]')

  if (!isInsideMenu && !isBurger && !isModalTrigger) {
    setMenuOpen(false)
  }
})

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && isMenuOpen()) {
    setMenuOpen(false)
    burgerBtn.focus()
  }
})


window.matchMedia(`(min-width: ${WIDE_WIDTH}px)`).addEventListener('change', (event) => {
  if (event.matches) setMenuOpen(false)
})

const menuLinks = mobileMenu.querySelectorAll('.mobile-menu__link')

menuLinks.forEach((link) => {
  link.addEventListener('click', () => {
    menuLinks.forEach((item) => {
      item.classList.remove('mobile-menu__link--active')
      item.removeAttribute('aria-current')
    })

    link.classList.add('mobile-menu__link--active')
    link.setAttribute('aria-current', 'page')
  })
})

const languageButtons = mobileMenu.querySelectorAll('.mobile-menu__lang')

languageButtons.forEach((button) => {
  button.addEventListener('click', () => {
    languageButtons.forEach((language) => {
      const isActive = language === button
      language.classList.toggle('mobile-menu__lang--active', isActive)
      language.setAttribute('aria-pressed', String(isActive))
    })
  })
})


const isMobile = window.innerWidth < TABLET_WIDTH

if (isMobile) {
  document.querySelectorAll('.section__slider').forEach((slider) => {
    new Swiper(slider, {
      modules: [Pagination],
      slidesPerView: 'auto',
      spaceBetween: 16,
      observer: true,
      observeParents: true,
      pagination: {
        el: slider.querySelector('.swiper-pagination'),
        clickable: true,
        type: 'bullets',
      },
    })
  })
}


document.querySelectorAll('.section__more').forEach((button) => {
  const section = button.closest('.section')
  const label = button.querySelector('span')

  button.addEventListener('click', () => {
    const isOpen = section.classList.toggle('section--open')
    button.setAttribute('aria-expanded', String(isOpen))
    label.textContent = isOpen ? 'Скрыть' : 'Показать все'
  })
})


document.querySelectorAll('[data-modal-open]').forEach((button) => {
  button.addEventListener('click', () => {
    const modal = document.getElementById(button.dataset.modalOpen)

    setMenuOpen(false)
    if (!modal.open) modal.showModal()
    page.classList.add('page--modal-open')
  })
})

document.querySelectorAll('.modal').forEach((modal) => {
  modal.querySelector('.modal__close').addEventListener('click', () => modal.close())


  modal.addEventListener('click', (event) => {
    if (event.target === modal) modal.close()
  })

  modal.addEventListener('close', () => page.classList.remove('page--modal-open'))

  modal.querySelector('.modal__form').addEventListener('submit', (event) => {
    event.preventDefault()
    event.target.reset()
    modal.close()
  })
})
