import * as migration_20261230_192701_initial from './20261230_192701_initial';
import * as migration_20270101_170000_policies from './20270101_170000_policies';

export const migrations = [
  {
    up: migration_20261230_192701_initial.up,
    down: migration_20261230_192701_initial.down,
    name: '20261230_192701_initial'
  },
  {
    up: migration_20270101_170000_policies.up,
    down: migration_20270101_170000_policies.down,
    name: '20270101_170000_policies'
  },
];
