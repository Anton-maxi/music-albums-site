import {albums} from './data.js';
import {requireElement} from './dom.js';
import {renderCatalog} from './catalog.js';

const catalogList = requireElement('.catalog__list');
const cardTemplate = requireElement('#card-template');
renderCatalog(albums, catalogList, cardTemplate);