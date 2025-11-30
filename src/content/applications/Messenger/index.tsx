import { Helmet } from 'react-helmet-async';
import PageHeader from './PageHeader';
import PageTitleWrapper from 'src/components/PageTitleWrapper';
import { Container, Row, Col} from 'react-bootstrap';
import Footer from 'src/components/Footer';

import RecentOrders from './RecentOrders';



function ApplicationsMessenger() {
  return (
    <>
      <Helmet>
        <title>Mes projets - Applications</title>
      </Helmet>
      <PageTitleWrapper>
        <PageHeader />
      </PageTitleWrapper>
      <Container fluid className="px-4">
        <Row className="justify-content-center">
          <Col xs={12}>
            <RecentOrders />
          </Col>
        </Row>
      </Container>
      <Footer />
    </>
  );
}

export default ApplicationsMessenger;
