import { artisansList } from './artisans-list.js';
import template from './views/artisans-pending.js';

export default (element, context) => artisansList(element, template, 'pending', context);
