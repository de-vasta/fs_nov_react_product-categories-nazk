import classNames from 'classnames';

export function Product({ product: { id, name, category, user } }) {
  return (
    <tr data-cy="Product">
      <td className="has-text-weight-bold" data-cy="ProductId">
        {id}
      </td>

      <td data-cy="ProductName">{name}</td>
      <td data-cy="ProductCategory">
        {category.icon} - {category.title}
      </td>

      <td
        data-cy="ProductUser"
        className={classNames({
          'has-text-link': user.sex === 'm',
          'has-text-danger': user.sex === 'f',
        })}
      >
        {user.name}
      </td>
    </tr>
  );
}
