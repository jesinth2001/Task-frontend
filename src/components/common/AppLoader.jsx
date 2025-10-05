import React from 'react';
import { Spin } from 'antd';
import { LoadingOutlined } from '@ant-design/icons';

const AppLoader = () => (
  <div className='app-loader'>
    <Spin indicator={<LoadingOutlined spin />} />
  </div>
);

export default AppLoader;
