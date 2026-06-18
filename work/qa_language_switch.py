from pathlib import Path
from playwright.sync_api import sync_playwright


url = "http://127.0.0.1:5173"
screenshot_path = Path("work/portfolio-language-switch.png")

with sync_playwright() as p:
    browser = p.chromium.launch(headless=True)
    page = browser.new_page(viewport={"width": 1440, "height": 1000}, device_scale_factor=1)
    page.goto(url, wait_until="domcontentloaded")
    page.evaluate("window.localStorage.setItem('portfolio-language', 'zh')")
    page.reload(wait_until="domcontentloaded")
    page.wait_for_selector(".language-switch")

    before = page.evaluate(
        """
        () => ({
          navLinks: Array.from(document.querySelectorAll('.nav-links a')).map((a) => a.textContent.trim()),
          contactLabel: document.querySelector('.header-contact span')?.textContent.trim(),
          activeLanguage: document.querySelector('.language-switch button.is-active')?.textContent.trim(),
        })
        """
    )

    page.click(".language-switch button:nth-child(2)")
    page.wait_for_timeout(350)

    after = page.evaluate(
        """
        () => {
          const languageSwitch = document.querySelector('.language-switch').getBoundingClientRect()
          const contact = document.querySelector('.header-contact').getBoundingClientRect()
          return {
            navLinks: Array.from(document.querySelectorAll('.nav-links a')).map((a) => a.textContent.trim()),
            contactLabel: document.querySelector('.header-contact span')?.textContent.trim(),
            activeLanguage: document.querySelector('.language-switch button.is-active')?.textContent.trim(),
            storedLanguage: window.localStorage.getItem('portfolio-language'),
            documentLanguage: document.documentElement.lang,
            switchIsLeftOfContact: languageSwitch.right <= contact.left,
          }
        }
        """
    )

    page.screenshot(path=str(screenshot_path), full_page=False)
    browser.close()

print({"before": before, "after": after, "screenshot": str(screenshot_path)})
