"""Manual QA can reproduce these checks; optional automated run: python docs/browser-check.py."""
from os import environ
from pathlib import Path
from playwright.sync_api import sync_playwright, expect

base = environ.get("APPLYLOG_URL", "http://127.0.0.1:3001")
with sync_playwright() as p:
    args = {"executable_path": environ["CHROMIUM_PATH"]} if "CHROMIUM_PATH" in environ else {}
    browser = p.chromium.launch(**args, args=["--no-sandbox"])
    page = browser.new_page(viewport={"width": 1120, "height": 900})
    page.goto(base)
    expect(page.get_by_role("heading", name="Application tracker")).to_be_visible()
    expect(page.get_by_text("Northstar Labs", exact=True)).to_be_visible()
    page.get_by_role("textbox", name="Company").fill("   ")
    page.get_by_role("textbox", name="Role").fill("Platform Intern")
    page.get_by_role("button", name="Add application").click()
    expect(page.get_by_role("alert")).to_contain_text("Enter a company and role")
    page.get_by_role("textbox", name="Company").fill("Willow Robotics")
    page.get_by_role("button", name="Add application").click()
    expect(page.get_by_text("Willow Robotics was added.")).to_be_visible()
    page.get_by_role("combobox", name="Change status for Willow Robotics, Platform Intern").select_option("Interview")
    expect(page.get_by_text("Willow Robotics moved to Interview.")).to_be_visible()
    page.get_by_role("combobox", name="Filter by status").select_option("Interview")
    expect(page.get_by_text("2 applications shown")).to_be_visible()
    expect(page.get_by_text("Copperline Studio", exact=True)).to_have_count(0)
    page.reload()
    expect(page.get_by_role("combobox", name="Change status for Willow Robotics, Platform Intern")).to_have_value("Interview")
    page.screenshot(path=str(Path(__file__).with_name("applylog-desktop.png")), full_page=True)
    page.set_viewport_size({"width": 390, "height": 844})
    expect(page.get_by_role("button", name="Add application")).to_be_visible()
    assert page.evaluate("document.documentElement.scrollWidth === window.innerWidth")
    page.screenshot(path=str(Path(__file__).with_name("applylog-mobile.png")), full_page=True)
    browser.close()
print("Browser checks passed: validation, add, update, filter, persistence, mobile layout.")
