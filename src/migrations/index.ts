import * as migration_20261230_192701_initial from './20261230_192701_initial';
import * as migration_20270101_170000_policies from './20270101_170000_policies';
import * as migration_20270101_190000_privacy_title from './20270101_190000_privacy_title';
import * as migration_20270101_192811_books_place_signature from './20270101_192811_books_place_signature';
import * as migration_20270102_090000_privacy_cookies from './20270102_090000_privacy_cookies';
import * as migration_20270102_093000_books_refunds from './20270102_093000_books_refunds';
import * as migration_20270102_100000_notice_month from './20270102_100000_notice_month';

export const migrations = [
  {
    up: migration_20261230_192701_initial.up,
    down: migration_20261230_192701_initial.down,
    name: '20261230_192701_initial',
  },
  {
    up: migration_20270101_170000_policies.up,
    down: migration_20270101_170000_policies.down,
    name: '20270101_170000_policies',
  },
  {
    up: migration_20270101_190000_privacy_title.up,
    down: migration_20270101_190000_privacy_title.down,
    name: '20270101_190000_privacy_title',
  },
  {
    up: migration_20270101_192811_books_place_signature.up,
    down: migration_20270101_192811_books_place_signature.down,
    name: '20270101_192811_books_place_signature',
  },
  {
    up: migration_20270102_090000_privacy_cookies.up,
    down: migration_20270102_090000_privacy_cookies.down,
    name: '20270102_090000_privacy_cookies',
  },
  {
    up: migration_20270102_093000_books_refunds.up,
    down: migration_20270102_093000_books_refunds.down,
    name: '20270102_093000_books_refunds',
  },
  {
    up: migration_20270102_100000_notice_month.up,
    down: migration_20270102_100000_notice_month.down,
    name: '20270102_100000_notice_month'
  },
];
