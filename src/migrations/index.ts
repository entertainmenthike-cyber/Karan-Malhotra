import * as migration_20261230_192701_initial from './20261230_192701_initial';

export const migrations = [
  {
    up: migration_20261230_192701_initial.up,
    down: migration_20261230_192701_initial.down,
    name: '20261230_192701_initial'
  },
];
