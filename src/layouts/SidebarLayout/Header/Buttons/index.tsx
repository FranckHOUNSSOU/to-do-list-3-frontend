import HeaderSearch from './Search';
import HeaderNotifications from './Notifications';

function HeaderButtons() {
  return (
    <div className="d-flex align-items-center gap-2">
      <HeaderSearch />
      <HeaderNotifications />
    </div>
  );
}

export default HeaderButtons;
