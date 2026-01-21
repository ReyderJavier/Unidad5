import { useState } from 'react';

export const useNavigation = () => {
  const [activeTab, setActiveTab] = useState('tutorial');

  return {
    activeTab,
    setActiveTab
  };
};
