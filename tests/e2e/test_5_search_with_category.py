from helpers import open_recipes, search, wait_for_count, card_titles, NO_RESULTS


def test_search_within_category(driver):
    open_recipes(driver, "?category=breakfast")
    search(driver, "egg")
    wait_for_count(driver, 2)
    assert card_titles(driver) == ["Fluffy Buttermilk Pancakes", "Shakshuka"]


def test_search_for_item_outside_category_returns_nothing(driver):
    open_recipes(driver, "?category=breakfast")
    search(driver, "pizza")
    wait_for_count(driver, 0)
    assert driver.find_element(*NO_RESULTS).is_displayed()