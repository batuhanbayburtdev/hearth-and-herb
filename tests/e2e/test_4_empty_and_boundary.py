from helpers import (open_recipes, search, wait_for_count, result_count, get_cards,
                     HINT, CLEAR, SEARCH, MAX_LEN)


def test_empty_input_shows_all_without_hint(driver):
    open_recipes(driver)
    assert result_count(driver) == len(get_cards(driver))
    assert driver.find_elements(*HINT) == []


def test_whitespace_only_shows_all(driver):
    open_recipes(driver)
    total = result_count(driver)
    search(driver, "     ")
    wait_for_count(driver, total)


def test_one_character_is_ignored_and_shows_hint(driver):
    open_recipes(driver)
    total = result_count(driver)
    search(driver, "p")
    wait_for_count(driver, total)
    assert driver.find_element(*HINT).is_displayed()


def test_two_characters_filter_results(driver):
    open_recipes(driver)
    search(driver, "pi")
    wait_for_count(driver, 3)
    assert driver.find_elements(*HINT) == []


def test_input_is_limited_to_max_length(driver):
    open_recipes(driver)
    search(driver, "x" * (MAX_LEN + 10))
    assert len(driver.find_element(*SEARCH).get_attribute("value")) == MAX_LEN
    wait_for_count(driver, 0)


def test_clear_button_resets_search(driver):
    open_recipes(driver)
    total = result_count(driver)
    search(driver, "feta")
    wait_for_count(driver, 2)
    driver.find_element(*CLEAR).click()
    wait_for_count(driver, total)
    assert driver.find_element(*SEARCH).get_attribute("value") == ""