from selenium.webdriver.common.by import By
from selenium.webdriver.support import expected_conditions as EC
from selenium.webdriver.support.ui import WebDriverWait
from selenium.common.exceptions import StaleElementReferenceException

BASE_URL = "http://localhost:3000"
MAX_LEN = 50

CARD = (By.CSS_SELECTOR, "[data-testid^='recipe-card-']")
SEARCH = (By.CSS_SELECTOR, "#recipe-search[data-ready='true']")
COUNT = (By.CSS_SELECTOR, "[data-testid='results-count']")
NO_RESULTS = (By.CSS_SELECTOR, "[data-testid='no-results']")
HINT = (By.CSS_SELECTOR, "[data-testid='search-hint']")
CLEAR = (By.CSS_SELECTOR, "[data-testid='clear-search']")


def wait(driver, timeout=10):
    return WebDriverWait(driver, timeout, ignored_exceptions=[StaleElementReferenceException])


def open_recipes(driver, query=""):
    """Open /recipes and wait until React has hydrated the search input."""
    driver.get(f"{BASE_URL}/recipes{query}")
    return wait(driver).until(EC.element_to_be_clickable(SEARCH))


def search(driver, text):
    box = driver.find_element(*SEARCH)
    box.send_keys(text)
    wait(driver).until(lambda d: d.find_element(*SEARCH).get_attribute("value") == text[:MAX_LEN])
    return box


def get_cards(driver):
    return driver.find_elements(*CARD)


def result_count(driver):
    return int(driver.find_element(*COUNT).text.split()[0])


def wait_for_count(driver, n):
    wait(driver).until(lambda d: result_count(d) == n and len(get_cards(d)) == n)


def card_titles(driver):
    return sorted(c.find_element(By.TAG_NAME, "h3").text for c in get_cards(driver))