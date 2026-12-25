import { artisansList } from './artisans-list.js';
import template from './views/artisans-suspended.js';

export default (element, context) => artisansList(element, template, 'suspended', context);
