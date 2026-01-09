/* eslint-disable jsx-a11y/accessible-emoji */
import { useState } from 'react';
import './App.scss';

import classNames from 'classnames';

import usersFromServer from './api/users';
import categoriesFromServer from './api/categories';
import productsFromServer from './api/products';

import { ProductList } from './components/ProductList/ProductList';
import { FilterUser } from './components/FilterUser/FilterUser';
import { FilterCategory } from './components/FilterCategory/FilterCategory';

const FILTER_USER_ALL = 'All';
const FILTER_CATEGORY_ALL = 'All';

const products = productsFromServer.map(product => {
  const category = categoriesFromServer.find(
    ctg => ctg.id === product.categoryId,
  ); // find by product.categoryId
  const user = usersFromServer.find(u => u.id === category.ownerId); // find by category.ownerId

  return { ...product, category, user };
});

export const App = () => {
  const [filterByUser, setFilterByUser] = useState(FILTER_USER_ALL);

  const [filterByCategory, setFilterByCategory] = useState(new Set());

  const [searchFilter, setSearchFilter] = useState('');

  let filteredProducts = products;

  function productsByUser() {
    if (filterByUser !== FILTER_USER_ALL) {
      filteredProducts = filteredProducts.filter(
        product => product.user.id === filterByUser,
      );
    }
  }

  function productsByCategory() {
    if (filterByCategory.size > 0) {
      filteredProducts = filteredProducts.filter(
        product => filterByCategory.has(product.category.id),
        // eslint-disable-next-line function-paren-newline
      );
    }
  }

  function productsBySearch() {
    if (searchFilter) {
      filteredProducts = filteredProducts.filter(
        product =>
          product.name.toLowerCase().includes(searchFilter.toLowerCase()),
        // eslint-disable-next-line function-paren-newline
      );
    }
  }

  // function sortBy(sortCase) {
  //   switch (sortCase) {
  //     case 'product':
  //       filteredProducts.sort((a, b) => a.name.localeCompare(b.name));
  //       break;
  //     case 'category':
  //       filteredProducts.sort((a, b) =>
  //         a.category.title.localeCompare(b.category.title),
  //       );
  //       break;
  //     case 'user':
  //       filteredProducts.sort((a, b) => a.user.name.localeCompare(b.user.name));
  //       break;
  //     default:
  //       break;
  //   }
  // }

  const onUserFilter = user => {
    setFilterByUser(user);
  };

  const onCategoryFilter = category => {
    if (category === FILTER_CATEGORY_ALL) {
      setFilterByCategory(new Set());
    } else if (filterByCategory.has(category)) {
      filterByCategory.delete(category);
      setFilterByCategory(new Set(filterByCategory));
    } else {
      filterByCategory.add(category);
      setFilterByCategory(new Set(filterByCategory));
    }
  };

  const onSearchFilter = value => {
    setSearchFilter(value);
  };

  function resetAllFilters() {
    setFilterByUser(FILTER_USER_ALL);
    setFilterByCategory(new Set());
    setSearchFilter('');
  }

  productsByUser();
  productsBySearch();
  productsByCategory();

  return (
    <div className="section">
      <div className="container">
        <h1 className="title">Product Categories</h1>

        <div className="block">
          <nav className="panel">
            <p className="panel-heading">Filters</p>

            <p className="panel-tabs has-text-weight-bold">
              <a
                data-cy="FilterAllUsers"
                href="#/"
                className={classNames({
                  'is-active': filterByUser === FILTER_USER_ALL,
                })}
                onClick={() => onUserFilter(FILTER_USER_ALL)}
              >
                All
              </a>
              {usersFromServer.map(user => (
                <FilterUser
                  key={user.id}
                  user={user}
                  onClickUser={onUserFilter}
                  filterByUser={filterByUser}
                />
              ))}
            </p>

            <div className="panel-block">
              <p className="control has-icons-left has-icons-right">
                <input
                  data-cy="SearchField"
                  type="text"
                  className="input"
                  placeholder="Search"
                  value={searchFilter}
                  onChange={event => onSearchFilter(event.target.value)}
                />

                <span className="icon is-left">
                  <i className="fas fa-search" aria-hidden="true" />
                </span>

                <span className="icon is-right">
                  {/* eslint-disable-next-line jsx-a11y/control-has-associated-label */}
                  {searchFilter.length > 0 && (
                    <button
                      data-cy="ClearButton"
                      type="button"
                      className="delete"
                      onClick={() => onSearchFilter('')}
                    />
                  )}
                </span>
              </p>
            </div>

            <div className="panel-block is-flex-wrap-wrap">
              <a
                href="#/"
                data-cy="AllCategories"
                className="button is-success mr-6 is-outlined"
                onClick={() => onCategoryFilter(FILTER_CATEGORY_ALL)}
              >
                All
              </a>
              {categoriesFromServer.map(category => (
                <FilterCategory
                  key={category.id}
                  category={category}
                  onClickCategory={onCategoryFilter}
                  selectedCategories={filterByCategory}
                />
              ))}
            </div>

            <div className="panel-block">
              <a
                data-cy="ResetAllButton"
                href="#/"
                className="button is-link is-outlined is-fullwidth"
                onClick={() => resetAllFilters()}
              >
                Reset all filters
              </a>
            </div>
          </nav>
        </div>

        <div className="box table-container">
          {filteredProducts.length > 0 ? (
            <table
              data-cy="ProductTable"
              className="table is-striped is-narrow is-fullwidth"
            >
              <thead>
                <tr>
                  <th>
                    <span className="is-flex is-flex-wrap-nowrap">
                      ID
                      <a href="#/">
                        <span className="icon">
                          <i data-cy="SortIcon" className="fas fa-sort" />
                        </span>
                      </a>
                    </span>
                  </th>

                  <th>
                    <span className="is-flex is-flex-wrap-nowrap">
                      Product
                      <a href="#/">
                        <span className="icon">
                          <i data-cy="SortIcon" className="fas fa-sort-down" />
                        </span>
                      </a>
                    </span>
                  </th>

                  <th>
                    <span className="is-flex is-flex-wrap-nowrap">
                      Category
                      <a href="#/">
                        <span className="icon">
                          <i data-cy="SortIcon" className="fas fa-sort-up" />
                        </span>
                      </a>
                    </span>
                  </th>

                  <th>
                    <span className="is-flex is-flex-wrap-nowrap">
                      User
                      <a href="#/">
                        <span className="icon">
                          <i data-cy="SortIcon" className="fas fa-sort" />
                        </span>
                      </a>
                    </span>
                  </th>
                </tr>
              </thead>

              <tbody>
                <ProductList products={filteredProducts} />
              </tbody>
            </table>
          ) : (
            <p data-cy="NoMatchingMessage">
              No products matching selected criteria
            </p>
          )}
        </div>
      </div>
    </div>
  );
};
