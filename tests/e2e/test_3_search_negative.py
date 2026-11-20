import pytest
from selenium.webdriver.common.by import By
from helpers import (open_recipes, search, wait_for_count, get_cards, result_count,
                     wait, NO_RESULTS, SEARCH, BASE_URL)


@pytest.mark.parametrize("query", ["xyz", "pizzaa", "<script>alert(1)</script>", "' OR 1=1 --", "12345"])
def test_no_results_for_non_existing_data(driver, query):
    open_recipes(driver)
    search(driver, query)
    wait_for_count(driver, 0)
    assert get_cards(driver) == []
    assert driver.find_element(*NO_RESULTS).is_displayed()


def test_words_that_exist_separately_but_not_together(driver):
    open_recipes(driver)
    search(driver, "pizza chocolate")
    wait_for_count(driver, 0)
    assert driver.find_element(*NO_RESULTS).is_displayed()


def test_clear_button_in_empty_state_restores_list(driver):
    open_recipes(driver)
    total = result_count(driver)
    search(driver, "xyz")
    wait_for_count(driver, 0)
    driver.find_element(*NO_RESULTS).find_element(By.TAG_NAME, "button").click()
    wait_for_count(driver, total)
    assert driver.find_element(*SEARCH).get_attribute("value") == ""


def test_unknown_recipe_url_shows_404(driver):
    driver.get(f"{BASE_URL}/recipes/999")
    h1 = wait(driver).until(lambda d: d.find_element(By.TAG_NAME, "h1"))
    assert "menu" in h1.text