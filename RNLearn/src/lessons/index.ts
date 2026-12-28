import type { ComponentType } from 'react';

import Lesson00 from './00_hello_world';
import Lesson01 from './01_core_components';
import Lesson02 from './02_state_and_events';
import Lesson03 from './03_lists';
import Lesson04 from './04_forms';
import Lesson05 from './05_data_fetching';
import Lesson06 from './06_components_and_props';
import Lesson07 from './07_hooks_deep_dive';
import Lesson08 from './08_navigation';
import Lesson09 from './09_theming';
import Lesson10 from './10_animation';
import Lesson11 from './11_storage_and_device';
import Lesson12 from './12_capstone_todo';
import Lesson13 from './13_testing_and_shipping';

/**
 * 课程注册表：slug → 组件。
 * 课程元数据在 src/course/catalog.ts，页面实现在本目录下，
 * 通过 src/app/lesson/[slug].tsx 统一渲染。
 */
export const lessonRegistry: Record<string, ComponentType> = {
  '00_hello_world': Lesson00,
  '01_core_components': Lesson01,
  '02_state_and_events': Lesson02,
  '03_lists': Lesson03,
  '04_forms': Lesson04,
  '05_data_fetching': Lesson05,
  '06_components_and_props': Lesson06,
  '07_hooks_deep_dive': Lesson07,
  '08_navigation': Lesson08,
  '09_theming': Lesson09,
  '10_animation': Lesson10,
  '11_storage_and_device': Lesson11,
  '12_capstone_todo': Lesson12,
  '13_testing_and_shipping': Lesson13,
};
