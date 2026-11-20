import os
import re
import pytest
from selenium import webdriver

SHOT_DIR = os.path.join(os.path.dirname(__file__), "screenshots")


@pytest.fixture
def driver(request):
    options = webdriver.EdgeOptions()
    options.add_argument("--window-size=1400,1000")
    d = webdriver.Edge(options=options)
    try:
        yield d
    finally:
        os.makedirs(SHOT_DIR, exist_ok=True)
        name = re.sub(r"[^\w\-]+", "_", request.node.name).strip("_")
        d.save_screenshot(os.path.join(SHOT_DIR, f"{name}.png"))
        d.quit()