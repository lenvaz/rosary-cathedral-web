import { GlobalOutlined } from '@ant-design/icons';
import { getLocale, setLocale } from '@umijs/max';
import { Button, Dropdown, MenuProps } from 'antd';
import React from 'react';

const LanguageSwitcher: React.FC = () => {
  const currentLocale = getLocale();

  const languages = [
    {
      key: 'en-US',
      label: 'English',
      flag: '🇺🇸',
    },
    // {
    //   key: 'es-ES',
    //   label: 'Español',
    //   flag: '🇪🇸',
    // },
    {
      key: 'gu-IN',
      label: 'ગુજરાતી',
      flag: '🇮🇳',
    },
  ];

  const handleLanguageChange = (locale: string) => {
    setLocale(locale, false);
  };

  const items: MenuProps['items'] = languages.map((lang) => ({
    key: lang.key,
    label: (
      <div
        onClick={() => handleLanguageChange(lang.key)}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          padding: '4px 8px',
          cursor: 'pointer',
        }}
      >
        <span>{lang.flag}</span>
        <span>{lang.label}</span>
        {currentLocale === lang.key && (
          <span style={{ marginLeft: 'auto', color: '#1677ff' }}>✓</span>
        )}
      </div>
    ),
  }));

  const currentLanguage = languages.find((lang) => lang.key === currentLocale);

  return (
    <Dropdown menu={{ items }} trigger={['click']} placement="bottomRight">
      <Button
        type="text"
        icon={<GlobalOutlined />}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 4,
          color: 'white',
        }}
      >
        {currentLanguage?.flag}
      </Button>
    </Dropdown>
  );
};

export default LanguageSwitcher;
