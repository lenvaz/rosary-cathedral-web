import { PageContainer, PageContainerProps } from '@ant-design/pro-components';
import { ConfigProvider, Flex } from 'antd';
import enUSIntl from 'antd/lib/locale/en_US';
// import esESIntl from 'antd/lib/locale/es_ES';
import { getLocale } from '@umijs/max';
import Title from 'antd/lib/typography/Title';
import { FC, useMemo } from 'react';

/**
 * Get Ant Design locale based on current application locale
 */
const getAntdLocale = (locale: string) => {
  const localeMap: Record<string, typeof enUSIntl> = {
    'en-US': enUSIntl,
    // 'es-ES': esESIntl,
    'gu-IN': enUSIntl, // Gujarati not available in Ant Design, fallback to English
  };

  return localeMap[locale] || enUSIntl;
};

const ProContainerWrapper: FC<PageContainerProps> = (props) => {
  const currentLocale = getLocale();
  const antdLocale = useMemo(
    () => getAntdLocale(currentLocale),
    [currentLocale],
  );

  return (
    <ConfigProvider locale={antdLocale}>
      <PageContainer
        pageHeaderRender={() => (
          <Flex style={{ margin: '16px' }} justify="space-between">
            <Title level={3}>{props.title}</Title>
          </Flex>
        )}
        childrenContentStyle={{
          paddingTop: 0,
          paddingBottom: 16,
          paddingLeft: 16,
          paddingRight: 16,
        }}
        {...props}
      >
        {props.children}
      </PageContainer>
    </ConfigProvider>
  );
};

export default ProContainerWrapper;
