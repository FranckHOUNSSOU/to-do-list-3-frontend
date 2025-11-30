import { useState, ChangeEvent } from 'react';
import { Button, Modal, Form, InputGroup, OverlayTrigger, Tooltip, ListGroup } from 'react-bootstrap';
import { FaSearch, FaFileAlt, FaChevronRight } from 'react-icons/fa';

function HeaderSearch() {
  const [openSearchResults, setOpenSearchResults] = useState(false);
  const [searchValue, setSearchValue] = useState('');
  const [open, setOpen] = useState(false);

  const handleSearchChange = (event: ChangeEvent<HTMLInputElement>): void => {
    setSearchValue(event.target.value);

    if (event.target.value) {
      if (!openSearchResults) {
        setOpenSearchResults(true);
      }
    } else {
      setOpenSearchResults(false);
    }
  };

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setOpenSearchResults(false);
    setSearchValue('');
  };

  return (
    <>
      <OverlayTrigger
        placement="bottom"
        overlay={<Tooltip id="search-tooltip">Search</Tooltip>}
      >
        <Button
          variant="outline-secondary"
          className="border-0"
          style={{ background: 'transparent' }}
          onClick={handleClickOpen}
        >
          <FaSearch size={18} />
        </Button>
      </OverlayTrigger>

      <Modal show={open} onHide={handleClose} size="lg" centered>
        <Modal.Header className="bg-light border-0">
          <div className="w-100">
            <InputGroup>
              <InputGroup.Text className="bg-white border-end-0">
                <FaSearch className="text-muted" />
              </InputGroup.Text>
              <Form.Control
                type="text"
                placeholder="Search terms here..."
                value={searchValue}
                onChange={handleSearchChange}
                autoFocus
                className="border-start-0 shadow-none"
                style={{ fontSize: '1.1rem' }}
              />
            </InputGroup>
          </div>
        </Modal.Header>

        {openSearchResults && (
          <Modal.Body>
            <div className="d-flex justify-content-between align-items-center mb-3">
              <span className="text-muted">
                Search results for <strong>{searchValue}</strong>
              </span>
              <a href="#" className="text-decoration-none small">
                Advanced search
              </a>
            </div>
            
            <hr className="my-3" />
            
            <ListGroup variant="flush">
              <ListGroup.Item className="border-0 px-0 py-3" action>
                <div className="d-flex align-items-start">
                  <div className="me-3 d-none d-sm-block">
                    <div 
                      className="rounded-circle d-flex align-items-center justify-content-center"
                      style={{ width: '40px', height: '40px', backgroundColor: '#6c757d' }}
                    >
                      <FaFileAlt className="text-white" size={16} />
                    </div>
                  </div>
                  <div className="flex-grow-1">
                    <div className="d-flex justify-content-between">
                      <a href="#" className="fw-bold text-decoration-none">
                        Dashboard for Healthcare Platform
                      </a>
                    </div>
                    <p className="text-muted mb-0 small">
                      This page contains all the necessary information for managing all hospital staff.
                    </p>
                  </div>
                  <FaChevronRight className="text-muted ms-2" />
                </div>
              </ListGroup.Item>
              
              <hr className="my-2" />
              
              <ListGroup.Item className="border-0 px-0 py-3" action>
                <div className="d-flex align-items-start">
                  <div className="me-3 d-none d-sm-block">
                    <div 
                      className="rounded-circle d-flex align-items-center justify-content-center"
                      style={{ width: '40px', height: '40px', backgroundColor: '#6c757d' }}
                    >
                      <FaFileAlt className="text-white" size={16} />
                    </div>
                  </div>
                  <div className="flex-grow-1">
                    <div className="d-flex justify-content-between">
                      <a href="#" className="fw-bold text-decoration-none">
                        Example Projects Application
                      </a>
                    </div>
                    <p className="text-muted mb-0 small">
                      This is yet another search result pointing to a app page.
                    </p>
                  </div>
                  <FaChevronRight className="text-muted ms-2" />
                </div>
              </ListGroup.Item>
              
              <hr className="my-2" />
              
              <ListGroup.Item className="border-0 px-0 py-3" action>
                <div className="d-flex align-items-start">
                  <div className="me-3 d-none d-sm-block">
                    <div 
                      className="rounded-circle d-flex align-items-center justify-content-center"
                      style={{ width: '40px', height: '40px', backgroundColor: '#6c757d' }}
                    >
                      <FaFileAlt className="text-white" size={16} />
                    </div>
                  </div>
                  <div className="flex-grow-1">
                    <div className="d-flex justify-content-between">
                      <a href="#" className="fw-bold text-decoration-none">
                        Search Results Page
                      </a>
                    </div>
                    <p className="text-muted mb-0 small">
                      Choose if you would like to show or not this typography section here...
                    </p>
                  </div>
                  <FaChevronRight className="text-muted ms-2" />
                </div>
              </ListGroup.Item>
            </ListGroup>
            
            <hr className="my-3" />
            
            <div className="text-center">
              <Button variant="primary">View all search results</Button>
            </div>
          </Modal.Body>
        )}
      </Modal>
    </>
  );
}

export default HeaderSearch;
