const app = document.body.dataset.app
const config = window.AppFactoryContact ?? {}
const email = (config[app] || config.defaultEmail || '').trim()
if (/^[a-z0-9.+_-]+@[a-z0-9.-]+\.[a-z]{2,}$/i.test(email)) {
  const subject = document.title.replace(/ · /g, ' - ')
  for (const link of document.querySelectorAll('[data-contact-link]')) {
    link.href = 'mailto:' + email + '?subject=' + encodeURIComponent(subject)
    link.textContent = email
    link.hidden = false
  }
  for (const message of document.querySelectorAll('[data-contact-missing]')) message.hidden = true
}
