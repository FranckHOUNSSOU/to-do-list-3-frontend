import { FC } from 'react';
import PropTypes from 'prop-types';
import { FaPlus } from 'react-icons/fa';
import { Row, Col, Button } from 'react-bootstrap';

interface PageTitleProps {
  heading?: string;
  subHeading?: string;
  docs?: string;
}

const PageTitle: FC<PageTitleProps> = ({
  heading = '',
  subHeading = '',
  docs = '',
  ...rest
}) => {
  return (
    <Row className="justify-content-between align-items-center" {...rest}>
      <Col>
        <h3 className="mb-2">{heading}</h3>
        <p className="text-muted mb-0">{subHeading}</p>
      </Col>
      <Col xs="auto">
        <Button
          href={docs}
          target="_blank"
          rel="noopener noreferrer"
          variant="primary"
          className="mt-2 mt-md-0"
        >
          <FaPlus className="me-2" size={14} />
          {heading} Documentation
        </Button>
      </Col>
    </Row>
  );
};

PageTitle.propTypes = {
  heading: PropTypes.string,
  subHeading: PropTypes.string,
  docs: PropTypes.string
};

export default PageTitle;
