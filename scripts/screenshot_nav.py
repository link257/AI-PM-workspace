from playwright.sync_api import sync_playwright
import time

with sync_playwright() as p:
    browser = p.chromium.launch(headless=True)
    page = browser.new_page(viewport={"width": 1440, "height": 900})
    page.goto("http://localhost:3000/navigation", wait_until="networkidle")
    time.sleep(4)
    page.screenshot(path="D:/aipm-workspace/public/nav-screenshot.png", full_page=True)
    print("Screenshot saved to public/nav-screenshot.png")
    browser.close()
