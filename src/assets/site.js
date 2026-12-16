;(() => {
  const root = document.documentElement
  const storage = {
    get(key) {
      try {
        return localStorage.getItem(key)
      } catch {
        return null
      }
    },
    set(key, value) {
      try {
        localStorage.setItem(key, value)
      } catch {
        // Private windows may refuse storage; the choice then lasts one page.
      }
    },
  }

  // Theme toggle (dark by default, neutral charcoal #0c0c0e).
  const toggle = document.querySelector('[data-theme-toggle]')
  const themeColor = document.querySelector('meta[name="theme-color"]')
  const applyTheme = (theme) => {
    root.setAttribute('data-theme', theme)
    themeColor?.setAttribute('content', theme === 'dark' ? '#0c0c0e' : '#ffffff')
    if (!toggle) return
    const label = theme === 'dark' ? toggle.dataset.labelLight : toggle.dataset.labelDark
    toggle.setAttribute('aria-label', label)
    toggle.title = label
  }
  applyTheme(root.getAttribute('data-theme') === 'light' ? 'light' : 'dark')
  toggle?.addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark'
    storage.set('chilpa-theme', next)
    applyTheme(next)
  })

  // Language switch: persist preference and preserve section hash.
  for (const link of document.querySelectorAll('[data-lang-switch]')) {
    link.addEventListener('click', () => {
      storage.set('chilpa-lang', link.dataset.langSwitch)
      if (location.hash) link.hash = location.hash
    })
  }

  // Platform and architecture detection for the hero download buttons.
  const detectPlatform = () => {
    const agent = navigator.userAgent
    if (/Android|iPhone|iPad|iPod/i.test(agent)) return null
    const name = `${navigator.userAgentData?.platform ?? ''} ${navigator.platform ?? ''} ${agent}`
    if (/Mac/i.test(name)) return navigator.maxTouchPoints > 1 ? null : 'macos'
    if (/Win/i.test(name)) return 'windows'
    if (/Linux|X11|CrOS/i.test(name)) return 'linux'
    return null
  }

  const detectArch = async () => {
    const data = navigator.userAgentData
    if (data?.getHighEntropyValues) {
      try {
        const { architecture } = await data.getHighEntropyValues(['architecture'])
        if (architecture === 'arm') return 'arm64'
        if (architecture === 'x86') return 'x86_64'
      } catch {
        // Fall through to userAgent sniffing.
      }
    }
    return /aarch64|arm64|armv8/i.test(navigator.userAgent) ? 'arm64' : null
  }

  const hero = document.querySelector('[data-hero]')
  if (hero) {
    const buttons = [...hero.querySelectorAll('[data-platform]')]
    const match = buttons.find((button) => button.dataset.platform === detectPlatform())
    if (match) {
      if (!match.classList.contains('btn-primary')) {
        for (const button of buttons) button.classList.remove('btn-primary')
        match.classList.add('btn-primary')
        hero.prepend(match)
      }
      detectArch().then((arch) => {
        const url = arch && match.getAttribute(`data-href-${arch}`)
        if (url) match.href = url
      })
    }
  }

  // Interactive Feature Showcase tabs.
  const tabBar = document.querySelector('[data-tabs]')
  if (tabBar) {
    const tabs = [...tabBar.querySelectorAll('[data-tab]')]
    const panels = [...document.querySelectorAll('[data-panel]')]
    const activateTab = (id) => {
      for (const tab of tabs) {
        const active = tab.dataset.tab === id
        tab.setAttribute('aria-selected', String(active))
        tab.tabIndex = active ? 0 : -1
      }
      for (const panel of panels) {
        panel.hidden = panel.dataset.panel !== id
      }
    }
    for (const tab of tabs) {
      tab.addEventListener('click', () => activateTab(tab.dataset.tab))
      tab.addEventListener('keydown', (event) => {
        if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return
        event.preventDefault()
        const index = tabs.indexOf(tab)
        const next = tabs[(index + (event.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length]
        activateTab(next.dataset.tab)
        next.focus()
      })
    }
    const requested = new URLSearchParams(location.search).get('tab')
    if (requested && tabs.some((tab) => tab.dataset.tab === requested)) {
      activateTab(requested)
    }
  }

  // Downloads split buttons: full-width Linux drawer + mini Windows/macOS flyouts.
  const linuxBtn = document.querySelector('[data-linux-drawer-btn]')
  const linuxDrawer = document.getElementById('linux-drawer')
  const linuxCard = document.querySelector('[data-dl-card="linux"]')
  const flyoutBtns = [...document.querySelectorAll('[data-flyout]')]

  const closeAllFlyouts = () => {
    for (const button of flyoutBtns) {
      button.setAttribute('aria-expanded', 'false')
      const menu = document.getElementById(button.dataset.flyout)
      if (menu) menu.hidden = true
    }
  }

  const closeLinuxDrawer = () => {
    if (!linuxDrawer || !linuxBtn) return
    linuxDrawer.hidden = true
    linuxBtn.setAttribute('aria-expanded', 'false')
    linuxCard?.classList.remove('is-open')
  }

  if (linuxBtn && linuxDrawer) {
    linuxBtn.addEventListener('click', (event) => {
      event.stopPropagation()
      closeAllFlyouts()
      const open = linuxDrawer.hidden
      linuxDrawer.hidden = !open
      linuxBtn.setAttribute('aria-expanded', String(open))
      linuxCard?.classList.toggle('is-open', open)
    })
  }

  for (const button of flyoutBtns) {
    button.addEventListener('click', (event) => {
      event.stopPropagation()
      const target = document.getElementById(button.dataset.flyout)
      if (!target) return
      const willOpen = target.hidden
      closeAllFlyouts()
      if (willOpen) {
        closeLinuxDrawer()
        target.hidden = false
        button.setAttribute('aria-expanded', 'true')
      }
    })
  }

  if (flyoutBtns.length || linuxBtn) {
    document.addEventListener('click', (event) => {
      if (!event.target.closest('.split-wrap')) closeAllFlyouts()
    })
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        closeAllFlyouts()
        closeLinuxDrawer()
      }
    })
    const params = new URLSearchParams(location.search)
    if (params.get('linux') === 'open' && linuxDrawer && linuxBtn) {
      linuxDrawer.hidden = false
      linuxBtn.setAttribute('aria-expanded', 'true')
      linuxCard?.classList.add('is-open')
    }
    const flyoutParam = params.get('flyout')
    if (flyoutParam) {
      const target = document.getElementById(`flyout-${flyoutParam}`)
      const trigger = document.querySelector(`[data-flyout="flyout-${flyoutParam}"]`)
      if (target && trigger) {
        target.hidden = false
        trigger.setAttribute('aria-expanded', 'true')
      }
    }
  }

  // Copy buttons for install / repository / quarantine commands.
  for (const button of document.querySelectorAll('[data-copy]')) {
    const label = button.getAttribute('aria-label')
    button.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(button.dataset.copy)
      } catch {
        return
      }
      button.classList.add('is-copied')
      button.setAttribute('aria-label', button.dataset.labelCopied)
      setTimeout(() => {
        button.classList.remove('is-copied')
        button.setAttribute('aria-label', label)
      }, 1800)
    })
  }

  // Changes between versions on the downloads page.
  const changes = document.querySelector('[data-changes]')
  const from = changes?.querySelector('[data-changes-from]')
  const to = changes?.querySelector('[data-changes-to]')
  if (from && to) {
    const releases = [...changes.querySelectorAll('.release')]
    const showRange = () => {
      const a = Number(from.value)
      const b = Number(to.value)
      const newest = Math.min(a, b)
      const oldest = Math.max(a, b)
      for (const release of releases) {
        const index = Number(release.dataset.index)
        release.hidden = a === b ? index !== a : index < newest || index >= oldest
      }
    }
    from.addEventListener('change', showRange)
    to.addEventListener('change', showRange)
    showRange()
  }

  // Universal lightbox for screenshots and timeline poster.
  const lightbox = document.getElementById('shot-lightbox')
  const lightboxImg = document.getElementById('shot-lightbox-img')
  const lightboxCap = document.getElementById('shot-lightbox-cap')
  const lightboxClose = document.getElementById('shot-lightbox-close')
  if (lightbox && lightboxImg) {
    const openLightbox = (src, alt, caption) => {
      lightboxImg.src = src
      lightboxImg.alt = alt || caption || ''
      if (lightboxCap) lightboxCap.textContent = caption || alt || ''
      lightbox.showModal()
    }
    for (const img of document.querySelectorAll('img[data-zoom]')) {
      img.addEventListener('click', () => {
        openLightbox(img.dataset.zoomSrc || img.currentSrc || img.src, img.alt, img.dataset.zoom)
      })
    }
    for (const trigger of document.querySelectorAll('[data-zoom-trigger]')) {
      trigger.addEventListener('click', () => {
        openLightbox(trigger.dataset.zoomTrigger, trigger.dataset.zoomCap, trigger.dataset.zoomCap)
      })
    }
    lightboxClose?.addEventListener('click', () => lightbox.close())
    lightbox.addEventListener('click', (event) => {
      if (event.target === lightbox) lightbox.close()
    })
  }
})()
