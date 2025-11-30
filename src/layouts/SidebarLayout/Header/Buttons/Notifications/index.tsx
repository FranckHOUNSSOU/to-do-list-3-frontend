import { useRef, useState } from 'react';
import { Button, Badge, Dropdown, OverlayTrigger, Tooltip } from 'react-bootstrap';
import { FaBell } from 'react-icons/fa';
import { formatDistance, subDays } from 'date-fns';

function HeaderNotifications() {
  return (
    <Dropdown align="end">
      <OverlayTrigger
        placement="bottom"
        overlay={<Tooltip id="notifications-tooltip">Notifications</Tooltip>}
      >
        <Dropdown.Toggle
          as={Button}
          variant="outline-secondary"
          className="border-0 position-relative"
          style={{ background: 'transparent' }}
        >
          <FaBell size={18} />
          <Badge 
            bg="danger" 
            pill 
            className="position-absolute top-0 start-100 translate-middle"
            style={{ fontSize: '0.6rem' }}
          >
            1
          </Badge>
        </Dropdown.Toggle>
      </OverlayTrigger>

      <Dropdown.Menu className="shadow border-0" style={{ minWidth: '350px' }}>
        <div className="px-3 py-2 border-bottom">
          <h6 className="mb-0">Notifications</h6>
        </div>
        
        <div className="p-3">
          <div className="d-flex justify-content-between align-items-start">
            <div className="flex-grow-1">
              <div className="fw-bold mb-1">Messaging Platform</div>
              <small className="text-muted">
                new messages in your inbox
              </small>
            </div>
            <small className="text-muted ms-2">
              {formatDistance(subDays(new Date(), 3), new Date(), {
                addSuffix: true
              })}
            </small>
          </div>
        </div>
      </Dropdown.Menu>
    </Dropdown>
  );
}

export default HeaderNotifications;
