from selenium.webdriver.common.by import By
from helpers import open_recipes, get_cards, result_count


def test_recipes_page_loads(driver):
    open_recipes(driver)
    assert "All Recipes" in driver.find_element(By.TAG_NAME, "h1").text


def test_recipes_page_shows_cards(driver):
    open_recipes(driver)
    cards = get_cards(driver)
    assert len(cards) > 0
    assert result_count(driver) == len(cards)


def test_search_box_is_visible_and_empty(driver):
    box = open_recipes(driver)
    assert box.is_displayed()
    assert box.get_attribute("value") == ""