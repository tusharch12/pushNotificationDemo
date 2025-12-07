/**
 * @format
 */

import { AppRegistry } from 'react-native';
import App from './App';
import { name as appName } from './app.json';
import './pushNotification'; // Initialize push notifications

AppRegistry.registerComponent(appName, () => App);
