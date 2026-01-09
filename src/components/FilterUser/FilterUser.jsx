import classNames from 'classnames';

export function FilterUser({ user, onClickUser, filterByUser }) {
  return (
    <a
      data-cy="FilterUser"
      href="#/"
      className={classNames('panel-block', {
        'is-active': filterByUser === user.id,
      })}
      onClick={() => onClickUser(user.id)}
    >
      {user.name}
    </a>
  );
}
