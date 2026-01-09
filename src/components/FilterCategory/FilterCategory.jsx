import classNames from 'classnames';

export function FilterCategory({
  category,
  onClickCategory,
  selectedCategories,
}) {
  return (
    <a
      data-cy="FilterUser"
      href="#/"
      className={classNames('button', 'mr-2', 'my-1', {
        'is-info': selectedCategories.has(category.id),
      })}
      onClick={() => onClickCategory(category.id)}
    >
      {category.title}
    </a>
  );
}
