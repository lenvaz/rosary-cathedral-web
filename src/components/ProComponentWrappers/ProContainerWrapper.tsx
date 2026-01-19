import enUSMessages from '@/locales/en-US.json';
import guINMessages from '@/locales/gu-IN.json';
import {
  type IntlType,
  PageContainer,
  type PageContainerProps,
  ProConfigProvider,
  enUSIntl as proEnUSIntl,
} from '@ant-design/pro-components';
import { ConfigProvider, Flex } from 'antd';
import antdEnUSIntl from 'antd/lib/locale/en_US';
// import esESIntl from 'antd/lib/locale/es_ES';
import { getLocale } from '@umijs/max';
import Title from 'antd/lib/typography/Title';
import { FC, useMemo } from 'react';

/**
 * Get Ant Design locale based on current application locale
 */
const getAntdLocale = (locale: string) => {
  const localeMap: Record<string, typeof antdEnUSIntl> = {
    'en-US': antdEnUSIntl,
    // 'es-ES': esESIntl,
    'gu-IN': antdEnUSIntl, // Gujarati not available in Ant Design, fallback to English
  };

  return localeMap[locale] || antdEnUSIntl;
};

/**
 * ProComponents (ProTable, ProForm, PageContainer, etc) use `@ant-design/pro-provider`'s
 * intl context for their built-in UI strings (Search/Reset, density, settings, etc).
 * We bridge Umi's current locale (and our `src/locales/*.json`) into that context here.
 */
const getProIntl = (locale: string): IntlType => {
  const messages: Record<string, string> =
    locale === 'gu-IN'
      ? (guINMessages as Record<string, string>)
      : (enUSMessages as Record<string, string>);

  return {
    locale,
    getMessage: (id: string, defaultMessage: string) =>
      messages[id] ?? proEnUSIntl.getMessage(id, defaultMessage),
  };
};

const ProContainerWrapper: FC<PageContainerProps> = (props) => {
  const currentLocale = getLocale();
  const antdLocale = useMemo(
    () => getAntdLocale(currentLocale),
    [currentLocale],
  );
  const proIntl = useMemo(() => getProIntl(currentLocale), [currentLocale]);

  return (
    <ConfigProvider locale={antdLocale}>
      <ProConfigProvider intl={proIntl}>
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
      </ProConfigProvider>
    </ConfigProvider>
  );
};

export default ProContainerWrapper;
