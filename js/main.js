import {albums} from './data.js';
import {requireElement} from './dom.js';
import {renderCatalog} from './catalog.js';
import { handleCatalogClick, updateFavoritesCounter } from './actions.js';

const catalogList = requireElement('.catalog__list');
const cardTemplate = requireElement('#card-template');
const favoritesCounter = requireElement('.site-header__favorites');
renderCatalog(albums, catalogList, cardTemplate);
catalogList.addEventListener('click', (event) => {
  handleCatalogClick(event);
  updateFavoritesCounter(catalogList, favoritesCounter);
});