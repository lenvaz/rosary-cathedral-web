import { trim } from '@/utils/format';
import {
  BookOutlined,
  FileTextOutlined,
  TeamOutlined,
} from '@ant-design/icons';
import { PageContainer } from '@ant-design/pro-components';
import { history, useIntl, useModel } from '@umijs/max';
import { Card, Col, Row, Typography } from 'antd';
import styles from './index.less';

const HomePage: React.FC = () => {
  const { name } = useModel('global');
  const intl = useIntl();

  const cards = [
    {
      key: 'parish',
      titleId: 'dashboard.certificates.parishRegistrations.title',
      descId: 'dashboard.certificates.parishRegistrations.desc',
      icon: <TeamOutlined style={{ fontSize: 22, color: '#1677ff' }} />,
      path: '/home/certificates/parish-registrations',
    },
    {
      key: 'baptism',
      titleId: 'dashboard.certificates.baptism.title',
      descId: 'dashboard.certificates.baptism.desc',
      icon: <FileTextOutlined style={{ fontSize: 22, color: '#1677ff' }} />,
      path: '/home/certificates/baptism-certificates',
    },
    {
      key: 'marriage',
      titleId: 'dashboard.certificates.marriage.title',
      descId: 'dashboard.certificates.marriage.desc',
      icon: <BookOutlined style={{ fontSize: 22, color: '#1677ff' }} />,
      path: '/home/certificates/marriage-certificates',
    },
    {
      key: 'burial',
      titleId: 'dashboard.certificates.burial.title',
      descId: 'dashboard.certificates.burial.desc',
      icon: <FileTextOutlined style={{ fontSize: 22, color: '#1677ff' }} />,
      path: '/home/certificates/burial-certificates',
    },
  ];

  return (
    <PageContainer ghost>
      <div className={styles.container}>
        <Typography.Title level={3} style={{ marginTop: 0 }}>
          {intl.formatMessage(
            { id: 'dashboard.welcome', defaultMessage: 'Welcome, {name}' },
            { name: trim(name) },
          )}
        </Typography.Title>

        <Typography.Paragraph type="secondary" style={{ marginBottom: 16 }}>
          {intl.formatMessage({
            id: 'dashboard.subtitle',
            defaultMessage: 'Quick access to certificate modules.',
          })}
        </Typography.Paragraph>

        <Row gutter={[16, 16]}>
          {cards.map((c) => (
            <Col key={c.key} xs={24} sm={12} lg={6}>
              <Card
                hoverable
                style={{ height: '100%' }}
                onClick={() => history.push(c.path)}
              >
                <div
                  style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}
                >
                  <div style={{ marginTop: 2 }}>{c.icon}</div>
                  <div style={{ flex: 1 }}>
                    <Typography.Title level={5} style={{ margin: 0 }}>
                      {intl.formatMessage({ id: c.titleId })}
                    </Typography.Title>
                    <Typography.Paragraph
                      type="secondary"
                      style={{ marginTop: 6, marginBottom: 0 }}
                    >
                      {intl.formatMessage({ id: c.descId })}
                    </Typography.Paragraph>
                  </div>
                </div>
              </Card>
            </Col>
          ))}
        </Row>
      </div>
    </PageContainer>
  );
};

export default HomePage;
