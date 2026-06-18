from pathlib import Path
from playwright.sync_api import sync_playwright

with sync_playwright() as p:
    browser = p.chromium.launch(headless=True)
    page = browser.new_page(viewport={"width": 1440, "height": 1000}, device_scale_factor=1)
    page.set_content(
        """
        <html>
          <body style="margin:0;background:#000;">
            <video id="v" src="http://127.0.0.1:5173/assets/hero-background.mp4"
              muted autoplay loop playsinline
              style="width:100vw;height:100vh;object-fit:cover;filter:brightness(1.5);">
            </video>
          </body>
        </html>
        """,
        wait_until="domcontentloaded",
    )
    page.wait_for_function("document.querySelector('#v').readyState >= 3")
    report = page.evaluate(
        """
        async () => {
          const video = document.querySelector('#v')
          video.currentTime = Math.min(video.duration * 0.5, 20)
          await new Promise((resolve) => setTimeout(resolve, 1200))
          return {
            duration: video.duration,
            currentTime: video.currentTime,
            videoWidth: video.videoWidth,
            videoHeight: video.videoHeight,
          }
        }
        """
    )
    page.screenshot(path=str(Path("work/video-direct.png")), full_page=False)
    browser.close()
    print(report)
