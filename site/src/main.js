import '@styles/index.css';
import { mountAccordion } from '@components/accordion/accordion';
import { mountDetails } from '@components/details/details';
import { mountTabs } from '@components/tabs/tabs';
import { mountTable } from '@components/table/table';
import {
  accordionProps,
  detailsProps,
  tabsProps,
  tableProps,
  tooltipProps,
} from './constants';
import { mountTooltip } from '@components/tooltip/tooltip';

const accordionRoot = document.querySelector('#accordion-root');
mountAccordion(accordionRoot, accordionProps);

const detailsRoot = document.querySelector('#details-root');
mountDetails(detailsRoot, detailsProps);

const tabsRoot = document.querySelector('#tabs-root');
mountTabs(tabsRoot, tabsProps);

const tableRoot = document.querySelector('#table-root');
mountTable(tableRoot, tableProps);

const tooltipRoot = document.querySelector('#tooltip-root');
mountTooltip(tooltipRoot, tooltipProps);
