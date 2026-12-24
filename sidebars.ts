import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

/**
 * Creating a sidebar enables you to:
 - create an ordered group of docs
 - render a sidebar for each doc of that group
 - provide next/previous navigation

 The sidebars can be generated from the filesystem, or explicitly defined here.

 Create as many sidebars as you want.
 */
const sidebars: SidebarsConfig = {

  crewAISidebar: [
    {
      type: 'category',
      label: '开始',
      collapsible: true, // 设为 true 可折叠
      items: [
        'crewai/get_started/introduction',
        'crewai/get_started/installation', 
         'crewai/get_started/quick_start',
      ],
    },
  ],


};

export default sidebars;
