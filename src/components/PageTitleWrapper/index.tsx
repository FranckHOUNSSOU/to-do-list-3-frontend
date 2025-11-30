import { FC, ReactNode } from 'react';
import PropTypes from 'prop-types';
import { Container } from 'react-bootstrap';

interface PageTitleWrapperProps {
  children?: ReactNode;
}

const PageTitleWrapper: FC<PageTitleWrapperProps> = ({ children }) => {
  return (
    <div className="page-title-wrapper py-4">
      <Container fluid="lg">{children}</Container>
    </div>
  );
};

PageTitleWrapper.propTypes = {
  children: PropTypes.node.isRequired
};

export default PageTitleWrapper;
