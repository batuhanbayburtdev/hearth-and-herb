import pytest
from selenium.webdriver.common.by import By
from helpers import open_recipes, search, wait_for_count, card_titles, wait, COUNT, get_cards


def test_search_by_exact_title(driver):
    open_recipes(driver)
    search(driver, "Shakshuka")
    wait_for_count(driver, 1)
    assert card_titles(driver) == ["Shakshuka"]


def test_search_by_partial_title(driver):
    open_recipes(driver)
    search(driver, "pizz")
    wait_for_count(driver, 1)
    assert card_titles(driver) == ["Margherita Pizza"]


@pytest.mark.parametrize("query", ["SHAKSHUKA", "shakshuka", "ShAkShUkA", "  shakshuka  ", "shakshúka"])
def test_search_input_variations(driver, query):
    open_recipes(driver)
    search(driver, query)
    wait_for_count(driver, 1)
    assert card_titles(driver) == ["Shakshuka"]


def test_search_by_ingredient(driver):
    open_recipes(driver)
    search(driver, "feta")
    wait_for_count(driver, 2)
    assert card_titles(driver) == ["Greek Village Salad", "Shakshuka"]


def test_search_multiple_words_any_order(driver):
    open_recipes(driver)
    search(driver, "cake chocolate")
    wait_for_count(driver, 1)
    assert card_titles(driver) == ["Chocolate Lava Cake"]


def test_results_count_mentions_query(driver):
    open_recipes(driver)
    search(driver, "basil")
    wait_for_count(driver, 2)
    assert "basil" in driver.find_element(*COUNT).text


def test_open_recipe_from_search_results(driver):
    open_recipes(driver)
    search(driver, "lava")
    wait_for_count(driver, 1)
    get_cards(driver)[0].click()
    wait(driver).until(lambda d: "/recipes/8" in d.current_url)
    assert driver.find_element(By.TAG_NAME, "h1").text == "Chocolate Lava Cake"