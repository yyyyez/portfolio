from pathlib import Path
from playwright.sync_api import sync_playwright


url = "http://127.0.0.1:5173"
screenshot_path = Path("work/portfolio-home.png")
video_mid_path = Path("work/portfolio-video-mid.png")
floating_nav_path = Path("work/portfolio-floating-nav.png")
projects_path = Path("work/portfolio-projects.png")
contact_path = Path("work/portfolio-contact.png")

with sync_playwright() as p:
    browser = p.chromium.launch(headless=True)
    page = browser.new_page(viewport={"width": 1440, "height": 1000}, device_scale_factor=1)
    messages = []
    page.on("console", lambda msg: messages.append(f"{msg.type}: {msg.text}"))
    page.goto(url, wait_until="domcontentloaded")
    page.wait_for_selector("text=张昊天")
    page.wait_for_selector("video.hero-video source", state="attached")
    page.wait_for_timeout(1000)
    page.hover(".secondary-action")
    page.wait_for_timeout(260)
    hover_secondary_bg = page.evaluate(
        "getComputedStyle(document.querySelector('.secondary-action')).backgroundColor"
    )
    page.hover(".primary-action")
    page.wait_for_timeout(260)
    hover_play_bg = page.evaluate(
        "getComputedStyle(document.querySelector('.primary-action .play-icon')).backgroundColor"
    )
    page.hover(".header-contact")
    page.wait_for_timeout(260)
    hover_header_bg = page.evaluate(
        "getComputedStyle(document.querySelector('.header-contact')).backgroundColor"
    )
    page.screenshot(path=str(screenshot_path), full_page=False)
    page.evaluate("window.scrollTo(0, window.innerHeight + 120)")
    page.wait_for_timeout(600)
    floating_header = page.evaluate(
        """
        () => {
          const header = document.querySelector('.site-header')
          const styles = getComputedStyle(header)
          return {
            className: header.className,
            position: styles.position,
            top: styles.top,
            borderRadius: styles.borderRadius,
            backdropFilter: styles.backdropFilter || styles.webkitBackdropFilter,
            backgroundColor: styles.backgroundColor,
          }
        }
        """
    )
    page.screenshot(path=str(floating_nav_path), full_page=False)
    page.evaluate(
        """
        () => {
          const video = document.querySelector('video.hero-video')
          if (video?.duration && Number.isFinite(video.duration)) {
            video.currentTime = Math.min(video.duration * 0.42, 8)
          }
        }
        """
    )
    page.wait_for_timeout(1200)
    page.screenshot(path=str(video_mid_path), full_page=False)
    page.locator("#projects").scroll_into_view_if_needed()
    page.wait_for_timeout(300)
    page.screenshot(path=str(projects_path), full_page=False)
    page.locator("#contact").scroll_into_view_if_needed()
    page.wait_for_timeout(300)
    page.screenshot(path=str(contact_path), full_page=False)
    report = page.evaluate(
        """
        (colors) => ({
          title: document.querySelector('h1')?.innerText,
          navLinks: Array.from(document.querySelectorAll('.nav-links a')).map((a) => a.textContent),
          hasVideo: Boolean(document.querySelector('video.hero-video')),
          videoSource: document.querySelector('video.hero-video source')?.getAttribute('src'),
          videoCurrentSrc: document.querySelector('video.hero-video')?.currentSrc,
          videoReadyState: document.querySelector('video.hero-video')?.readyState,
          videoCurrentTime: Number(document.querySelector('video.hero-video')?.currentTime || 0).toFixed(2),
          videoDuration: Number(document.querySelector('video.hero-video')?.duration || 0).toFixed(2),
          hoverSecondaryBg: colors.secondary,
          hoverPlayBg: colors.play,
          hoverHeaderBg: colors.header,
          floatingHeader: colors.floatingHeader,
          projectCards: document.querySelectorAll('.project-card').length,
          strengthCards: document.querySelectorAll('.strength-card').length,
          contactLinks: document.querySelectorAll('#contact a').length,
          pageWidth: document.documentElement.clientWidth,
        })
        """,
        {
            "secondary": hover_secondary_bg,
            "play": hover_play_bg,
            "header": hover_header_bg,
            "floatingHeader": floating_header,
        },
    )
    browser.close()

print(report)
if messages:
    print("console:")
    for message in messages:
        print(message)
